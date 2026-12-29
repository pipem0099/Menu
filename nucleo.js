/* =========================================================
   NÚCLEO: conexión con Firebase (o MODO DEMO si no está configurado)
   Lo usan index.html (menú del cliente) y admin.html (panel del dueño).
   No necesitas editar este archivo.
   ========================================================= */
window.DC = (function () {
  const cfg  = window.FIREBASE_CONFIG || {};
  const demo = !cfg.apiKey || String(cfg.apiKey).indexOf('PEGA') === 0;
  const KEY  = 'dc_menu_v1';
  const clone = o => JSON.parse(JSON.stringify(o));
  let fb = null;

  async function boot() {
    if (demo || fb) return;
    const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
    const [app, auth, fs] = await Promise.all([
      import(base + 'firebase-app.js'),
      import(base + 'firebase-auth.js'),
      import(base + 'firebase-firestore.js')
    ]);
    const a = app.initializeApp(cfg);
    fb = { auth, fs, au: auth.getAuth(a), db: fs.getFirestore(a) };
  }
  const cached = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const cache  = d  => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} };
  const ref    = () => fb.fs.doc(fb.db, 'site', 'menu');

  return {
    demo, clone, cached,
    /* Completa cualquier dato que falte (por ejemplo de versiones anteriores) con los valores de fábrica */
    normalize(d) {
      d = d || {};
      const base = clone(window.DEFAULT_MENU);
      const uid = () => 'x' + Math.random().toString(36).slice(2, 8);
      const out = Object.assign({}, base, d);
      ['brand', 'contact', 'texts', 'theme', 'combos'].forEach(k => out[k] = Object.assign({}, base[k], d[k]));
      const wp = d.welcome && Array.isArray(d.welcome.phrases) ? d.welcome.phrases.map(x => String(x)).filter(x => x.trim()) : null;
      out.welcome = { on: !(d.welcome && d.welcome.on === false), secs: Math.min(20, Math.max(3, Number(d.welcome && d.welcome.secs) || 8)), phrases: wp && wp.length ? wp : base.welcome.phrases.slice() };
      out.categories = (d.categories || base.categories).map(c => Object.assign(
        { id: uid(), icon: '', nav: '', num: '', title: '', sub: '', hidden: false, items: [] }, c,
        { items: (c.items || []).map(i => Object.assign(
          { id: uid(), name: '', price: '', variants: [], desc: '', note: '', micro: '', pair: '', flavors: [], flvLabel: '', varLabel: '', flvOff: [], alcohol: '', alcoholTxt: '', tag: '', group: '', soldOut: false, hidden: false }, i,
          { variants: i.variants || [] })) }));
      out.combos.items = (out.combos.items || []).map(x => Object.assign({ id: uid(), pill: '', title: '', desc: '', was: '', now: '', save: '', hidden: false }, x));
      return out;
    },
    /* Menú del cliente: pinta al instante (caché o carta inicial) y luego escucha cambios en vivo */
    async watch(cb) {
      cb(cached() || clone(window.DEFAULT_MENU));
      if (demo) return;
      try {
        await boot();
        fb.fs.onSnapshot(ref(), s => { if (s.exists()) { const d = s.data(); cache(d); cb(d); } }, () => {});
      } catch (e) { /* sin internet: se queda con lo que ya se ve */ }
    },
    /* Panel: carga la carta para editar */
    async load() {
      if (demo) return cached() || clone(window.DEFAULT_MENU);
      await boot();
      const s = await fb.fs.getDoc(ref());
      return s.exists() ? s.data() : clone(window.DEFAULT_MENU);
    },
    /* base = marca de tiempo de la carta que se cargó para editar. Si en Firebase hay una más nueva (otro dispositivo u otra persona guardó),
       no se sobrescribe y se devuelve {conflict:true}; sin base se guarda igual. */
    async save(d, base) {
      if (!demo) {
        await boot();
        if (base) {
          const s = await fb.fs.getDoc(ref()), r = s.exists() ? (s.data().updated || 0) : 0;
          if (r && r !== base) return { conflict: true, remote: r };
        }
      }
      d.updated = Date.now();
      if (demo) { cache(d); return { ok: true }; }
      await fb.fs.setDoc(ref(), d);
      cache(d);
      return { ok: true };
    },
    async onUser(cb) {
      if (demo) { cb({ email: 'modo-demo', demo: true }); return; }
      await boot();
      fb.auth.onAuthStateChanged(fb.au, cb);
    },
    async login()  { await boot(); await fb.auth.signInWithPopup(fb.au, new fb.auth.GoogleAuthProvider()); },
    async logout() { if (demo) return; await boot(); await fb.auth.signOut(fb.au); }
  };
})();
