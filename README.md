# VetCare – Sistema de Gestión Veterinaria

VetCare es una aplicación web desarrollada con **Angular 18, TypeScript, Angular Material y Bootstrap 5** para gestionar mascotas, propietarios, citas y atenciones veterinarias.

## Autenticación y almacenamiento local

Esta versión funciona **sin Supabase ni servicios externos de autenticación**. Cada persona puede crear una cuenta desde “Regístrate aquí” con sus datos, correo y una contraseña propia; después podrá iniciar sesión con esa cuenta desde el mismo navegador.

- Las cuentas y la sesión se guardan en `localStorage` del navegador.
- La contraseña se almacena como hash SHA-256 con salt; no se guarda como texto visible.
- No se verifica que el usuario sea propietario real del correo. Es una autenticación local para demostración.
- Las cuentas, mascotas, citas y demás registros no se sincronizan entre navegadores, computadoras ni celulares.
- Si se borran los datos del navegador, se pueden perder las cuentas y los registros.

**Importante:** esta modalidad es apropiada para una demostración académica/local, no para proteger información clínica real ni para un sistema multiusuario en producción. Para autenticar usuarios de forma segura y compartir datos entre dispositivos se necesita un backend o proveedor de autenticación.

## Crear una cuenta e ingresar

1. Abre VetCare y selecciona **Regístrate aquí**.
2. Completa nombres, apellidos, teléfono, correo y crea una contraseña de al menos 8 caracteres.
3. Después de crear la cuenta, VetCare iniciará la sesión local.
4. En visitas posteriores, ingresa con el mismo correo y contraseña que creastes en el mismo navegador.

Cada cuenta nueva se registra con el rol `cliente` y accede al portal correspondiente. Las secciones internas de administración/veterinaria conservan sus restricciones por rol.

## Requisitos

- Node.js compatible con Angular 18.
- npm.

## Ejecutar en la computadora

```bash
npm install
npm start
```

Abre `http://localhost:4200` en el navegador.

## Compilar para publicación

```bash
npm run build
```

Publica el contenido generado por Angular en el servicio de hosting elegido. Recuerda que GitHub Pages publica la interfaz, pero no convierte `localStorage` en una base de datos compartida: cada visitante tendrá sus propios datos locales en su navegador.
