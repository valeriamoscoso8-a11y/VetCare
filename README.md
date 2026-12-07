#  VetCare – Sistema de Gestión Veterinaria

**VetCare** es una aplicación web desarrollada para optimizar la gestión de una clínica veterinaria mediante el registro de mascotas, administración de citas y consulta de historiales clínicos.

El sistema busca mejorar la organización de la atención veterinaria, facilitar el acceso a la información y ofrecer una experiencia intuitiva para los usuarios.

 **Aplicación publicada:**  
https://valeriamoscoso8-a11y.github.io/VetCare/

 **Repositorio GitHub:**  
https://github.com/valeriamoscoso8-a11y/VetCare

---

##  Objetivo del proyecto

Digitalizar los principales procesos de atención de una clínica veterinaria, permitiendo:

- Registrar mascotas y sus propietarios.
- Consultar, editar y eliminar registros de mascotas.
- Programar y visualizar citas mediante un calendario.
- Consultar los horarios disponibles.
- Gestionar los estados de las citas.
- Registrar diagnósticos y tratamientos.
- Consultar el historial clínico de cada mascota.

##  Funcionalidades principales

### 1. Registro, inicio de sesión y acceso al sistema

Para utilizar VetCare por primera vez, el usuario debe crear una cuenta antes de iniciar sesión.

**Flujo de acceso al sistema:**

1. El usuario ingresa a la aplicación VetCare.
2. En la pantalla de inicio de sesión, selecciona la opción **«Regístrate aquí»** para crear una cuenta nueva.
3. Completa el formulario de registro con sus nombres, apellidos, teléfono, correo electrónico y contraseña.
4. El sistema valida los datos ingresados y registra la cuenta mediante Firebase Authentication.
5. Una vez completado el registro, el usuario puede dirigirse al inicio de sesión.
6. Ingresa utilizando el correo electrónico y la contraseña con los que creó su cuenta.
7. El sistema verifica las credenciales mediante Firebase Authentication.
8. Si los datos son correctos, permite el acceso y dirige al usuario a la página o portal correspondiente según su rol.

**Características del acceso:**

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Validación de credenciales.
- Autenticación mediante Firebase Authentication.
- Control de acceso mediante roles.
- Navegación hacia el portal correspondiente.

**Importante:** El usuario debe registrarse primero. No puede iniciar sesión con una cuenta que todavía no ha sido creada.

### 2. Gestión de mascotas

- Registro de nuevas mascotas.
- Información personal del propietario.
- Listado de mascotas registradas.
- Búsqueda de pacientes.
- Edición y eliminación de registros.
- Visualización de fotografías y datos de cada mascota.
- Consulta de información individual.

### 3. Agenda de citas

- Calendario de atención veterinaria.
- Selección de mascota, fecha y hora.
- Consulta de horarios disponibles.
- Validación para evitar reservas duplicadas.
- Confirmación de citas.
- Cancelación y actualización de estados.

### 4. Historial clínico

- Información de cada mascota.
- Datos del propietario.
- Registro de vacunas.
- Próximas revisiones.
- Historial de citas.
- Diagnósticos y tratamientos registrados.

### 5. Gestión de estados de las citas

El sistema contempla los siguientes estados:

- Programada.
- Pendiente.
- Confirmada.
- Atendida.
- Cancelada.

Cada cita relaciona una mascota con su fecha, hora y motivo de consulta. Cuando se registra la atención, también se almacena el diagnóstico y tratamiento correspondiente.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| Angular 18 | Framework principal |
| TypeScript 5.5 | Lenguaje de programación |
| Angular Material | Componentes de interfaz |
| Bootstrap 5 | Diseño adaptable |
| SCSS | Estilos personalizados |
| RxJS | Programación reactiva |
| Firebase Authentication | Autenticación de usuarios |
| localStorage | Persistencia local de mascotas y citas |
| GitHub Pages | Publicación de la aplicación |
| GitHub Actions | Automatización de procesos |

---

##  Arquitectura del proyecto

VetCare utiliza una arquitectura modular que organiza las funcionalidades y facilita el mantenimiento y la reutilización del código.

### Módulos principales

- **AuthModule:** administra el registro e inicio de sesión.
- **MascotasModule:** administra las mascotas y sus historiales clínicos.
- **CitasModule:** gestiona la programación y administración de citas.
- **SharedModule:** contiene componentes, directivas, pipes y recursos compartidos.
- **Core:** contiene modelos, servicios, configuración y protección de rutas.

