/* =========================================================
   CARTA INICIAL DE DULCE & CAFÉ
   ---------------------------------------------------------
   Esta es la carta "de fábrica". Una vez guardes cambios desde
   admin.html, la carta real vive en Firebase y esto solo sirve
   como respaldo y para "Restaurar carta inicial".
   Los precios se escriben como número: 12 se muestra como 12 (activa «Mostrar la k» en Apariencia para verlo como 12k).
   ========================================================= */
(function(){
  let n = 0;
  const base = o => Object.assign({ id:'i'+(++n), name:'', price:'', variants:[], desc:'', note:'', micro:'', pair:'', tag:'', group:'', soldOut:false, hidden:false }, o);
  const it = (name, price, desc, o) => base(Object.assign({ name, price:String(price), desc:desc||'' }, o||{}));
  const vs = (variants, desc, o) => base(Object.assign({ variants:variants.map(v=>({n:v[0],p:String(v[1])})), desc:desc||'' }, o||{}));
  /* Tamaños en una sola línea (1 Bola · 5k | 2 Bolas · 8k | 3 Bolas · 10k) */
  const sz = (name, sizes, desc, o) => base(Object.assign({ name, variants:sizes.map(v=>({n:v[0],p:String(v[1])})), sizes:true, desc:desc||'' }, o||{}));
  /* sheet: hoja de la carta impresa (1 = frente, 2 = respaldo) */
  const cat = (id, nav, num, title, sub, items, sheet) => ({ id, nav, num, title, sub, sheet:sheet||'', hidden:false, items });

  window.DEFAULT_MENU = {
    brand: {
      name: "Dulce & Café",
      sub: "Café · Postres · Tradición",            // fijo: se usa en la carta impresa y si apagas el saludo automático
      greeting: true,                               // saludo según la hora del dispositivo
      greetMorning:   "Buenos días · Café recién hecho",
      greetAfternoon: "Buenas tardes · Tu pausa dulce",
      greetNight:     "Buenas noches · Un final dulce",
      tagline: "Tu rincón cálido frente al parque. **Pide tu favorito** y disfruta de la mejor vista."
    },
    contact: {
      instagram: "",                                // <- escríbelo en el panel (sin @)
      address: "Parque principal · Neira",
      hours: "",
      wifiNet: "",
      wifiPass: ""
    },
    texts: {
      showUpsell: true,
      upsellTitle: "¿Antojo extra?",
      upsellText: "Añade una bola de helado artesanal por solo **3k** o acompaña tu café con nuestro maní crocante sabor a café por **4k**.",
      footerScreen: "¿Te gustó la experiencia? Etiquétanos en tus historias y muéstrale esta pantalla a nuestro equipo.",
      printNext: "Continúa al respaldo para bebidas frías, micheladas y antojos →",   // línea al pie de la hoja 1 (déjala vacía para quitarla)
      footerPrint: "¿Te gustó la experiencia? Etiquétanos en tus historias y muéstrale esta carta a nuestro equipo."
    },
    welcome: { on: true, secs: 8, phrases: ["No tienes que tener todo resuelto hoy; basta con dar el siguiente paso con firmeza.", "Los días difíciles no vienen a detenerte, vienen a demostrarte de qué estás hecho.", "Respira hondo: lo que hoy pesa, mañana será parte de tu fuerza.", "Avanzar despacio sigue siendo avanzar. No te compares con el reloj de nadie.", "A veces el mayor acto de valentía es simplemente seguir intentándolo un día más.", "No te rindas justo antes de que las cosas empiecen a tomar sentido.", "Tu paz mental vale más que cualquier prisa; date permiso de ir a tu propio ritmo.", "Incluso las etapas más nubladas terminan despejando el camino.", "Lo que hoy parece un obstáculo, con el tiempo se convierte en perspectiva.", "Sé paciente contigo mismo: estás aprendiendo a vivir días que nunca antes habías vivido.", "Un mal día no define tu historia; es solo una página que ya estás pasando.", "La constancia silenciosa siempre llega más lejos que el impulso de un solo día.", "Permítete soltar lo que no puedes controlar y enfócate en lo que sí depende de ti.", "Cada esfuerzo que haces hoy, aunque nadie lo vea, está construyendo tu mañana.", "No subestimes el poder de empezar de nuevo con la mente más clara.", "Está bien descansar cuando el cuerpo y la mente lo piden; descansar no es rendirse.", "Las mejores versiones de nosotros mismos nacen precisamente en los momentos que nos retan.", "Confía en tu proceso: estás creciendo incluso cuando sientes que todo va lento.", "Hoy es una buena oportunidad para hablarte con más amabilidad y menos exigencia.", "Lo que haces con disciplina y buena intención tarde o temprano encuentra su recompensa.", "No dejes que el ruido de afuera apague la claridad de lo que sabes que quieres lograr.", "Agradece lo que ya superaste; hace un tiempo rogabas por estar donde estás hoy.", "La verdadera fortaleza no está en no caer, sino en volver a levantarse con más sabiduría.", "Haz las paces con el presente; es el único lugar desde donde puedes construir algo nuevo.", "Sigue adelante con calma y convicción: lo mejor de tu camino aún está por escribirse."] },
    theme: {
      paper: "#F9F5EB", ink: "#3B2618", honey: "#C88A4B", amber: "#D97724",
      serif: "Playfair Display", sans: "Plus Jakarta Sans",
      showEmblem: true, wmHeader: 8, wmPage: 6, printScale: 100, showK: true, printK: true, look: 'clasico', comboStyle: 'carta', showBefore: false, anim: 'suave',
      image: ""            // vacío = usa cuadro.jpg; si subes otra foto en el panel se guarda aquí
    },
    /* EJEMPLOS: edita o borra estos combos desde el panel (pestaña "Combos") */
    combos: {
      enabled: true,
      navLabel: "Combos",
      title: "Experiencias & Combos del Día",
      sub: "Selecciones especiales para hoy",
      items: [
        { id:'c1', pill:'✦ Experiencia de hoy', title:'Ritual de la Tarde',
          desc:'Capuchino clásico, una bola de helado artesanal y maní crocante sabor a café.', was:'14', now:'12', hidden:false },
        { id:'c2', pill:'✦ Edición limitada', title:'Dulce Encuentro para dos',
          desc:'Copa de helado con brownie y dos capuchinos clásicos para compartir.', was:'26', now:'23', hidden:false }
      ]
    },
    categories: [
      /* HOJA 1 · Cafetería & Dulce. Los productos de mayor ganancia van en las 2 primeras posiciones de cada columna. */
      cat('calientes','Calientes','','Calientes & Tradición','El calor de nuestra casa',[
        it('Affogato',9,'El contraste perfecto: bola de helado bañada al momento con un shot intenso de espresso caliente.',{tag:'Estrella de la casa'}),
        it('Capuchino con Brownie',9,'Nuestro espresso de la casa con leche cremosa, acompañado de un brownie sabor a maní, arequipe o chocolate.'),
        it('Mocaccino',8,'Fusión irresistible de café espresso, cacao puro y leche texturizada.'),
        it('Capuchino Clásico',7,'Equilibrio perfecto entre espresso intenso, y capa de leche texturizada.',{pair:'Combínalo con maní sabor a avellana y café · 4'}),
        it('Espresso Doble',6),
        it('Espresso Sencillo',4),
        it('Americano',4,'Extracción pura de café seleccionado en su punto exacto.'),
        it('Capuchino Caramelo',9,'Café espresso suave abrazado por leche vaporizada y un toque dulce de caramelo.'),
        it('Migote Tradicional',14,'La joya de la tradición: taza humeante de chocolate o café acompañado de trozos de queso campesino derretido, pan fresco y galletas para sopar.',{pair:'Ideal para acompañar la tarde.'}),
        it('Milo con Masmelos',6,'Bebida caliente y reconfortante coronada con masmelos suaves que se derriten poco a poco.'),
        it('Chocolate Caliente',4,'Tradicional, espumoso y servido tibio para acompañar el día.'),
        it('Milo Caliente',5,'Clásico servido a la temperatura ideal.'),
        it('Aromática',2.5)
      ],1),
      cat('postres','Postres','','Postres & Copas de Helado','Un dulce final, hecho en casa',[
        sz('Copa de Helado con Brownie',[['1 Bola',8],['2 Bolas',10],['3 Bolas',13]],'Nuestra receta artesanal acompañada de trozos de brownie húmedo, chantilly, salsas y toppings.',{tag:'Imperdible'}),
        sz('Copa de Helado Artesanal',[['1 Bola',5],['2 Bolas',8],['3 Bolas',10]],'Helado cremoso hecho en casa servido con crema chantilly, salsas de la casa y toppings.'),
        it('Helado Artesanal',3,'Cremoso y hecho en casa.'),
        it('Fresas con Crema',15),
        it('Tortas',7.5)
      ],1),
      /* HOJA 2 · Refrescantes, Tardeo & Antojos */
      cat('frias','Frías','','Bebidas Frías & Refrescantes','Para cualquier hora del día',[
        it('Limonada de Coco',9,'Tropical y refrescante.',{tag:'Favorita'}),
        it('Malteada Clásica',12,'Ultra cremosa, batida al instante con helado y corona de crema.'),
        it('Sodas Saborizadas',10,'Burbujas refrescantes, siropes con toques frutales ideales para compartir.'),
        it('Limonada de Cereza',10,'Cítrica, vibrante y con el dulzor justo de la cereza.'),
        it('Granizado Clásico',11,'Refrescante, y lleno de sabor para cualquier hora del día.'),
        it('Limonada Natural',6,'Recién exprimida y bien fría.'),
        it('Milo Frío',9,'Batido frío y espumoso con todo el sabor clásico a milo.')
      ],2),
      cat('jugos','Jugos','','Jugos Naturales','Sabores para compartir',[
        vs([['En agua',7],['En leche',8.5]],'',{name:'Jugo Natural', varLabel:'Elige la base', flavors:['Lulo','Maracuyá','Mango','Mora','Maracumango'], flvLabel:'Elige la fruta', note:'Pregunta por disponibilidad'})
      ],2),
      cat('micheladas','Micheladas','','Micheladas','Escarchadas con sal y limón',[
        it('Michelada de Club',8,'',{alcohol:'con',alcoholTxt:'Con cerveza'}),
        it('Michelada de Poker',7,'',{alcohol:'con',alcoholTxt:'Con cerveza'}),
        it('Michelada de Águila Light',7.5,'Escarchadas con sal y limón.',{alcohol:'con',alcoholTxt:'Con cerveza'}),
        it('Michelada de Bretaña',5,'',{alcohol:'sin',alcoholTxt:'Sin alcohol'}),
        it('Michelada de Tamarindo',6,'',{alcohol:'sin',alcoholTxt:'Sin alcohol'})
      ],2),
      cat('nevera','Nevera','','Nevera','',[
        it('Coca-Cola 400 ml',4),
        it('Hit 500 ml',4),
        it('Postobón 400 ml',4),
        it('Tamarindo 350 ml',4),
        it('Agua 600 ml',2.5)
      ],2),
      cat('snacks','Snacks','','Snacks','Para acompañarte',[
        vs([['Maní Sabor a Avellana y Café',4],['Maní Sabor a Café',4]],'Los snacks crocantes ideales.')
      ],2)
    ]
  };
})();
