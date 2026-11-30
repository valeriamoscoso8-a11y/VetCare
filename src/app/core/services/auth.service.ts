
import { Injectable } from '@angular/core';
import { BehaviorSubject, filter, firstValueFrom, take } from 'rxjs';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
  User
} from 'firebase/auth';

import { auth } from '../config/firebase.config';
import { environment } from '../../../environments/environment';

export type RolUsuario = 'admin' | 'veterinario' | 'cliente';

export interface PerfilUsuario {
  id: string;
  nombres: string;
  apellidos: string;
  telefono: string | null;
  rol: RolUsuario;
  email?: string;
  proveedor?: 'local' | 'google';
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly perfilSubject =
    new BehaviorSubject<PerfilUsuario | null>(null);

  private readonly cargandoSubject =
    new BehaviorSubject<boolean>(true);

  readonly perfil$ = this.perfilSubject.asObservable();
  readonly usuario$ = this.perfil$;
  readonly cargando$ = this.cargandoSubject.asObservable();

  constructor() {
    onAuthStateChanged(auth, (usuario) => {
      this.perfilSubject.next(
        usuario ? this.crearPerfil(usuario) : null
      );

      this.cargandoSubject.next(false);
    });
  }

  get perfilActual(): PerfilUsuario | null {
    return this.perfilSubject.value;
  }

  get rolActual(): RolUsuario | null {
    return this.perfilSubject.value?.rol ?? null;
  }

  async esperarInicializacion(): Promise<void> {
    if (!this.cargandoSubject.value) return;

    await firstValueFrom(
      this.cargando$.pipe(
        filter(cargando => !cargando),
        take(1)
      )
    );
  }

  estaAutenticado(): boolean {
    return this.perfilSubject.value !== null;
  }

  googleDisponible(): boolean {
    return !!environment.firebase.apiKey &&
      !!environment.firebase.projectId &&
      !!environment.firebase.appId;
  }

  // REGISTRO CON CORREO Y CONTRASEÑA
  async registrar(datos: {
    nombres: string;
    apellidos: string;
    telefono: string;
    email: string;
    password: string;
  }): Promise<{ requiereConfirmacion: boolean }> {

    const email = datos.email.trim().toLowerCase();

    if (!this.esCorreoValido(email)) {
      throw new Error('Ingresa un correo electrónico válido.');
    }

    if (datos.password.length < 8) {
      throw new Error('La contraseña debe tener al menos 8 caracteres.');
    }

    try {
      const credencial = await createUserWithEmailAndPassword(
        auth,
        email,
        datos.password
      );

      const nombreCompleto =
        `${datos.nombres.trim()} ${datos.apellidos.trim()}`.trim();

      await updateProfile(credencial.user, {
        displayName: nombreCompleto
      });

      this.perfilSubject.next(
        this.crearPerfil(credencial.user)
      );

      return { requiereConfirmacion: false };

    } catch (error) {
      throw new Error(this.traducirError(error));
    }
  }

  // INICIAR SESIÓN CON CORREO Y CONTRASEÑA
  async login(
    email: string,
    password: string
  ): Promise<PerfilUsuario> {

    const correo = email.trim().toLowerCase();

    if (!this.esCorreoValido(correo)) {
      throw new Error('Ingresa un correo electrónico válido.');
    }

    try {
      const credencial = await signInWithEmailAndPassword(
        auth,
        correo,
        password
      );

      const perfil = this.crearPerfil(credencial.user);

      this.perfilSubject.next(perfil);

      return perfil;

    } catch (error) {
      throw new Error(this.traducirError(error));
    }
  }

  // INICIAR SESIÓN CON GOOGLE
  async loginConGoogle(): Promise<PerfilUsuario> {

    try {
      const provider = new GoogleAuthProvider();

      provider.setCustomParameters({
        prompt: 'select_account'
      });

      const resultado = await signInWithPopup(auth, provider);

      const perfil = this.crearPerfil(resultado.user);

      this.perfilSubject.next(perfil);

      return perfil;

    } catch (error) {
      throw new Error(this.traducirError(error));
    }
  }

  // CERRAR SESIÓN
  async logout(): Promise<void> {
    await signOut(auth);
    this.perfilSubject.next(null);
  }

  // CONSTRUIR PERFIL DEL USUARIO
  private crearPerfil(usuario: User): PerfilUsuario {

    const email = (usuario.email ?? '').trim().toLowerCase();

    const nombreCompleto =
      (usuario.displayName || email.split('@')[0]).trim();

    const partes = nombreCompleto.split(/\s+/);

    const nombres = partes.shift() || 'Usuario';
    const apellidos = partes.join(' ');

    const administradores =
      environment.adminEmails ?? [];

    const veterinarios =
      environment.personalEmails ?? [];

    const esAdmin = administradores.some(
      correo => correo.trim().toLowerCase() === email
    );

    const esVeterinario = veterinarios.some(
      correo => correo.trim().toLowerCase() === email
    );

    const rol: RolUsuario = esAdmin
      ? 'admin'
      : esVeterinario
        ? 'veterinario'
        : 'cliente';

    return {
      id: usuario.uid,
      nombres,
      apellidos,
      telefono: usuario.phoneNumber,
      rol,
      email,
      proveedor: usuario.providerData.some(
        proveedor => proveedor.providerId === 'google.com'
      ) ? 'google' : 'local'
    };
  }

  private esCorreoValido(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  private traducirError(error: unknown): string {

    const codigo = (error as { code?: string })?.code;

    switch (codigo) {
      case 'auth/email-already-in-use':
        return 'Este correo ya tiene una cuenta. Inicia sesión.';

      case 'auth/invalid-email':
        return 'El correo electrónico no es válido.';

      case 'auth/weak-password':
        return 'La contraseña debe tener al menos 8 caracteres.';

      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Correo o contraseña incorrectos. Verifica tus datos.';

      case 'auth/user-disabled':
        return 'Esta cuenta ha sido deshabilitada.';

      case 'auth/too-many-requests':
        return 'Demasiados intentos. Espera unos minutos.';

      case 'auth/network-request-failed':
        return 'No hay conexión. Comprueba tu internet.';

      case 'auth/popup-closed-by-user':
        return 'Cerraste la ventana de inicio de sesión.';

      default:
        return 'No se pudo completar la operación. Inténtalo nuevamente.';
    }
  }
}