### Programación orientada a objetos

El proyecto aplica principios de programación orientada a objetos mediante:

- Interfaces para definir contratos.
- Clases para representar las entidades del sistema.
- Herencia entre Persona y Dueño.
- Encapsulamiento de atributos y operaciones.
- Repositorios genéricos para reutilizar operaciones CRUD.

### Componentes reutilizables

Se implementan componentes compartidos como:

- Buscador.
- Avatar de mascota.
- Encabezado de página.
- Estado vacío.
- Indicador de estado.
- Tarjetas de información.

Se utiliza comunicación entre componentes mediante `@Input()` y `@Output()`.

### Directivas y pipes personalizados

**Directiva personalizada:**

- `ResaltarProximaDirective`: permite destacar próximas citas.

**Pipes personalizados:**

- `EstadoCitaPipe`: presenta los estados de las citas.
- `FechaCortaPipe`: permite mostrar fechas resumidas.
- `EdadMascotaPipe`: calcula la edad de las mascotas.

---

##  Estructura del proyecto

```text
VetCare/
│
├── src/
│   ├── app/
│   │   ├── auth/
│   │   ├── mascotas/
│   │   ├── citas/
│   │   ├── core/
│   │   │   ├── config/
│   │   │   ├── data/
│   │   │   ├── guards/
│   │   │   ├── models/
│   │   │   └── services/
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   ├── directives/
│   │   │   ├── pipes/
│   │   │   └── validators/
│   │   └── app-routing.module.ts
│   │
│   ├── assets/
│   ├── environments/
│   ├── index.html
│   └── styles.scss
│
├── docs/
├── scripts/
├── .github/
│   └── workflows/
├── angular.json
├── package.json
├── package-lock.json
└── README.md
```

---

##  Almacenamiento de información

El proyecto utiliza dos mecanismos principales:

### Firebase Authentication

Se utiliza para:

- Registrar cuentas de usuario.
- Autenticar mediante correo electrónico y contraseña.
- Gestionar el inicio y cierre de sesión.

### localStorage

Se utiliza para:

- Almacenar localmente los registros de mascotas.
- Guardar las citas registradas.
- Mantener la información en el navegador.
- Recuperar los datos almacenados durante posteriores visitas desde el mismo navegador.

**Consideración importante:** Los registros guardados en localStorage no constituyen una base de datos centralizada ni se sincronizan automáticamente entre dispositivos. Por ello, la versión actual está orientada a una demostración académica y requiere almacenamiento compartido y controles adicionales para utilizarse en una clínica real.

---

##  Instalación y ejecución

### Requisitos previos

- Node.js compatible con Angular 18.
- npm.
- Visual Studio Code (recomendado).
- Acceso a la configuración de Firebase Authentication del proyecto.

### 1. Clonar el repositorio

```bash
git clone https://github.com/valeriamoscoso8-a11y/VetCare.git
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd VetCare
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Ejecutar la aplicación

```bash
npm start
```

Abrir en el navegador:

```text
http://localhost:4200
```

---

##  Pruebas y validación

El proyecto incluye pruebas unitarias para diferentes elementos de la aplicación.

Entre ellas:

- Modelo de mascotas.
- Modelo de citas.
- Servicio de citas.
- Pipe de estados.
- Validadores de fechas.
- Componente buscador.

Para ejecutar las pruebas configuradas para integración continua:

```bash
npm run test:ci
```

Para compilar la aplicación:

```bash
npm run build
```

El proyecto también cuenta con un flujo de integración continua mediante GitHub Actions para automatizar la instalación de dependencias, ejecución de pruebas y compilación.

---

##  Publicación del proyecto

La aplicación se encuentra publicada mediante GitHub Pages.

**Enlace de acceso a VetCare:**

https://valeriamoscoso8-a11y.github.io/VetCare/

**Repositorio del código fuente:**

https://github.com/valeriamoscoso8-a11y/VetCare

---

##  Integrantes del proyecto

- Jennifer Aguirre Rojas.
- Valeria Moscoso Mesías.
- Cristian Cantos Otoleas.
- Bianka Gil Oliva.

---

##  Información académica

**Unidad didáctica:** Desarrollo de Interfaces 3.

**Institución:** Zegel.

**Proyecto:** Sistema de Gestión Veterinaria – VetCare.

---

##  VetCare

**Cuidamos cada etapa de la atención de tu mascota.**

Salud • Prevención • Bienestar
