# 1. Definición del problema

## Situación

Una clínica veterinaria en crecimiento necesita organizar mejor la atención de sus pacientes. El proceso manual dificulta el registro de mascotas, el control de horarios y la consulta del historial de atenciones.

## Problemas identificados

| Problema | Consecuencia |
|---|---|
| Los clientes deben llamar para solicitar una cita | Esperas, llamadas no atendidas y pérdida de reservas |
| No hay una agenda visual de horarios | Confusión sobre los espacios disponibles y riesgo de duplicar reservas |
| El historial de cada mascota no está centralizado en una ficha | El personal puede no tener a mano los antecedentes de atención |
| Los datos de mascotas y propietarios se registran de forma dispersa | Mayor dificultad para buscar y actualizar información |

## Usuarios y necesidades

| Usuario | Necesidad | Respuesta de VetCare |
|---|---|---|
| Personal administrativo | Registrar mascotas y propietarios; consultar horarios | Formularios reactivos, listado con búsqueda y agenda con calendario |
| Veterinario | Revisar antecedentes y registrar diagnóstico y tratamiento | Historial clínico por mascota y registro de atención |
| Cliente | Contar con una vía organizada para el proceso de atención | La autenticación distingue el rol cliente y muestra un portal inicial; la reserva desde ese portal queda como mejora futura |

## Solución propuesta

| Necesidad | Funcionalidad |
|---|---|
| Registrar pacientes | Formulario de mascota y propietario con validaciones |
| Encontrar registros | Búsqueda por mascota, propietario o DNI y filtro por especie |
| Programar citas | Calendario con horarios cada 30 minutos, bloqueo de horarios ocupados o pasados y prevención de duplicados en el servicio |
| Consultar antecedentes | Ficha clínica e historial en línea de tiempo |
| Registrar una atención | Formulario para diagnóstico y tratamiento |
| Controlar accesos | Registro e inicio de sesión local y rutas protegidas por rol |

## Alcance de esta versión

**Incluido:**
- Registro, edición, listado y eliminación de mascotas.
- Registro de datos del propietario.
- Agenda y administración de citas.
- Historial de atención, diagnóstico y tratamiento.
- Inicio de sesión y registro local mediante correo y contraseña.
- Perfiles y roles de usuario.
- Interfaz adaptable a escritorio y móvil.

**Limitación técnica que debe tenerse presente:**
La autenticación, las cuentas y los datos de mascotas y citas se guardan en `localStorage` del navegador. No se sincronizan entre dispositivos ni se verifica la propiedad del correo. Esta modalidad es solo para demostración académica; para un uso clínico real se requiere un backend seguro y almacenamiento centralizado.

**Mejoras futuras:**
- Reserva de citas desde el portal del cliente.
- Recordatorios por correo o WhatsApp.
- Sincronización remota y multiusuario de mascotas, propietarios, citas e historiales.
