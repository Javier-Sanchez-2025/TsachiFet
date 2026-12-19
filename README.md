# EduQuest 🎓🎮

> **Aprende, juega y supera tus límites.**

EduQuest es una plataforma educativa gamificada para estudiantes de colegio. Combina lecciones interactivas, videojuegos educativos, misiones, puntos de experiencia (XP), niveles, monedas, recompensas e insignias para que aprender sea más entretenido, accesible y motivador.

Proyecto desarrollado para **TsachiTech Fest 2026**.

- ✅ Full Stack real: el frontend consume una API REST propia.
- ✅ 100 % TypeScript (frontend y backend).
- ✅ Sin bases de datos (todo vive en memoria).
- ✅ Tutor virtual opcional con la API de NVIDIA (la clave se guarda solo en el backend).
- ✅ Responsive: computadoras, tablets y celulares.

---

## 🧰 Tecnologías

| Capa | Tecnologías |
|------|-------------|
| Frontend | React 18, TypeScript, Vite, Bootstrap 5, React Bootstrap, React Router DOM, Bootstrap Icons, CSS personalizado, Fetch API |
| Backend | Node.js, TypeScript, Express 4, CORS, `express.json()`, bcryptjs (hash de contraseñas), API de NVIDIA para el tutor |
| Datos | Arrays y objetos en memoria (se reinician al reiniciar el servidor) |

---

## 📋 Requisitos

- **Node.js 18 o superior** (recomendado 20 LTS o 22).
- npm 9 o superior.
- Un navegador moderno (Chrome, Edge, Firefox o Safari). La lectura en voz alta usa la Web Speech API del navegador.

---

## 🚀 Instalación y ejecución

Abre **dos terminales**: una para el backend y otra para el frontend.

### 1. Backend (puerto 4000)

```bash
cd eduquest/backend
npm install
cp .env.example .env     # opcional: los valores por defecto ya funcionan
npm run dev
```

Verás: `🚀 EduQuest API escuchando en http://localhost:4000/api`

### 2. Frontend (puerto 5173)

```bash
cd eduquest/frontend
npm install
cp .env.example .env     # opcional: define VITE_API_URL
npm run dev
```

Abre **http://localhost:5173** en el navegador.

### Variables de entorno

**backend/.env**

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `PORT` | `4000` | Puerto de la API |
| `CLIENT_URL` | `http://localhost:5173` | Origen(es) permitidos por CORS, separados por comas |
| `SESSION_HOURS` | `12` | Duración de la sesión |
| `NVIDIA_API_KEY` | *(vacío)* | Clave de la API de NVIDIA para el tutor virtual (empieza con `nvapi-`) |
| `NVIDIA_MODEL` | `meta/llama-3.1-70b-instruct` | Modelo de chat que usa el tutor |
| `NVIDIA_BASE_URL` | `https://integrate.api.nvidia.com/v1` | URL de la API (normalmente no se cambia) |

> **Cómo obtener la clave:** entra a https://build.nvidia.com, inicia sesión y pulsa **Get API Key**. Pégala en `backend/.env` y reinicia el backend. Sin clave, todo funciona menos el tutor, que muestra un aviso.

**frontend/.env**

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `VITE_API_URL` | *(vacío)* | URL base de la API. Si está vacía se usa automáticamente `http://<equipo-que-abre-la-página>:4000/api` |

> Si cambias el puerto del frontend, agrega esa URL a `CLIENT_URL` en el backend.

### Scripts disponibles

| Carpeta | Comando | Qué hace |
|---------|---------|----------|
| backend | `npm run dev` | Servidor con recarga automática (tsx watch) |
| backend | `npm run build` / `npm start` | Compila a `dist/` y ejecuta la versión compilada |
| frontend | `npm run dev` | Servidor de desarrollo de Vite |
| frontend | `npm run build` | Verifica tipos y genera la versión de producción |

---

## 🔑 Credenciales de demostración

| Campo | Valor |
|-------|-------|
| Correo | `demo@eduquest.com` |
| Usuario | `demo` |
| Contraseña | `Demo1234` |

El usuario demo ya tiene algo de progreso (2 lecciones, 2 partidas, 3 insignias, nivel 2). Al iniciar sesión su racha sube a 3 días y gana la insignia **Racha de 3 días**.

