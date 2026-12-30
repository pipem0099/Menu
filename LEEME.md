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
Panel → pestaña **Imprimir** → **Imprimir o guardar PDF**: guarda lo pendiente y abre **directo el diálogo de imprimir** (en el diálogo elige *Guardar como PDF*, tamaño **Oficio 8,5 x 13**, y activa **Gráficos de fondo**). Al terminar o cancelar, esa pestaña se cierra sola y vuelves al panel. El cliente nunca ve el botón de imprimir (solo aparece con `index.html?imprimir=1`).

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

## Carta impresa (2 hojas Carta: frente y respaldo)
Panel → pestaña **Imprimir** → **Imprimir o guardar PDF**: guarda lo pendiente y abre **directo el diálogo de imprimir** (elige *Guardar como PDF*, tamaño **Oficio 8,5 x 13**, y activa **Gráficos de fondo**). Al terminar o cancelar, esa pestaña se cierra sola.

- **Hoja 1 (Cafetería & Dulce):** encabezado completo + Calientes & Tradición + Postres & Copas de Helado. Al pie: «Continúa al respaldo…» (editable en Textos del menú) y la dirección.
- **Hoja 2 (Refrescantes, Tardeo & Antojos):** encabezado de una línea (DULCE & CAFÉ) + Bebidas Frías + Jugos | Micheladas lado a lado + franja Nevera | Snacks al pie + mensaje final en cursiva con ✦.
- **Qué categoría va en qué hoja:** campo **«Hoja de la carta impresa»** de cada categoría (1 = frente, 2 = respaldo). Si lo dejas vacío, se decide por el nombre (Calientes, Postres, Copas, Helado, Tortas → hoja 1; el resto → hoja 2). Nevera y Snacks van siempre en la franja del final.
- **Ninguna categoría se parte.** Dentro de cada una, 2 columnas con la mitad exacta (`Math.ceil(n/2)`) a la izquierda y el resto a la derecha; con un solo producto se centra. Las categorías cortas (hasta 5 productos y poco texto) consecutivas van de a dos, y la que quede sola ocupa el ancho completo.
- **Siempre 2 hojas y letra lo más grande posible:** cada hoja es de tamaño fijo y los bloques se reparten con `space-between`. Como el navegador del teléfono no mide bien la hoja, el tamaño se **calcula** a partir del contenido: cada hoja usa la letra más grande que le cabe, hasta `PRINT_TYPE` (hoy +12 % sobre la base: nombres ≈ 11,3 pt, descripciones ≈ 8,7 pt), y baja solo si hay demasiado contenido. La hoja 1 es la que más contenido lleva, por eso suele quedar con letra menor que la hoja 2. Para agrandarla: quita o acorta productos de esa hoja, o mueve una categoría a la otra con el campo «Hoja de la carta impresa».
- Sin números de sección, sin cajas en las notas (cursiva con ✦), líneas punteadas cortas entre nombre y precio, precios con cifras tabulares.
- **Copas condensadas:** «Copa de Helado con Brownie» y «Copa de Helado Artesanal» son 2 productos con 3 tamaños (1, 2 y 3 bolas) en una sola línea. Cualquier producto con variantes «1 Bola / 2 Bolas / 3 Bolas» se muestra así automáticamente.
- El papel lee exactamente lo mismo que el menú digital: no hay títulos fijos en el código. Cada vez que imprimes se vuelve a leer la carta guardada y el papel se arma desde cero. Los «agotados» salen con la etiqueta «Agotado» (`PRINT_SOLDOUT` en index.html: `'etiqueta'`, `'normal'` u `'ocultar'`).
- El pie (Instagram, dirección, horario, WiFi) y la frase de cierre se copian de lo que editas en el panel.
- Un producto sin precio sale sin línea punteada.

