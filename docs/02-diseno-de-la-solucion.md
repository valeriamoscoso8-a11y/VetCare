# 2. Diseño de la solución

## 2.1 Pantallas principales

### Acceso y registro
El usuario crea una cuenta local o inicia sesión con el correo y contraseña registrados en ese navegador. El perfil y el rol se guardan localmente y determinan las secciones a las que puede ingresar.

### Panel de mascotas
Presenta indicadores de mascotas, citas pendientes, próximas citas y atenciones realizadas. Incluye búsqueda, filtro por especie, fichas de pacientes, acceso al historial y acciones para registrar, editar o eliminar.

### Registro de mascota y propietario
Formulario reactivo con datos de la mascota y su dueño. Los controles validan campos obligatorios, formatos de DNI, teléfono, correo y fecha de nacimiento.

### Agenda de citas
Permite elegir una mascota, seleccionar un día en el calendario, revisar los horarios disponibles y registrar el motivo de consulta. Los horarios ocupados o pasados se bloquean en la interfaz y el servicio comprueba que no exista otra cita activa en el mismo horario.

### Historial clínico
Muestra la ficha de la mascota, sus datos de salud, indicadores y una línea de tiempo de citas. Desde una cita activa se puede registrar diagnóstico y tratamiento.

### Portal del cliente
Es una pantalla inicial para las cuentas con rol cliente. La gestión de mascotas y citas desde ese portal todavía no está implementada.

## 2.2 Flujos de usuario

### Registro de una mascota

```mermaid
flowchart TD
    A([Iniciar sesión]) --> B[Panel de mascotas]
    B --> C[Seleccionar Registrar mascota]
    C --> D[Completar datos de mascota y propietario]
    D --> E{¿Formulario válido?}
    E -- No --> F[Mostrar validaciones] --> D
    E -- Sí --> G[Guardar registro local]
    G --> H[Actualizar listado]
```

### Agendar una cita

```mermaid
flowchart TD
    A([Abrir agenda]) --> B[Elegir mascota]
    B --> C[Seleccionar día]
    C --> D[Consultar horarios]
    D --> E[Elegir horario disponible]
    E --> F[Ingresar motivo]
    F --> G{¿Datos válidos y horario libre?}
    G -- No --> H[Mostrar mensaje] --> D
    G -- Sí --> I[Guardar cita en el navegador]
    I --> J[Actualizar agenda y próximas citas]
```

### Consultar historial y registrar atención

```mermaid
flowchart TD
    A([Abrir listado de mascotas]) --> B[Seleccionar ficha clínica]
    B --> C[Consultar ficha y línea de tiempo]
    C --> D{¿La cita está activa?}
    D -- No --> E([Finalizar consulta])
    D -- Sí --> F[Seleccionar Registrar atención]
    F --> G[Ingresar diagnóstico y tratamiento]
    G --> H{¿Campos válidos?}
    H -- No --> G
    H -- Sí --> I[Actualizar estado de la cita]
    I --> J[Mostrar atención en el historial]
```

## 2.3 Arquitectura de la solución

```text
AppModule
└── AppRoutingModule
    ├── AuthModule       → login y registro (carga perezosa)
    ├── MascotasModule   → inicio, listado, formulario e historial
    ├── CitasModule      → agenda y administración de citas
    └── PortalComponent → bienvenida para el rol cliente

SharedModule
├── components/         → componentes reutilizables
├── pipes/              → transformaciones de presentación
├── directives/         → comportamiento visual reutilizable
└── validators/         → validaciones de formularios

Core
├── models/             → entidades y tipos del dominio
├── services/           → autenticación y servicios de datos
├── guards/             → protección de rutas y roles
├── config/             → configuración de horarios
├── data/               → registros iniciales de demostración
└── utils/              → funciones auxiliares
```

La lógica de negocio se separa de las pantallas. Los módulos de funcionalidad se cargan de forma diferida mediante `loadChildren`. Los componentes compartidos, pipes, directivas y validadores se concentran en `SharedModule`.

## 2.4 Persistencia y seguridad

- **Autenticación local:** registro, inicio/cierre de sesión y perfiles/roles guardados en `localStorage`.
- **localStorage:** persistencia actual de mascotas y citas en el navegador.
- **Rutas:** `authGuard` comprueba la sesión y `roleGuard` limita el acceso por rol.
- **Pendiente para producción:** migrar los datos clínicos a tablas remotas y definir políticas RLS por usuario/rol. No utilizar datos clínicos reales mientras esa migración no esté terminada y probada.
