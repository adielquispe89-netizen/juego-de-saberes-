(() => {
  const C = window.CONFIG;
  const G = C.galaxia;

  // ---------- Textos desde config.js ----------
  document.title = `Para ${C.nombre} 💫`;
  const $ = (id) => document.getElementById(id);
  const fraseEl = $("frase");
  const hintEl = $("hint");
  const pieEl = $("pie");
  hintEl.textContent = C.textoInicio;
  $("btnCarta").textContent = C.textoBoton;
  $("contadorTitulo").textContent = C.textoContador;
  const poner = (t) => t.replace(/\{nombre\}/g, C.nombre);

  // ---------- Canvas ----------
  const canvas = $("galaxy");
  const ctx = canvas.getContext("2d");
  let W, H, cx, cy, R, dpr;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = W / 2;
    cy = H * 0.5;
    R = Math.min(W * 0.48, H * 0.34) * (W > H ? 1.5 : 0.95);
  }
  window.addEventListener("resize", resize);
  resize();

  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

  function corazon(x, y, s, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s / 16, s / 16);
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-14, -4, -8, -14, 0, -7);
    ctx.bezierCurveTo(8, -14, 14, -4, 0, 6);
    ctx.fill();
    ctx.restore();
  }

  // ---------- Estrellas de fondo ----------
  const fondo = Array.from({ length: 160 }, () => ({
    x: Math.random(), y: Math.random(),
    r: rnd(0.4, 1.6), f: rnd(0.8, 3), o: rnd(0, 6.28)
  }));
  const fugaces = [];

  // ---------- Partículas de la galaxia ----------
  const parts = [];
  for (let i = 0; i < G.particulas; i++) {
    const r = Math.pow(Math.random(), 0.75);
    const brazo = i % G.brazos;
    const ang = brazo * (Math.PI * 2 / G.brazos) + r * G.giro + gauss() * 0.55 * (1.15 - r * 0.6);
    const tipo = Math.random();
    parts.push({
      r, ang,
      dr: gauss() * 0.04,
      vel: G.velocidad * (0.35 + 0.65 / (0.25 + r * 1.6)),
      tam: tipo < 0.5 ? rnd(4, 11) * (1.05 - r * 0.35) : rnd(0.8, 2.6),
      corazon: tipo < 0.5,
      color: G.colores[(Math.random() * G.colores.length) | 0],
      retraso: r * 0.6 + Math.random() * 0.08,
      rot: rnd(-0.5, 0.5),
      tw: rnd(0, 6.28),
      tws: rnd(1, 3)
    });
  }

  // ---------- Estado ----------
  let estado = "espera";      // espera → cae → florece
  let tCae = 0, tFlor = 0;
  let rot = 0, ultimo = performance.now();
  const rafagas = [];         // corazones al tocar

  const cosV = Math.cos(G.anguloVista), sinV = Math.sin(G.anguloVista);
  function proyectar(a, rad) {
    const x = Math.cos(a) * rad;
    const y = Math.sin(a) * rad * G.inclinacion;
    return [cx + x * cosV - y * sinV, cy + x * sinV + y * cosV];
  }

  function nucleo(t, escala) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.55 * escala);
    g.addColorStop(0, "rgba(255,230,245,.95)");
    g.addColorStop(0.12, "rgba(255,120,175,.55)");
    g.addColorStop(0.45, "rgba(150,90,255,.18)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.55 * escala, 0, 7);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }

  function frame(now) {
    const dt = Math.min((now - ultimo) / 1000, 0.05);
    ultimo = now;
    const t = now / 1000;
    ctx.clearRect(0, 0, W, H);

    // estrellas de fondo
    for (const s of fondo) {
      ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t / s.f + s.o));
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, 7);
      ctx.fill();
    }
    if (Math.random() < 0.006) {
      fugaces.push({ x: rnd(0.2, 1) * W, y: rnd(0, 0.4) * H, vx: -rnd(380, 560), vy: rnd(160, 260), vida: 1 });
    }
    for (let i = fugaces.length - 1; i >= 0; i--) {
      const f = fugaces[i];
      f.x += f.vx * dt; f.y += f.vy * dt; f.vida -= dt * 1.4;
      if (f.vida <= 0) { fugaces.splice(i, 1); continue; }
      ctx.globalAlpha = f.vida;
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(f.x, f.y);
      ctx.lineTo(f.x - f.vx * 0.08, f.y - f.vy * 0.08);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    if (estado === "espera") {
      const p = 1 + 0.12 * Math.sin(t * 4);
      ctx.fillStyle = "#ff4d8d";
      ctx.shadowColor = "#ff4d8d"; ctx.shadowBlur = 24;
      corazon(cx, cy, 30 * p);
      ctx.shadowBlur = 0;
    }

    if (estado === "cae") {
      const k = clamp((now - tCae) / 1100);
      const y = cy - 90 * (1 - easeOut(k) * 0) + 90 * k * k; // baja al centro
      ctx.fillStyle = "#ff4d8d";
      ctx.shadowColor = "#ff4d8d"; ctx.shadowBlur = 24;
      corazon(cx, y, 30 + 10 * k);
      ctx.shadowBlur = 0;
      if (k >= 1) { estado = "florece"; tFlor = now; }
    }

    if (estado === "florece") {
      const crece = clamp((now - tFlor) / 7000);
      rot += dt;
      nucleo(t, easeOut(clamp(crece * 2)));

      for (const p of parts) {
        const loc = easeOut(clamp((crece * 1.6 - p.retraso) / 0.6));
        if (loc <= 0) continue;
        const rad = (p.r + p.dr) * R * loc;
        const a = p.ang + rot * (p.vel / G.velocidad) * G.velocidad * 1.0;
        const [x, y] = proyectar(a, rad);
        const tw = 0.7 + 0.3 * Math.sin(t * p.tws + p.tw);
        ctx.globalAlpha = loc * tw;
        ctx.fillStyle = p.color;
        if (p.corazon) {
          corazon(x, y, p.tam * loc, p.rot + a * 0.15);
        } else {
          ctx.globalCompositeOperation = "lighter";
          ctx.beginPath();
          ctx.arc(x, y, p.tam, 0, 7);
          ctx.fill();
          ctx.globalCompositeOperation = "source-over";
        }
      }
      ctx.globalAlpha = 1;

      // corazón central latiendo
      const lat = 1 + 0.1 * Math.sin(t * 3);
      ctx.fillStyle = "#fff";
      ctx.shadowColor = "#ff4d8d"; ctx.shadowBlur = 30;
      ctx.globalAlpha = easeOut(clamp(crece * 3));
      corazon(cx, cy, 26 * lat * easeOut(clamp(crece * 3)));
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }

    // corazones al tocar
    for (let i = rafagas.length - 1; i >= 0; i--) {
      const b = rafagas[i];
      b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 40 * dt; b.vida -= dt * 0.8;
      if (b.vida <= 0) { rafagas.splice(i, 1); continue; }
      ctx.globalAlpha = b.vida;
      ctx.fillStyle = b.color;
      corazon(b.x, b.y, b.s, b.vx * 0.003);
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- Secuencia de frases ----------
  function mostrarFrases() {
    const ms = C.segundosPorFrase * 1000;
    C.frases.forEach((f, i) => {
      const ultima = i === C.frases.length - 1;
      setTimeout(() => {
        fraseEl.classList.remove("visible");
        setTimeout(() => {
          fraseEl.textContent = poner(f);
          fraseEl.classList.add("visible");
          if (ultima) setTimeout(() => { pieEl.classList.remove("oculto"); window.iniciarGatitos && window.iniciarGatitos(); }, 1200);
        }, i === 0 ? 0 : 700);
      }, i * ms);
    });
  }

  function tocar(e) {
    if (e.target.closest("#modal") || e.target.closest("#pie")) return;
    if (estado === "espera") {
      estado = "cae";
      tCae = performance.now();
      hintEl.classList.add("fuera");
      mostrarFrases();
      return;
    }
    // corazoncitos al tocar después
    const px = e.clientX ?? (e.touches && e.touches[0].clientX) ?? cx;
    const py = e.clientY ?? (e.touches && e.touches[0].clientY) ?? cy;
    for (let i = 0; i < 8; i++) {
      rafagas.push({
        x: px, y: py, vx: rnd(-90, 90), vy: rnd(-160, -40),
        s: rnd(10, 22), vida: 1,
        color: G.colores[(Math.random() * G.colores.length) | 0]
      });
    }
  }
  window.addEventListener("pointerdown", tocar);

  // ---------- Contador ----------
  function actualizarContador() {
    let seg = Math.max(0, Math.floor((Date.now() - C.fechaInicio.getTime()) / 1000));
    const d = Math.floor(seg / 86400); seg -= d * 86400;
    const h = Math.floor(seg / 3600); seg -= h * 3600;
    const m = Math.floor(seg / 60); seg -= m * 60;
    $("contador").textContent = `${d} días ${h}h ${m}m ${seg}s`;
  }
  actualizarContador();
  setInterval(actualizarContador, 1000);

  // ---------- Carta ----------
  const carrusel = $("carrusel");
  C.tarjetas.forEach(([grande, chico]) => {
    const it = document.createElement("div");
    it.className = "item";
    it.innerHTML = `<span class="grande">${grande}</span><span class="chico">${chico}</span>`;
    carrusel.appendChild(it);
  });
  // stickers de gatitos con mensaje dentro del carrusel
  (C.gatitos || []).forEach((g) => {
    const it = document.createElement("div");
    it.className = "item gatito-card";
    it.innerHTML = `<span class="grande">${g.emoji}</span><span class="msg">${poner(g.mensaje)}</span>`;
    carrusel.appendChild(it);
  });

  // gatito flotante en pantalla principal
  const gatEl = $("gatito");
  let gi = 0, gatTimer = null;
  function iniciarGatitos() {
    if (gatTimer || !(C.gatitos || []).length) return;
    const mostrar = () => {
      const g = C.gatitos[gi++ % C.gatitos.length];
      $("gatitoEmoji").textContent = g.emoji;
      $("gatitoMsg").textContent = poner(g.mensaje);
      gatEl.classList.add("visible");
      setTimeout(() => gatEl.classList.remove("visible"), C.segundosPorGatito * 1000 - 600);
    };
    mostrar();
    gatTimer = setInterval(mostrar, C.segundosPorGatito * 1000);
  }
  window.iniciarGatitos = iniciarGatitos;

  $("saludo").textContent = poner(C.carta.saludo);
  $("parrafos").innerHTML = C.carta.parrafos.map((p) => `<p>${poner(p)}</p>`).join("");
  $("despedida").textContent = poner(C.carta.despedida);
  $("firma").textContent = poner(C.carta.firma);

  const thumb = $("barraThumb");
  function barra() {
    const total = carrusel.scrollWidth;
    const vis = carrusel.clientWidth;
    const w = Math.min(100, (vis / total) * 100);
    thumb.style.width = w + "%";
    const max = total - vis;
    thumb.style.left = max > 0 ? (carrusel.scrollLeft / max) * (100 - w) + "%" : "0";
  }
  carrusel.addEventListener("scroll", barra);

  const modal = $("modal");
  let auto;
  $("btnCarta").addEventListener("click", () => {
    modal.classList.remove("oculto");
    barra();
    auto = setInterval(() => {
      const max = carrusel.scrollWidth - carrusel.clientWidth;
      const paso = carrusel.clientWidth / 2;
      carrusel.scrollTo({ left: carrusel.scrollLeft + paso >= max - 2 ? 0 : carrusel.scrollLeft + paso, behavior: "smooth" });
    }, 2600);
  });
  function cerrar() { modal.classList.add("oculto"); clearInterval(auto); }
  $("cerrar").addEventListener("click", cerrar);
  modal.addEventListener("click", (e) => { if (e.target === modal) cerrar(); });
})();