## Reglas de la carta impresa (producto por producto)
- **Disponibilidad:** en papel **no salen** los productos ocultos o agotados, las **presentaciones** marcadas «Agotada» ni los **sabores** desactivados (se activan y desactivan tocándolos en el editor del producto → Sabores). El menú digital oculta presentaciones y sabores inactivos, y muestra «Agotado» en los productos agotados. `PRINT_SOLDOUT` en index.html cambia lo del papel.
- **Precios:** siempre con «k» y sin ceros sobrantes (8000 → 8k, 7500 → 7.5k, 8.0 → 8k). Van alineados a la derecha, en negrita, con puntos guía; las presentaciones van en lista vertical, nunca dentro de un párrafo.
- **Listas con títulos automáticos:** presentaciones + sabores → «1. ELIGE EL TAMAÑO:» y «2. ELIGE TUS SABORES:» (el título se cambia en el producto, p. ej. «Elige la base» / «Elige la fruta» en el Jugo Natural); precio único + sabores → «ELIGE 1 SABOR:».
- **Alcohol:** en cada producto, «Alcohol» → Con alcohol / Sin alcohol, y se muestra una etiqueta junto al nombre (texto editable: «Con cerveza»).
- **Impresión para imprenta:** el marco decorativo queda a 5 mm del borde (`PRINT_SAFE_MM`), el fondo llega a sangre, colores exactos, grises de descripciones y puntos guía más oscuros, y exactamente 2 hojas.

## Revisar la carta y proteger tus cambios
- **Ajustes → Revisar la carta → Revisar:** lista productos sin precio o sin nombre, precios raros, productos repetidos entre categorías, categorías vacías y descripciones tan largas que achican la letra impresa. Cada punto tiene un botón **Abrir** que va directo al producto. Conviene pulsarlo antes de cada impresión.
- **Carta impresa:** el mismo botón informa la letra que le queda a cada hoja, avisa si una hoja **no cabe** (parte del final se recortaría) y propone otro reparto de categorías con un botón **Aplicar**. Cada hoja es de alto fijo: nunca pasa a una 3.ª hoja ni mueve los pies de página. El alto de cada producto se calcula midiendo el texto real (descripciones, nombres largos y filas de cápsulas de sabores).
- **Títulos de las listas editables:** «1. ELIGE EL TAMAÑO:», «2. ELIGE TUS SABORES:» y «ELIGE 1 SABOR:» se cambian tocándolos en el editor, o en el producto → Sabores (el «1.» y «2.» se ponen solos).
- **No se pisan cambios:** si guardas desde un dispositivo y la carta ya se había guardado desde otro (tú desde el celular y otra persona desde el computador, por ejemplo), el panel avisa antes de reemplazarla.
- **Seguridad:** `firebase.json` y `_headers` (Netlify) agregan protecciones estándar del navegador (nosniff, referrer, marcos), y las reglas de Firestore no aceptan guardar una carta sin categorías. Después de publicar, copia `firestore.rules` en la consola de Firebase (o `firebase deploy --only firestore:rules`).

## Aplicar la nueva organización
Panel → Ajustes → **Nueva organización de la carta → Aplicar**. Reemplaza tus categorías por las de la carta de 2 hojas (Migote a 14k, productos nuevos: Fresas con Crema, Aromática y Michelada de Bretaña, Nevera con precios). **Tus categorías actuales no se borran: todas quedan ocultas al final** (con el prefijo «Anterior ·»). Con el botón **Recuperar mis descripciones** puedes traer de vuelta tus textos desde ahí o desde el historial de ese dispositivo, y con **Desde un respaldo (.json)** desde el archivo que exportaste (solo cambia descripciones y subtítulos; no toca precios, orden ni productos). Nada se publica hasta que guardes, y puedes descartar antes. Revisa Aromática y Fresas con Crema: sus descripciones las escribí yo.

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
- Las hojas las **reparte el navegador al imprimir**: tantas como hagan falta. (Antes se medían con JavaScript, pero en el teléfono esa medición no coincidía con la hoja real y dejaba las hojas a medio llenar.) Cada bloque no se parte, y el margen de arriba y de abajo se repite en cada hoja.
- **Categoría completa o nada:** el título, el subtítulo y todos los productos de una categoría van juntos. Si no cabe en lo que queda de la hoja, pasa entera a la siguiente. Una categoría no se parte entre hojas (salvo que sea más larga que una hoja entera).
- **Dos columnas por categoría:** la mitad exacta (`Math.ceil(n/2)`) a la izquierda y el resto a la derecha; si la categoría tiene subgrupos (p. ej. «Copas con brownie»), el corte se hace en el cambio de subgrupo más cercano a la mitad para que ningún encabezado se repita en las dos columnas.
- Un producto sin precio sale sin línea punteada. Con un solo producto, se centra a ancho destacado.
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
