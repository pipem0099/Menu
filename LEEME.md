# Dulce & Café · Menú digital + panel del dueño

## Qué contiene esta carpeta
| Archivo | Para qué sirve |
|---|---|
| `index.html` | **El menú que ve el cliente** (el QR apunta aquí). Limpio, sin botón de imprimir. |
| `admin.html` | **Tu panel de dueño.** Edita todo: precios, productos, textos, colores, fotos, WiFi… |
| `firebase-config.js` | Aquí pegas los datos de tu proyecto Firebase (una sola vez). |
| `firestore.rules` | Regla de seguridad: todos leen la carta, solo tú la editas. |
| `datos.js` | Carta inicial (respaldo). |
| `nucleo.js`, `cuadro.jpg`, `firebase.json` | Piezas internas. No hay que tocarlas. |

**Probar ya, sin configurar nada:** abre una ventana de terminal en esta carpeta y ejecuta `python3 -m http.server 8000`, luego entra a `http://localhost:8000/admin.html`. Funciona en *modo demo* (los cambios solo se guardan en ese navegador).

---

## Puesta en marcha (≈ 20 min, una sola vez)

### 1) Crear el proyecto en Firebase (gratis)
1. Entra a https://console.firebase.google.com con tu cuenta de Google → **Agregar proyecto** → nómbralo `dulce-cafe`. (Puedes desactivar Google Analytics.)
2. En el proyecto: **Configuración del proyecto (⚙️) → Tus apps → icono `</>` (Web)** → registra la app → copia el bloque `firebaseConfig`.
3. Pega esos valores (`apiKey`, `authDomain`, `projectId`, `appId`) en **`firebase-config.js`** y escribe tu correo de Google en `OWNER_EMAIL`.

### 2) Activar el inicio de sesión
**Build → Authentication → Comenzar → Google → Habilitar** (elige tu correo como soporte).

### 3) Crear la base de datos
**Build → Firestore Database → Crear base de datos** → región `us-east1` (o la más cercana) → **modo producción**.
Luego pestaña **Reglas**: borra todo, pega el contenido de `firestore.rules` **cambiando `tucorreo@gmail.com` por tu correo** → **Publicar**.

### 4) Publicar la página (Firebase Hosting, gratis)
En una terminal, dentro de esta carpeta:
```
npm install -g firebase-tools
firebase login
firebase use --add        # elige tu proyecto
firebase deploy --only hosting
```
Te dará un enlace tipo `https://dulce-cafe.web.app`. Ese es tu menú. Tu panel está en `https://dulce-cafe.web.app/admin.html`.

> Alternativa sin terminal: arrastra esta carpeta a https://app.netlify.com/drop. Después, en Firebase → Authentication → Configuración → **Dominios autorizados**, agrega el dominio que te dé Netlify.

### 5) Primera vez en el panel
Entra a `/admin.html`, inicia sesión con Google y pulsa **Guardar** una vez: así tu carta queda en Firebase. Desde ahí, todo cambio se ve al instante en todos los celulares.

### 6) Código QR
Genera un QR (por ejemplo en https://www.qr-code-generator.com o desde Canva) con el enlace de tu menú. **No cambia nunca**, aunque edites la carta.

---

## Para imprimir
Panel → **🖨️ Imprimir / PDF** → `Ctrl + P` → *Guardar como PDF*, tamaño **Carta**, activa **Gráficos de fondo**. El cliente nunca ve ese botón (solo aparece con `index.html?imprimir=1`).

## Seguridad en pocas palabras
- La clave `apiKey` de Firebase **no es secreta** (es normal que esté visible); lo que protege tu carta es `firestore.rules`.
- Sin tu cuenta de Google, nadie puede modificar el menú.