En la pantalla de inicio de sesión hay un botón **“Usar credenciales demo”** que rellena el formulario.

También existen seis compañeros ficticios (Valentina Ríos, Mateo Andrade, etc.) para poblar la tabla de clasificación. Todos usan la contraseña `Demo1234`. Ninguno contiene información personal real.

> ⚠️ Como los datos están en memoria, al reiniciar el backend se pierden los usuarios registrados y el progreso. El frontend detecta la sesión inválida y te devuelve al inicio de sesión.

---

## ✨ Funcionalidades

### Landing page
Logo, menú, hero con el eslogan, botón **Comenzar ahora**, secciones *¿Cómo funciona?*, *Beneficios*, materias y videojuegos (cargados desde la API) y footer.

### Registro e inicio de sesión
- Validación en el cliente **y** en el servidor, con mensajes por campo.
- Contraseñas guardadas con **bcryptjs** (nunca en texto plano).
- Inicio de sesión con correo **o** nombre de usuario.
- Sesiones con token aleatorio guardadas en memoria (`Authorization: Bearer <token>`).

### Dashboard
Bienvenida, nivel, XP, monedas, barra de progreso al siguiente nivel, racha, misiones pendientes, últimas actividades, accesos rápidos a materias y juegos, e insignias obtenidas. Todo proviene del backend.

### Biblioteca educativa
Seis materias (Matemáticas, Ciencias Naturales, Lengua y Literatura, Historia, Inglés, Informática), cada una con icono, descripción, dificultad, tiempo estimado y **5 lecciones** (30 en total).

Cada lección tiene secciones, ejemplos, **3 preguntas de repaso** y el botón **Completar lección**. Las preguntas de repaso aparecen una a la vez y el estudiante avanza cuando quiere. Si se equivoca, ve su respuesta, la correcta y por qué. Al final hay un resumen antes de completar la lección. El servidor califica las respuestas y otorga:
- el XP base de la lección + **5 XP por cada respuesta de repaso correcta**;
- monedas.

Completar de nuevo una lección no vuelve a dar XP.

### Videojuegos educativos

Cada partida se crea en el servidor (`GET /api/games/:id/questions`) y se califica en el servidor al enviarla (`POST /api/games/:id/submit`). Una partida no puede enviarse dos veces.

| Juego | Mecánica | XP |
|-------|----------|----|
| ⚡ **Desafío relámpago** | 10 preguntas de todas las materias, 4 opciones, sin límite de tiempo | 10 por acierto + 20 si son todas correctas |
| ➗ **Reto matemático** | 10 operaciones aleatorias (+, −, ×, ÷), sin límite de tiempo y con solución paso a paso al fallar | 8 por acierto + 20 si son todas correctas |
| 🧠 **Memoria educativa** | 12 tarjetas (6 parejas concepto ↔ definición), cuenta movimientos | 20 + hasta 40 de bono (−4 por movimiento extra) |
| ❓ **Quiz educativo** | Eliges materia, 8 preguntas, se muestra si es correcta y la explicación | 10 por acierto + 25 si son todas correctas |

Ningún juego tiene temporizador: el estudiante pulsa **Siguiente pregunta** cuando está listo. Cada error muestra la respuesta elegida, la correcta, una explicación y un enlace para repasar la materia. Al terminar aparece la lista **Repasa tus errores**. Se puede responder con las teclas **1–4** o **A–D**.

### Lecciones recomendadas
En el dashboard y en la biblioteca aparece **Recomendado para ti**: lecciones donde fallaste preguntas de repaso, materias donde te fue mal en el quiz, la siguiente lección de lo que ya empezaste y materias nuevas por explorar.

### Tutor virtual (Profe Quest)
Chat de ida y vuelta con un modelo de lenguaje de NVIDIA. El tutor recuerda la conversación, explica paso a paso, hace preguntas para comprobar que entendiste y recomienda lecciones de la biblioteca con un botón para abrirlas. Conoce tu nivel y los temas que te conviene repasar. Desde cada lección hay un botón **Preguntar al tutor**. La clave de NVIDIA nunca llega al navegador: el backend hace la llamada.

