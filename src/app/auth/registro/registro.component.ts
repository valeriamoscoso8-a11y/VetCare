import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.scss'],
  standalone: false,
})
export class RegistroComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly form = this.fb.nonNullable.group({
    nombres: ['', [Validators.required, Validators.minLength(2)]],
    apellidos: ['', [Validators.required, Validators.minLength(2)]],
    telefono: ['', [Validators.required, Validators.minLength(7)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmar: ['', Validators.required],
    acepta: [false, Validators.requiredTrue],
  });
  cargando = false;
  error = '';
  mensaje = '';

  async registrar(): Promise<void> {
    this.error = '';
    this.mensaje = '';
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    if (v.password !== v.confirmar) { this.error = 'Las contraseñas no coinciden.'; return; }
    this.cargando = true;
    try {
      const resultado = await this.auth.registrar({
        nombres: v.nombres, apellidos: v.apellidos, telefono: v.telefono,
        email: v.email, password: v.password,
      });
      if (resultado.requiereConfirmacion) {
        this.mensaje = 'Tu cuenta fue creada. Revisa tu correo para confirmar la dirección y luego inicia sesión.';
      } else {
        // Si se registra la cuenta propietaria autorizada, abrir el panel interno.
        // Las cuentas nuevas no autorizadas conservan el portal de cliente.
        const rol = this.auth.rolActual;
        await this.router.navigateByUrl(rol === 'admin' || rol === 'veterinario'
          ? '/mascotas/inicio'
          : '/portal');
      }
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'No se pudo crear la cuenta.';
    } finally { this.cargando = false; }
  }
}
