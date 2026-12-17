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

---

## Novedades del panel (editar tocando)
- **Vista previa → toca cualquier texto, precio o descripción** y se abre un editor pegado al teclado. Lo ves cambiar arriba mientras escribes. Botón **Listo** siempre visible; **Guardar** también está en la vista previa.
- **Ordenar:** en la lista, mantén presionado ⠿ y arrastra. También ▲ ▼ en el editor rápido. Secciones: botón **Ordenar** junto a las categorías.
- **Pestaña Textos:** nombre, frase de bienvenida, saludo, recuadro «¿Antojo extra?» y pie del menú.
- **Precios:** escribe solo el número (12 → 12k). Si escribes «3k» dentro de un texto, se ve igual que un precio. Para resaltar palabras usa el botón **B**.
- **Actualizar tu sitio ya publicado:** vuelve a arrastrar esta carpeta a https://app.netlify.com/drop (o `firebase deploy --only hosting`). Tus datos en Firebase no se tocan.

## Carta mejorada (7 puntos)
- Panel → pestaña **Carta** → aviso «Carta mejorada lista» → **Aplicar** (o Ajustes → *Aplicar carta mejorada*). Conserva lo agotado, contacto y apariencia. Revisa y pulsa **Guardar**; antes de guardar puedes **Descartar**.
- Los precios se ven sin «k». Si quieres la «k» otra vez: Apariencia → *Mostrar la «k» en los precios*.
- Subtítulos de grupo (ej. «Copas con brownie»): en el editor de cada producto → *Extras* → *Subtítulo del grupo*.
- Impresión: `@page { margin: 0 }`, fondo y marco de borde a borde. Imprime con «Gráficos de fondo» activado y márgenes en *Ninguno*.

## Carta impresa (2 hojas, armado automático)
- Hoja 1: encabezado + 01 Calientes + 02 Copas de Helado (todas las copas, con y sin brownie). Hoja 2: 03 Bebidas Frías, 04 Jugos, Micheladas & Snacks + cierre.
- Se arma sola con los productos visibles (los ocultos no salen; los «agotados» salen sin la etiqueta). Cada categoría se reparte en 2 columnas parejas y se ajusta espaciado/letra para que cada hoja siempre quepa (`fitPages()` en index.html).
- El pie (Instagram, dirección, horario, WiFi) y la frase de cierre se copian de lo que editas en el panel; nada va fijo en el código.
- Los títulos de papel salen del menú; para cambiar uno, ajusta `PRINT_TITLES al inicio del bloque «Versión impresa» de index.html.


## Bienvenida con frases y eliminar productos

- **Pantalla de bienvenida:** al abrir el menú (o «Ver como cliente») aparece un saludo según la hora, «Dulce & Café» y una frase; dura 2,8 s y se cierra tocando. Cada cliente ve frases distintas hasta haber visto las 25 (se recuerda en su teléfono).
- **Editar:** en el panel → Vista previa → *Editar* están los botones **Frases de bienvenida** (activar/desactivar, editar, agregar, borrar, restaurar las 25) y **Probar bienvenida**. También en Apariencia. Se guarda con **Guardar**.
- **Eliminar productos:** en *Editar* cada producto tiene un botón rojo con papelera; pide confirmación y se borra de verdad al guardar (en el formulario del producto el botón Eliminar también confirma). «Descartar» o «Deshacer» lo recuperan si te equivocas.

## Mover productos de sección y ordenar secciones con el dedo

- **Mover un producto a otra sección:** mantén presionado el producto en la lista (o abre su editor y toca «Sección: … · Cambiar»). Elige la sección; queda al final de esa sección y puedes tocar «Deshacer».
- **Ordenar las secciones:** mantén presionado «Calientes», «Frías», etc. en la barra de arriba y arrástralo a izquierda o derecha. Un toque normal sigue seleccionándola. Se guarda con Guardar.

## Sabores u opciones por producto

En Editar, toca «＋ Agregar sabores u opciones» bajo cualquier producto (o abre su editor → pestaña **Sabores**). Escribe un sabor por línea y, si quieres, cambia el título («Sabores», «Rellenos», «Salsas»…). Se ven como etiquetas ordenadas bajo la descripción, también en la carta impresa. El botón Eliminar ahora está al final de cada producto.
