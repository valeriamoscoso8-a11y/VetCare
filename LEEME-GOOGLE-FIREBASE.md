# Activar el inicio de sesión con Google en VetCare

El botón de Google ya está incorporado en la pantalla de inicio de sesión. Para que funcione con cuentas reales, debes vincular VetCare a un proyecto de Firebase Authentication. No es posible autenticar Gmail de forma segura usando solamente `localStorage`.

## 1. Crear y configurar Firebase

1. Entra en https://console.firebase.google.com/ con tu cuenta Google.
2. Crea un proyecto llamado `VetCare` (o selecciona uno que ya tengas).
3. En el proyecto, abre **Authentication** > **Comenzar**.
4. En **Método de acceso**, habilita **Google** y guarda los cambios.
5. En **Configuración del proyecto** > **General**, registra una aplicación web (`</>`).
6. Copia los valores de `apiKey`, `authDomain`, `projectId` y `appId` que Firebase muestra.
7. Abre `src/environments/environment.ts` y reemplaza los valores `REEMPLAZAR_...` por los valores reales.

## 2. Autorizar la web publicada

En Firebase Authentication > Settings / Dominios autorizados, agrega el dominio exacto donde se publicará VetCare, por ejemplo `TU-USUARIO.github.io`. Para pruebas locales, agrega `localhost` si no aparece ya.

## 3. Dar acceso de personal al profesor (opcional)

Por seguridad, cualquier persona que use Google se registra como **cliente** por defecto. Si el profesor debe entrar a las pantallas de veterinario/gestión, agrega su Gmail exacto al arreglo `personalEmails` en `src/environments/environment.ts`:

```ts
personalEmails: ['correo-real-del-profesor@gmail.com'],
```

No asignes el rol de personal a todos los usuarios de Google. Solo las direcciones que tú autorices deben acceder a esas pantallas.

## 4. Instalar y probar

En la terminal, dentro de la carpeta del proyecto:

```bash
npm install
npm start
```

Abre `http://localhost:4200`, pulsa **Iniciar sesión con Google** y selecciona la cuenta que quieras usar.

## Importante

- El inicio de sesión con Google requiere conexión a Internet y configuración real de Firebase.
- No compartas contraseñas de Gmail. Google se encarga de autenticar la cuenta.
- Los módulos y pantallas de mascotas, agenda, veterinario e historial clínico no se han rediseñado ni sustituido.
- Esta integración añade identidad/autenticación. No convierte automáticamente los datos que siguen guardándose localmente en datos sincronizados entre computadoras.
- El arreglo `personalEmails` se usa para decidir qué cuenta Google recibe el rol de veterinario en la interfaz. Para una aplicación pública real, los permisos sensibles también deben validarse en un backend confiable.
