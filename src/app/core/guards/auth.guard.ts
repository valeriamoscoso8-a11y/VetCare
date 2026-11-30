import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, RolUsuario } from '../services/auth.service';

export const authGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  await auth.esperarInicializacion();
  return auth.estaAutenticado()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

export function roleGuard(roles: RolUsuario[]): CanActivateFn {
  return async () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    await auth.esperarInicializacion();
    if (!auth.estaAutenticado()) return router.createUrlTree(['/login']);
    const rol = auth.rolActual;
    return rol !== null && roles.includes(rol)
      ? true
      : router.createUrlTree([rol === 'cliente' ? '/portal' : '/mascotas/inicio']);
  };
}
