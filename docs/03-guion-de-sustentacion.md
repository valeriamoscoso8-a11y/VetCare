# 3. Guion de sustentación

Tiempo sugerido: **10 a 12 minutos**.

## Bloque 1. Problema y demostración funcional (3 a 4 minutos)

Explicación sugerida:

> Una clínica veterinaria necesita agilizar el registro de sus pacientes, organizar los horarios de atención y conservar el historial de cada mascota. VetCare reúne estos procesos en una aplicación web con módulos para mascotas, citas e historial clínico.

Demostración:
1. Crear una cuenta local o iniciar sesión con una cuenta registrada en ese navegador.
2. Mostrar el panel y explicar los indicadores.
3. Registrar una mascota y su propietario. Dejar un campo obligatorio vacío para demostrar las validaciones.
4. Buscar la mascota y filtrar por especie.
5. Abrir la agenda, seleccionar una mascota, un día y un horario libre.
6. Mostrar que los horarios ocupados o pasados no se pueden seleccionar.
7. Abrir el historial y registrar un diagnóstico y tratamiento en una cita activa.

Cierre sugerido:

> VetCare permite organizar la información de los pacientes, revisar los horarios y consultar las atenciones desde una misma interfaz.

## Bloque 2. Angular, arquitectura y diseño (3 a 4 minutos)

Mostrar la estructura del proyecto en VS Code.

- **Arquitectura modular:** `auth`, `mascotas`, `citas` y `shared`, con rutas separadas y carga perezosa mediante `loadChildren`.
- **Protección de rutas:** `authGuard` verifica la sesión y `roleGuard` comprueba el rol.
- **Componentes reutilizables:** `app-encabezado-pagina`, `app-estado-chip`, `app-estado-vacio`, `app-tarjeta-dato`, `app-avatar-mascota` y `app-buscador`.
- **Comunicación entre componentes:** el buscador recibe configuración por `@Input()` y emite el texto mediante `@Output()`.
- **Pipes:** `estadoCita`, `fechaCorta` y `edadMascota`.
- **Directiva:** `appResaltarProxima` aplica un resaltado a las citas próximas.
- **Formularios reactivos:** `FormBuilder`, `FormGroup`, validadores integrados y validadores personalizados.
- **Diseño:** Angular Material aporta componentes visuales; Bootstrap 5 aporta utilidades responsive, formularios, alertas y distribución.

## Bloque 3. TypeScript, POO y persistencia (3 a 4 minutos)

Mostrar los archivos de `core/models` y `core/services`.

- **Interfaces y tipos:** `DatosMascota`, `DatosCita`, `IRepositorio<T>`, `EstadoCita` y `Especie`.
- **Herencia:** `Persona` es una clase abstracta y `Dueno` deriva de ella.
- **Abstracción y genéricos:** `Repositorio<T>` implementa el contrato `IRepositorio<T>` y sirve como clase base de los servicios.
- **Encapsulamiento:** propiedades `private` y `readonly`.
- **Métodos de dominio:** `Cita.esProxima()`, `Cita.cancelar()` y `Cita.atender()`.
- **Funciones tipadas:** utilidades de fechas, validadores y servicios.
- **Persistencia:** La autenticación, las mascotas y las citas se almacenan localmente en el navegador mediante `localStorage`.

Cierre sugerido:

> VetCare aplica TypeScript, programación orientada a objetos, componentes reutilizables y arquitectura modular para construir una solución organizada y mantenible. La siguiente etapa técnica será implementar un backend seguro y una base de datos centralizada con permisos por usuario y rol.

## Preguntas probables

| Pregunta | Respuesta |
|---|---|
| ¿Cómo funciona el acceso? | Las personas crean una cuenta local con su correo y contraseña; el perfil se guarda en el navegador. |
| ¿Dónde se guardan las mascotas y las citas? | En `localStorage` del navegador en esta versión; no se sincronizan entre dispositivos. |
| ¿Qué es la carga perezosa? | Permite cargar un módulo cuando se navega a su ruta, en lugar de cargar todos los módulos al inicio. |
| ¿Qué diferencia hay entre un pipe y una directiva? | El pipe transforma el valor que se presenta; la directiva agrega comportamiento o modifica la presentación de un elemento. |
| ¿Cómo se comunican componentes? | Con `@Input()` para recibir datos y `@Output()` con `EventEmitter` para emitir eventos. |
| ¿Cómo se evita reservar una hora ocupada? | La interfaz deshabilita horarios ocupados y `CitaService.agendar()` vuelve a comprobar la disponibilidad antes de guardar. |
| ¿Qué es un validador personalizado? | Una función que revisa un `AbstractControl` y devuelve un error o `null`. |
| ¿Qué aporta la POO? | Permite modelar entidades y reutilizar comportamiento mediante abstracción, herencia, encapsulamiento y polimorfismo. |