### Misiones
4 misiones diarias y 4 semanales (completar lecciones, responder correctamente, jugar partidas, conseguir XP, puntuación perfecta, completar el juego de memoria). El progreso se actualiza **automáticamente** al completar actividades. Las diarias se reinician cada día y las semanales cada lunes. Al completarse, se reclama la recompensa (XP + monedas).

### Niveles y recompensas
| Nivel | Nombre | XP mínimo |
|-------|--------|-----------|
| 1 | Principiante | 0 |
| 2 | Explorador | 100 |
| 3 | Aprendiz | 300 |
| 4 | Estratega | 600 |
| 5 | Maestro del conocimiento | 1000 |

- **8 insignias** automáticas: primera lección, primer videojuego, 100 XP, cinco misiones, puntuación perfecta, cinco lecciones, racha de 3 días y jugar los cuatro juegos.
- **8 recompensas** canjeables con monedas (avatares, títulos y marcos). Algunas requieren un nivel mínimo. Se equipan automáticamente y aparecen en el perfil y en la clasificación.

### Clasificación
Podio y tabla con posición, estudiante, nivel, XP, insignias y racha. Incluye los usuarios demo y todos los registrados durante la sesión, y resalta tu fila.

### Perfil
Nombre, usuario, correo, título, nivel, XP, monedas, insignias, lecciones completadas, juegos realizados y estadísticas (precisión, XP de los últimos 7 días, progreso por materia y rendimiento por juego). Permite editar nombre, usuario, correo, biografía y contraseña (pidiendo la actual).

### Accesibilidad
Botón flotante (esquina inferior izquierda) con:
- **A+ / A− / A**: aumentar, reducir o restablecer el tamaño del texto.
- **Alto contraste**: fondo negro, bordes blancos y acentos amarillos.
- **Leer esta página**: lectura en voz alta con la Web Speech API. Además, cada lección, sección y pregunta tiene su botón **Escuchar / Leer**.
- Navegación por teclado: enlace “Saltar al contenido principal”, foco visible, atajos 1–4 en los juegos y tarjetas de memoria operables con Tab y Enter.
- Etiquetas accesibles (`label`, `aria-label`, `aria-live`, `role`) en formularios, botones y notificaciones.
- Las preferencias se recuerdan en el navegador y se respeta `prefers-reduced-motion`.

---

## 🔌 Endpoints de la API

URL base: `http://localhost:4000/api`

Todas las respuestas tienen el formato:

```json
{ "success": true, "message": "OK", "data": { } }
{ "success": false, "message": "Revisa los datos del formulario.", "errors": { "email": "..." } }
```

🔒 = requiere `Authorization: Bearer <token>` · 🔓 = público (si envías el token, incluye tu progreso)

| Método | Ruta | Acceso | Descripción |
|--------|------|--------|-------------|
| GET | `/health` | 🔓 | Estado del servidor |
| POST | `/auth/register` | 🔓 | Registro `{ fullName, username, email, password, confirmPassword }` → `{ token, user }` |
| POST | `/auth/login` | 🔓 | Inicio de sesión `{ identifier, password }` → `{ token, user }` |
| POST | `/auth/logout` | 🔒 | Elimina la sesión |
| GET | `/users/profile` | 🔒 | Perfil del estudiante |
| PUT | `/users/profile` | 🔒 | Actualiza `{ fullName?, username?, email?, bio?, currentPassword?, newPassword? }` |
| GET | `/subjects` | 🔓 | Materias con sus lecciones y avance |
| GET | `/lessons?subject=ID` | 🔓 | Lista de lecciones (filtro opcional) |
| GET | `/lessons/recommended` | 🔒 | Lecciones recomendadas con su motivo |
| GET | `/lessons/:id` | 🔓 | Lección completa |
| POST | `/lessons/:id/complete` | 🔒 | Completa la lección `{ answers: number[] }` |
| GET | `/games` | 🔓 | Catálogo de juegos |
| GET | `/games/:id/questions?subject=ID` | 🔒 | Crea una partida (`subject` es obligatorio para `quiz`) |
| POST | `/games/:id/submit` | 🔒 | Envía `{ sessionId, answers?, matchedPairIds?, moves?, durationSeconds }` |
| GET | `/missions` | 🔒 | Misiones con progreso del periodo actual |
| POST | `/missions/:id/progress` | 🔒 | `{ action: "claim" }` reclama la recompensa · `{ action: "sync" }` solo consulta |
| GET | `/leaderboard` | 🔓 | Clasificación por XP |
| GET | `/rewards` | 🔒 | Niveles, recompensas e insignias |
| POST | `/rewards/:id/redeem` | 🔒 | Canjea (o vuelve a equipar) una recompensa |
| GET | `/stats` | 🔒 | Estadísticas de aprendizaje |
| GET | `/chat/status` | 🔒 | Indica si el tutor está configurado |
| POST | `/chat` | 🔒 | Envía `{ messages: [{ role: "user" \| "assistant", content }] }` → `{ reply, suggestedLessons }` |

