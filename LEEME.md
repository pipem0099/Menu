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
1. Entra a https://console.firebase.google.com con tu cuenta de Google → **Agregar proyecto** → ponle el nombre que quieras (el actual es `menu-4bb98`). (Puedes desactivar Google Analytics.)
2. En el proyecto: **Configuración del proyecto (⚙️) → Tus apps → icono `</>` (Web)** → registra la app → copia el bloque `firebaseConfig`.
3. Pega esos valores (`apiKey`, `authDomain`, `projectId`, `appId`) en **`firebase-config.js`** y escribe tu correo de Google en `OWNER_EMAIL`.

### 2) Activar el inicio de sesión
**Build → Authentication → Comenzar → Google → Habilitar** (elige tu correo como soporte).

### 3) Crear la base de datos
**Build → Firestore Database → Crear base de datos** → región `us-east1` (o la más cercana) → **modo producción**.
Luego pestaña **Reglas**: borra todo, pega el contenido de `firestore.rules` (ya trae los correos del dueño; deben ser **los mismos** que `OWNER_EMAIL` en `firebase-config.js`) → **Publicar**.

### 4) Publicar la página (Firebase Hosting, gratis)
En una terminal, dentro de esta carpeta:
```
npm install -g firebase-tools
firebase login
firebase use --add        # elige tu proyecto
firebase deploy            # publica la página y también las reglas de seguridad
```
(Si solo quieres la página: `firebase deploy --only hosting`. Si solo cambiaste los correos: `firebase deploy --only firestore:rules`.)
Te dará un enlace tipo `https://dulce-cafe.web.app`. Ese es tu menú. Tu panel está en `https://dulce-cafe.web.app/admin.html`.

> Alternativa sin terminal: arrastra esta carpeta a https://app.netlify.com/drop. Después, en Firebase → Authentication → Configuración → **Dominios autorizados**, agrega el dominio que te dé Netlify.

### 5) Primera vez en el panel
Entra a `/admin.html`, inicia sesión con Google y pulsa **Guardar** una vez: así tu carta queda en Firebase. Desde ahí, todo cambio se ve al instante en todos los celulares.

### 6) Código QR
Genera un QR (por ejemplo en https://www.qr-code-generator.com o desde Canva) con el enlace de tu menú. **No cambia nunca**, aunque edites la carta.

---

## Para imprimir
Panel → pestaña **Imprimir** → **Imprimir o guardar PDF**: guarda lo pendiente y abre **directo el diálogo de imprimir** (en el diálogo elige *Guardar como PDF*, tamaño **Carta**, y activa **Gráficos de fondo**). Al terminar o cancelar, esa pestaña se cierra sola y vuelves al panel. El cliente nunca ve el botón de imprimir (solo aparece con `index.html?imprimir=1`).

## Foto de fondo
Se guarda dentro de la carta (máx. ≈ 250 KB, se comprime sola). Si la carta pesara demasiado para Firebase (1 MB), el panel avisa y no guarda hasta que cambies o quites la foto. El historial local no guarda la foto.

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
- Los precios se ven sin «k» (también en textos: «3k» se muestra «3»). Si quieres la «k» otra vez: Apariencia → *Mostrar la «k» en los precios*.
- Subtítulos de grupo (ej. «Copas con brownie»): en el editor de cada producto → *Extras* → *Subtítulo del grupo*.
- Impresión: `@page { margin: 0 }`, fondo y marco de borde a borde. Imprime con «Gráficos de fondo» activado y márgenes en *Ninguno*.

## Carta impresa (hojas carta, armado automático)
- Las hojas se arman solas **midiendo el contenido real**: tantas hojas como hagan falta. Antes de imprimir, `fitPages()` mide el encabezado y cada categoría, las reparte por hojas y ajusta espaciado/letra de cada hoja para que se vea llena y simétrica.
- **Categoría completa o nada:** el título, el subtítulo y todos los productos de una categoría van juntos. Si no cabe en lo que queda de la hoja, pasa entera a la siguiente. Una categoría nunca se parte, salvo que sea más larga que una hoja entera (`PRINT_FILL`).
- **Dos columnas por categoría:** la mitad exacta (`Math.ceil(n/2)`) a la izquierda y el resto a la derecha; si la categoría tiene subgrupos (p. ej. «Copas con brownie»), el corte se hace en el cambio de subgrupo más cercano a la mitad para que ningún encabezado se repita en las dos columnas.
- Se mide con el tamaño real de la hoja Carta (aunque estés en el teléfono), y un producto sin precio sale sin línea punteada. Con un solo producto, se centra a ancho destacado.
- **Categorías cortas** (hasta 5 productos y poco texto, como Micheladas, Nevera o Snacks) consecutivas se ponen de a dos, lado a lado. Si una queda sin pareja (por ejemplo, si borras una), ocupa el ancho completo en 2 columnas.
- **Numeración dinámica** (01, 02, 03…) según el orden que dejes en el panel, igual en el menú digital y en el impreso. Las categorías ocultas o vacías no gastan número.
- Se arma con los productos visibles (los ocultos no salen). Los «agotados» salen con la etiqueta «Agotado»; para cambiarlo, ajusta `PRINT_SOLDOUT` en index.html: `'etiqueta'`, `'normal'` (salen como disponibles) u `'ocultar'` (no salen).
- El papel lee **exactamente lo mismo que el menú digital** (títulos, subtítulos, subgrupos, productos, precios, etiquetas, agotados y orden): no hay títulos fijos en el código. Cada vez que imprimes se vuelve a leer la carta guardada y el papel se arma desde cero. Si quieres un título distinto solo en papel, ponle `printTitle` a la categoría.


## Bienvenida con frases y eliminar productos

- **Pantalla de bienvenida:** al abrir el menú (o «Ver como cliente») aparece un saludo según la hora, «Dulce & Café» y una frase; dura como mínimo 8 s (configurable de 3 a 20 s) y se alarga sola si la frase es larga, para que se alcance a leer; se cierra tocando. Cada cliente ve frases distintas hasta haber visto las 25 (se recuerda en su teléfono).
- **Editar:** en el panel → Vista previa → *Editar* están los botones **Frases de bienvenida** (activar/desactivar, editar, agregar, borrar, restaurar las 25) y **Probar bienvenida**. También en Apariencia. Se guarda con **Guardar**.
- **Eliminar productos:** en *Editar* cada producto tiene un botón rojo con papelera; pide confirmación y se borra de verdad al guardar (en el formulario del producto el botón Eliminar también confirma). «Descartar» o «Deshacer» lo recuperan si te equivocas.

## Mover productos de sección y ordenar secciones con el dedo

- **Mover un producto a otra sección:** mantén presionado el producto en la lista (o abre su editor y toca «Sección: … · Cambiar»). Elige la sección; queda al final de esa sección y puedes tocar «Deshacer».
- **Ordenar las secciones:** mantén presionado «Calientes», «Frías», etc. en la barra de arriba y arrástralo a izquierda o derecha. Un toque normal sigue seleccionándola. Se guarda con Guardar.

## Sabores u opciones por producto

En Editar, toca «＋ Agregar sabores u opciones» bajo cualquier producto (o abre su editor → pestaña **Sabores**). Escribe un sabor por línea y, si quieres, cambia el título («Sabores», «Rellenos», «Salsas»…). Se ven como etiquetas ordenadas bajo la descripción, también en la carta impresa. El botón Eliminar ahora está al final de cada producto.
