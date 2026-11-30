import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule) },
  { path: 'registro', redirectTo: 'login/registro' },

  // Compatibilidad: si algún enlace antiguo lleva a /portal, enviar a la
  // página principal compartida de VetCare.
  { path: 'portal', pathMatch: 'full', redirectTo: 'mascotas/inicio' },

  // Todos los usuarios autenticados ven la misma interfaz.
  // La autorización de los datos debe aplicarse según el usuario y su rol.
  { path: 'mascotas', canActivate: [authGuard], loadChildren: () => import('./mascotas/mascotas.module').then((m) => m.MascotasModule) },
  { path: 'citas', canActivate: [authGuard], loadChildren: () => import('./citas/citas.module').then((m) => m.CitasModule) },
  { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
