
# 🐾 VetCare – Sistema de Gestión Veterinaria

**VetCare** es una aplicación web desarrollada para optimizar la gestión de una clínica veterinaria mediante el registro de mascotas, administración de citas y consulta de historiales clínicos.

El sistema busca mejorar la organización de la atención veterinaria, facilitar el acceso a la información y ofrecer una experiencia intuitiva para los usuarios.

🌐 **Aplicación publicada:**  
https://valeriamoscoso8-a11y.github.io/VetCare/

💻 **Repositorio GitHub:**  
https://github.com/valeriamoscoso8-a11y/VetCare

---

## 🎯 Objetivo del proyecto

Digitalizar los principales procesos de atención de una clínica veterinaria, permitiendo:

- Registrar mascotas y sus propietarios.
- Consultar, editar y eliminar registros de mascotas.
- Programar y visualizar citas mediante un calendario.
- Consultar los horarios disponibles.
- Gestionar los estados de las citas.
- Registrar diagnósticos y tratamientos.
- Consultar el historial clínico de cada mascota.

## 🚀 Funcionalidades principales

### 1. Autenticación de usuarios
- Registro de usuarios.
- Inicio y cierre de sesión.
- Autenticación mediante Firebase Authentication.
- Identificación de perfiles y roles de usuario.

### 2. Gestión de mascotas
- Registro de nuevas mascotas.
- Información del propietario.
- Listado y búsqueda de pacientes.
- Edición y eliminación de registros.
- Visualización de fotografías y datos de cada mascota.

### 3. Agenda de citas
- Calendario de atención veterinaria.
- Selección de mascota, fecha y hora.
- Consulta de horarios disponibles.
- Validación para evitar reservas duplicadas.
- Confirmación y cancelación de citas.

### 4. Historial clínico
- Información de cada mascota.
- Registro de vacunas.
- Próximas revisiones.
- Historial de citas.
- Diagnósticos y tratamientos registrados.

### 5. Gestión de estados
El sistema contempla los siguientes estados:

- Programada.
- Pendiente.
- Confirmada.
- Atendida.
- Cancelada.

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

- **AuthModule:** registro e inicio de sesión.
- **MascotasModule:** administración de mascotas e historial clínico.
- **CitasModule:** programación y gestión de citas.
- **SharedModule:** componentes, directivas, pipes y recursos compartidos.
- **Core:** modelos, servicios, configuración y protección de rutas.

### Programación orientada a objetos

El proyecto aplica principios de programación orientada a objetos mediante:

- Interfaces para definir contratos.
- Clases para representar entidades.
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

**Directiva:**
- `ResaltarProximaDirective`: permite destacar próximas citas.

**Pipes:**
- `EstadoCitaPipe`: presenta los estados de las citas.
- `FechaCortaPipe`: permite mostrar fechas resumidas.
- `EdadMascotaPipe`: calcula la edad de las mascotas.

---

## 📁 Estructura del proyecto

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

El proyecto utiliza dos mecanismos:

**Firebase Authentication**
- Gestiona el registro e inicio de sesión mediante correo electrónico y contraseña.

**localStorage**
- Almacena localmente los registros de mascotas y citas.
- Mantiene los datos en el navegador.
- No constituye una base de datos centralizada ni sincroniza automáticamente los registros entre dispositivos.

Por esta razón, la versión actual está orientada a una demostración académica y requiere una solución de almacenamiento compartido y controles adicionales para utilizarse en una clínica real.

---

##  Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Visual Studio Code (recomendado).
- Acceso a la configuración del proyecto Firebase para la autenticación.

### 1. Clonar el repositorio

```bash
git clone https://github.com/valeriamoscoso8-a11y/VetCare.git
```

### 2. Ingresar a la carpeta

```bash
cd VetCare
```

### 3. Instalar dependencias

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

## 🧪 Pruebas y validación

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

La compilación permite verificar la generación de los archivos necesarios para publicar el proyecto.

---

## 🌐 Publicación

La aplicación se encuentra publicada mediante GitHub Pages.

**Enlace de acceso:**

https://valeriamoscoso8-a11y.github.io/VetCare/

**Repositorio del código fuente:**

https://github.com/valeriamoscoso8-a11y/VetCare

---

## 👥 Integrantes del proyecto

- Jennifer Aguirre Rojas.
- Valeria Moscoso Mesías.
- Cristian Cantos Otoleas.
- Bianka Gil Oliva.

---

## 🎓 Proyecto académico

**Unidad didáctica:** Desarrollo de Interfaces 3.

**Institución:** Zegel.

**Proyecto:** Sistema de Gestión Veterinaria – VetCare.

---

## 💚 VetCare

**Cuidamos cada etapa de la atención de tu mascota.**

Salud • Prevención • Bienestar
