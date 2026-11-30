import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  standalone: false,
})
export class NavbarComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly usuario$ = this.auth.usuario$;

  readonly enlaces = [
    { ruta: '/mascotas/inicio', texto: 'Inicio', icono: 'home' },
    { ruta: '/mascotas/listado', texto: 'Mascotas', icono: 'pets' },
    { ruta: '/citas', texto: 'Agenda', icono: 'event' },
    { ruta: '/mascotas/historial', texto: 'Historial clínico', icono: 'history' },
  ];

  salir(): void {
    void this.auth.logout().finally(() => this.router.navigate(['/login']));
  }
}
