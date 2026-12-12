/* =========================================================
   CARTA INICIAL DE DULCE & CAFÉ
   ---------------------------------------------------------
   Esta es la carta "de fábrica". Una vez guardes cambios desde
   admin.html, la carta real vive en Firebase y esto solo sirve
   como respaldo y para "Restaurar carta inicial".
   Los precios se escriben SIN la "k": 12 se muestra como 12k.
   ========================================================= */
(function(){
  let n = 0;
  const base = o => Object.assign({ id:'i'+(++n), name:'', price:'', variants:[], desc:'', note:'', micro:'', pair:'', tag:'', soldOut:false, hidden:false }, o);
  const it = (name, price, desc, o) => base(Object.assign({ name, price:String(price), desc:desc||'' }, o||{}));
  const vs = (variants, desc, o) => base(Object.assign({ variants:variants.map(v=>({n:v[0],p:String(v[1])})), desc:desc||'' }, o||{}));
  const cat = (id, nav, num, title, sub, items) => ({ id, nav, num, title, sub, hidden:false, items });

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
      instagram: "TU_USUARIO_AQUI",                // <- cámbialo en el panel (sin @)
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
      footerPrint: "¿Te gustó la experiencia? Etiquétanos en tus historias y muéstrale esta carta a nuestro equipo."
    },
    theme: {
      paper: "#F9F5EB", ink: "#3B2618", honey: "#C88A4B", amber: "#D97724",
      serif: "Playfair Display", sans: "Plus Jakarta Sans",
      showEmblem: true, wmHeader: 8, wmPage: 6, printScale: 100,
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
      cat('calientes','Calientes','01','Calientes & Tradición','El calor de nuestra casa',[
        it('Migote Tradicional',12,'La joya de la tradición: taza humeante de chocolate o café acompañado de trozos de queso campesino derretido, pan fresco y galletas para sopar.',{tag:'Estrella de la casa', pair:'Ideal para acompañar la tarde.'}),
        it('Capuchino con Brownie',9,'Nuestro espresso de la casa con leche cremosa y espuma aterciopelada, coronado con trozos tibios de brownie artesanal.',{tag:'Imperdible'}),
        it('Capuchino Caramelo',9,'Café espresso suave abrazado por leche vaporizada y un toque dulce de caramelo tostado.'),
        it('Affogato',9,'El contraste perfecto: bola cremosa de helado artesanal bañada al momento con un shot intenso de espresso caliente.'),
        it('Mocaccino',8,'Fusión irresistible de café espresso, cacao puro y leche espumada.'),
        it('Capuchino Clásico',7,'Equilibrio perfecto entre espresso intenso, leche sedosa y capa densa de espuma.',{pair:'Combínalo con maní sabor a avellana y café +4k.'}),
        it('Milo con Masmelos',6,'Bebida caliente y reconfortante coronada con masmelos suaves que se derriten poco a poco.'),
        it('Chocolate Caliente',5,'Tradicional, espumoso y servido bien caliente para acompañar la tarde.'),
        it('Milo Caliente',5,'Clásico cacao malteado servido a la temperatura ideal.'),
        vs([['Espresso Doble',6],['Espresso Sencillo',4],['Americano',4]],'Extracción pura de café seleccionado en su punto exacto.')
      ]),
      cat('postres','Postres','02','Postres & Helados Artesanales','Un dulce final, hecho en casa',[
        it('Copa de Helado con Brownie',12,'Dos bolas generosas de helado artesanal cremoso sobre brownie de chocolate húmedo, salsas y toppings crujientes.',{tag:'Favorito'}),
        it('Copa de Helado',10,'Combinación refrescante de helado artesanal con salsas de la casa.'),
        it('Copa de Helado con Brownie (1 Bola)',8,'El antojo justo: una bola de helado artesanal con trozo de brownie tibio.'),
        it('Helado Artesanal (Porción)',3,'Cremoso y hecho en casa.')
      ]),
      cat('frias','Frías','03','Bebidas Frías & Refrescantes','Para cualquier hora del día',[
        vs([['Malteada Grande',15],['Malteada Clásica',11]],'Ultra cremosa, batida al instante con helado artesanal y corona de crema.'),
        vs([['Granizado Grande',15],['Granizado Clásico',11]],'Refrescante, frappé y lleno de sabor para cualquier hora del día.'),
        it('Sodas Saborizadas',10,'Burbujas refrescantes con toques frutales ideales para compartir.'),
        it('Limonada de Cereza',10,'Cítrica, vibrante y con el dulzor justo de la cereza.'),
        it('Limonada de Coco',9,'Cremosa, tropical y refrescante.'),
        it('Milo Frío',9,'Batido frío y espumoso con todo el sabor del cacao.'),
        it('Limonada Natural',5,'Recién exprimida y bien fría.')
      ]),
      cat('jugos','Jugos & más','04','Jugos Naturales, Micheladas y Otros','Sabores para compartir',[
        it('Jugo Natural de Lulo en Agua',7,'',{micro:'Opción en leche', note:'Pregunta por disponibilidad.'}),
        vs([['Michelada de Águila Light',7.5],['Michelada de Tamarindo',6]],'Escarchadas con sal y limón.',{micro:'Con alcohol'}),
        vs([['Maní Sabor a Avellana y Café',4],['Maní Sabor a Café',4]],'El snack crocante ideal.'),
        vs([['Bretaña',3],['Agua',2.5]])
      ])
    ]
  };
})();
