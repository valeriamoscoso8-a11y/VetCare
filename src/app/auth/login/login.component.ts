import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, PerfilUsuario } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    clave: ['', [Validators.required]],
  });
  ocultarClave = true;
  cargando = false;
  cargandoGoogle = false;
  error = '';

  async ingresar(): Promise<void> {
    this.error = '';
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.cargando = true;
    try {
      const { email, clave } = this.form.getRawValue();
      const perfil = await this.auth.login(email, clave);
      await this.redirigir(perfil);
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'No se pudo iniciar sesión. Verifica tus datos.';
    } finally { this.cargando = false; }
  }

  async ingresarConGoogle(): Promise<void> {
    this.error = '';
    this.cargandoGoogle = true;
    try {
      const perfil = await this.auth.loginConGoogle();
      await this.redirigir(perfil);
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'No se pudo iniciar sesión con Google.';
    } finally { this.cargandoGoogle = false; }
  }

  private async redirigir(perfil: PerfilUsuario): Promise<void> {
    const destino = this.route.snapshot.queryParamMap.get('returnUrl');
    await this.router.navigateByUrl(destino || '/mascotas/inicio');
  }
}