Códigos HTTP usados: `200`, `201`, `400` (validación), `401` (sin sesión o credenciales inválidas), `403`, `404`, `409` (correo o usuario duplicado), `429` (demasiados mensajes al tutor), `500`, `502`/`503` (tutor sin configurar o NVIDIA no disponible).

### Ejemplo rápido con curl

```bash
TOKEN=$(curl -s -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"identifier":"demo","password":"Demo1234"}' | node -pe "JSON.parse(require('fs').readFileSync(0)).data.token")

curl -s http://localhost:4000/api/users/profile -H "Authorization: Bearer $TOKEN"
```

---

## 🗂️ Estructura del proyecto

```
eduquest/
├── backend/
│   ├── src/
│   │   ├── controllers/   # Reciben la petición y responden JSON
│   │   ├── routes/        # Definición de endpoints
│   │   ├── services/      # Lógica de negocio (XP, niveles, misiones, juegos...)
│   │   ├── data/          # Datos en memoria: materias, lecciones, preguntas, usuarios demo
│   │   ├── middleware/    # Autenticación y manejo de errores
│   │   ├── types/         # Tipos TypeScript
│   │   ├── utils/         # Helpers, errores y formato de respuestas
│   │   ├── app.ts         # Configuración de Express
│   │   └── server.ts      # Arranque del servidor
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── assets/        # Ilustraciones
│   │   ├── components/    # Componentes reutilizables
│   │   ├── pages/         # Páginas (y pages/games con los 4 juegos)
│   │   ├── layouts/       # Estructura general
│   │   ├── services/      # Llamadas a la API con Fetch
│   │   ├── hooks/         # useApi, useSpeech, useCountdown, useGameSubmit...
│   │   ├── context/       # Sesión, accesibilidad y notificaciones
│   │   ├── types/         # Tipos TypeScript
│   │   ├── styles/        # CSS personalizado
│   │   ├── App.tsx        # Rutas
│   │   └── main.tsx       # Punto de entrada
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── README.md
```

### ¿Cómo fluye una actividad?

1. El estudiante completa una lección o un juego en el frontend.
2. El servicio del frontend (`services/*.ts`) envía el resultado con Fetch.
3. La ruta → controlador → servicio del backend califica el resultado.
4. `progressService.applyGain()` suma XP y monedas, actualiza la racha, avanza las misiones, revisa insignias y detecta la subida de nivel, **modificando el estado en memoria**.
5. El frontend muestra notificaciones de recompensa y vuelve a pedir el perfil para actualizar la barra superior.

---

## 🛠️ Solución de problemas

- **“No se pudo conectar con el servidor”**: verifica que el backend esté corriendo en el puerto 4000 y que `VITE_API_URL` apunte a él.
- **Error de CORS**: agrega la URL del frontend a `CLIENT_URL` en `backend/.env`.
- **Me sacó de la sesión**: el backend se reinició y las sesiones en memoria se borraron. Vuelve a iniciar sesión (si te registraste, crea la cuenta de nuevo).
- **No escucho la lectura en voz alta**: depende de las voces instaladas en tu sistema y navegador.
- **El tutor dice que no está configurado**: falta `NVIDIA_API_KEY` en `backend/.env` o no reiniciaste el backend.
- **El tutor responde "modelo no disponible"**: cambia `NVIDIA_MODEL` por otro modelo de chat de build.nvidia.com (por ejemplo `meta/llama-3.1-8b-instruct`).

---

© 2026 EduQuest · Proyecto estudiantil para TsachiTech Fest 2026.
