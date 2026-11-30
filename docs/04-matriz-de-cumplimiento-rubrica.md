# Matriz de evidencias · Rúbrica de Desarrollo de Interfaces 3

Esta matriz ayuda a ubicar en el código las evidencias que se pueden mostrar durante la sustentación. La calificación final corresponde al docente y depende de la demostración y revisión del repositorio.

| Criterio | Evidencia dentro del proyecto | Qué mostrar durante la sustentación |
| --- | --- | --- |
| Tipos, funciones tipadas y POO | `src/app/core/models/`, `src/app/core/services/repositorio.ts` y servicios derivados | Interfaces, tipos literales, clase abstracta, herencia, encapsulamiento y métodos de dominio |
| Arquitectura modular | `src/app/app.module.ts`, `app-routing.module.ts`, módulos `auth`, `mascotas`, `citas` y `shared` | Separación por responsabilidad y rutas con `loadChildren` |
| Componentes Angular | `src/app/shared/components/` | `@Input`, `@Output`, componentes reutilizables y su uso en las pantallas |
| Directivas, pipes y Bootstrap | `src/app/shared/directives/`, `src/app/shared/pipes/`, `angular.json` y plantillas HTML | `appResaltarProxima`, `edadMascota`, `estadoCita`, `fechaCorta` y clases/utilidades Bootstrap 5 |
| Calidad y documentación | `README.md`, `docs/`, `scripts/test-ci.cjs` y `.github/workflows/ci.yml` | Instalación, ejecución, pruebas, estructura y verificación automática del repositorio |

## Demostración funcional sugerida

1. Iniciar sesión y explicar la autenticación y los roles.
2. Registrar una mascota y mostrar las validaciones del formulario reactivo.
3. Buscar y filtrar mascotas desde el listado.
4. Programar una cita, mostrar los horarios ocupados y explicar la prevención de duplicados.
5. Abrir el historial de una mascota y registrar diagnóstico y tratamiento.
6. Mostrar un componente compartido, un pipe, una directiva y el modelo TypeScript correspondiente.

## Alcance de almacenamiento que debe explicarse

La autenticación, los perfiles, las mascotas y las citas se guardan en `localStorage` del navegador. No se sincronizan entre dispositivos ni constituyen una base de datos remota. Esta versión es para demostración académica y no debe usarse con información clínica real.
