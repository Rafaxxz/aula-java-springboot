/* Aula Java y Spring Boot: logica de la aplicacion.
   Todo se guarda en el navegador (localStorage). Para compartir el avance
   se exporta un archivo JSON y el otro lo importa. */
(function () {
  "use strict";

  const DATA = window.AULA_DATA;
  const CFG = window.AULA_CONFIG || {};
  const DIAS = DATA.dias;
  const CONT = window.AULA_CONTENIDO || {};
  DIAS.forEach((d, i) => { const c = CONT[i + 1] || {}; d.lectura = c.lectura || []; d.practica = c.practica || []; });
  const KEY = "aula-java-springboot-v2";
  const META_HORAS = 3;
  const P = ["B", "A"]; // orden de presentacion: Day, Rafael

  /* ---------- Estado ---------- */
  function estadoInicial() {
    return {
      version: 2,
      config: { nombreA: "Rafael", nombreB: "Day", inicio: CFG.inicio || "2026-12-21", ts: 0 },
      me: CFG.me || null,
      extras: {},
      A: { temas: {}, notas: {}, bitacora: {}, crono: {}, practicas: {} },
      B: { temas: {}, notas: {}, bitacora: {}, crono: {}, practicas: {} },
      run: null,
    };
  }
  function cargar() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return estadoInicial();
      const s = JSON.parse(raw), d = estadoInicial();
      for (const p of ["A", "B"]) d[p] = Object.assign(d[p], s[p] || {});
      d.config = Object.assign(d.config, s.config || {});
      d.extras = s.extras || {};
      d.me = s.me || d.me;
      d.run = s.run || null;
      d.meTs = s.meTs || 0;
      return d;
    } catch (e) { return estadoInicial(); }
  }
  let S = cargar();
  const ahora = () => Date.now();

  /* ---------- Guardado: navegador + SQLite (si el servidor Java esta corriendo) ---------- */
  const TIPOS_P = ["temas", "notas", "bitacora", "crono", "practicas"];
  let modo = "local";          // "sqlite" cuando /api/estado responde
  let estadoGuardado = "local"; // local | guardando | ok | error
  let timerSync = null;
  function filas() {
    const out = [];
    const fila = (persona, tipo, clave, v) => out.push([persona, tipo, clave, Number(v && v.ts) || 0, JSON.stringify(v)].join("\t"));
    for (const p of ["A", "B"]) for (const t of TIPOS_P) for (const [k, v] of Object.entries(S[p][t] || {})) fila(p, t, k, v);
    for (const [k, v] of Object.entries(S.extras)) fila("*", "extras", k, v);
    fila("*", "config", "config", S.config);
    if (S.me) fila("pc", "me", "me", { v: S.me, ts: S.meTs || 0 });
    return out.join("\n");
  }
  function aplicarFilas(texto) {
    let cambios = 0;
    for (const linea of texto.split("\n")) {
      const c = linea.split("\t");
      if (c.length < 5) continue;
      const [persona, tipo, clave, ts] = c, datos = c.slice(4).join("\t");
      let v; try { v = JSON.parse(datos); } catch (e) { continue; }
      const n = Number(ts) || 0;
      if (tipo === "me") { if (n > (S.meTs || 0) || !S.me) { S.me = v.v; S.meTs = n; cambios++; } continue; }
      if (tipo === "config") { if (n > (Number(S.config.ts) || 0)) { S.config = Object.assign({}, S.config, v); cambios++; } continue; }
      const dest = persona === "*" ? S.extras : (S[persona] && S[persona][tipo]);
      if (!dest) continue;
      if (!dest[clave] || n > (Number(dest[clave].ts) || 0)) { dest[clave] = v; cambios++; }
    }
    return cambios;
  }
  function pintarGuardado() {
    const el = document.getElementById("estadoGuardado");
    if (!el) return;
    const txt = { local: "Guardado en este navegador", guardando: "Guardando...", ok: "Guardado en SQLite", error: "Servidor apagado: guardado en el navegador" }[estadoGuardado];
    el.textContent = txt;
    el.className = "save-state " + estadoGuardado;
    el.title = modo === "sqlite" ? "Se guarda en datos/aula.db" : "Abre el aula con iniciar-aula.bat para guardar en SQLite";
  }
  function sincronizar() {
    clearTimeout(timerSync); timerSync = null;
    if (modo !== "sqlite") return;
    estadoGuardado = "guardando"; pintarGuardado();
    fetch("api/guardar", { method: "POST", body: filas(), headers: { "Content-Type": "text/plain;charset=utf-8" } })
      .then(r => { estadoGuardado = r.ok ? "ok" : "error"; pintarGuardado(); })
      .catch(() => { estadoGuardado = "error"; pintarGuardado(); });
  }
  function guardar() {
    localStorage.setItem(KEY, JSON.stringify(S));
    if (modo === "sqlite") { clearTimeout(timerSync); timerSync = setTimeout(sincronizar, 250); }
  }
  // Al cerrar la pestana o cambiar de ventana se envia todo de inmediato.
  function enviarYa() {
    if (modo !== "sqlite") return;
    clearTimeout(timerSync); timerSync = null;
    try { navigator.sendBeacon("api/guardar", new Blob([filas()], { type: "text/plain;charset=utf-8" })); } catch (e) { }
  }
  window.addEventListener("pagehide", enviarYa);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") enviarYa(); });

  /* ---------- Utilidades ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nombre = p => esc(p === "A" ? S.config.nombreA : S.config.nombreB);
  const DSEM = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  function fecha(dia) { const d = new Date(S.config.inicio + "T00:00:00"); d.setDate(d.getDate() + dia - 1); return d; }
  const fCorta = d => d.getDate() + " " + MES[d.getMonth()];
  const fLarga = d => DSEM[d.getDay()] + " " + d.getDate() + " " + MES[d.getMonth()];
  function diaHoy() {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return Math.floor((t - new Date(S.config.inicio + "T00:00:00")) / 86400000) + 1;
  }
  const diaActivo = () => Math.min(Math.max(diaHoy(), 1), DIAS.length);
  const idTema = (dia, i) => "d" + dia + "-t" + i;
  const hecho = (p, id) => !!(S[p].temas[id] && S[p].temas[id].v);
  const temasDia = dia => DIAS[dia - 1].temas.map((_, i) => idTema(dia, i));
  const TODOS = DIAS.flatMap((_, i) => temasDia(i + 1));
  const pctDia = (p, dia) => { const ids = temasDia(dia); return ids.filter(id => hecho(p, id)).length / ids.length; };
  const hechosTotal = p => TODOS.filter(id => hecho(p, id)).length;
  const pct = x => Math.round(x * 100) + "%";
  function esperado() {
    const h = Math.min(diaHoy(), DIAS.length + 1);
    let n = 0; for (let d = 1; d < h; d++) n += DIAS[d - 1].temas.length;
    return Math.max(n, 0) / TODOS.length;
  }
  function evaluaciones() {
    const ex = Object.values(S.extras).filter(e => !e.borrado);
    return DATA.evaluaciones.concat(ex).sort((a, b) => a.dia - b.dia);
  }
  function nota(p, id) { const g = S[p].notas[id]; return g && g.nota !== "" && g.nota != null ? Number(g.nota) : null; }
  function promedio(p) {
    const ns = evaluaciones().map(e => nota(p, e.id)).filter(n => n != null && !isNaN(n));
    return ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : null;
  }
  const notaPractica = (p, dia) => { const x = S[p].practicas[dia]; return x && x.nota != null ? x.nota : null; };
  const diasPractica = semana => DIAS.map((d, i) => i + 1).filter(n => DIAS[n - 1].semana === semana && DIAS[n - 1].practica.length);
  function notaSemanal(p, semana) {
    const ns = diasPractica(semana).map(n => notaPractica(p, n)).filter(n => n != null);
    return { prom: ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : null, hechas: ns.length, total: diasPractica(semana).length };
  }
  const inline = txt => esc(txt).replace(/`([^`]+)`/g, "<code class=\"ic\">$1</code>");
  const horas = p => Object.values(S[p].bitacora).reduce((a, l) => a + (Number(l.horas) || 0), 0);
  const metaHoras = () => Math.max(Math.min(diaHoy() - 1, DIAS.length), 0) * META_HORAS;
  const clsNota = n => n == null ? "" : n >= 13 ? "n-ok" : n >= 11 ? "n-warn" : "n-bad";
  const puedeEditar = p => S.me === p;
  const fmtH = h => { const m = Math.round(h * 60); return Math.floor(m / 60) + " h" + (m % 60 ? " " + (m % 60) + " min" : ""); };
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2200); }

  const ICON = {
    conejo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10V5.5C9 4.1 9.9 3 11 3s1.5 1.2 1.5 2.5V10"/><path d="M15 10V5.5C15 4.1 14.1 3 13 3"/><circle cx="12" cy="14.5" r="5.5"/><circle cx="10" cy="14" r=".6" fill="currentColor"/><circle cx="14" cy="14" r=".6" fill="currentColor"/><path d="M11.3 16c.4.4 1 .4 1.4 0"/></svg>',
    terminal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9l3 3-3 3M12 15h5"/></svg>',
    chev: '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    izq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    der: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    abrir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
  };

  /* ---------- Enlaces de recursos ---------- */
  function urlVideoEmbed(v) {
    if (v.tipo === "video") return "https://www.youtube-nocookie.com/embed/" + v.id + "?rel=0";
    if (v.tipo === "playlist") return "https://www.youtube-nocookie.com/embed/videoseries?list=" + v.list + "&rel=0";
    return null;
  }
  function urlVideoAbrir(v) {
    if (v.tipo === "video") return "https://www.youtube.com/watch?v=" + v.id;
    if (v.tipo === "playlist") return "https://www.youtube.com/playlist?list=" + v.list;
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(v.q);
  }
  const previsualizable = m => ["pdf", "pptx", "docx", "txt"].includes(m.ext);
  const urlDocEmbed = m => "https://drive.google.com/file/d/" + m.id + "/preview";
  const urlDocAbrir = m => m.ext === "carpeta" ? "https://drive.google.com/drive/folders/" + m.id : "https://drive.google.com/file/d/" + m.id + "/view";

  /* ---------- Cabecera ---------- */
  function pintarCabecera(ruta) {
    const tema = S.me === "B" ? "day" : "rafael";
    document.documentElement.setAttribute("data-theme", tema);
    $("#logo").innerHTML = tema === "day" ? ICON.conejo : ICON.terminal;
    $$("#nav a").forEach(a => a.classList.toggle("on", a.dataset.route === ruta));
    $$("#whoSwitch button").forEach(b => b.classList.toggle("on", b.dataset.who === S.me));
    $("#whoSwitch").querySelector('[data-who="A"]').textContent = S.config.nombreA;
    $("#whoSwitch").querySelector('[data-who="B"]').textContent = S.config.nombreB;
  }

  /* ---------- Vista: elegir persona ---------- */
  function vistaElegir() {
    return `<div class="card" style="max-width:640px;margin:40px auto">
      <h2>¿Quién usa esta PC?</h2>
      <p class="muted">Solo se pregunta una vez. Cada uno marca su propio avance y ve el del otro cuando importa su archivo.</p>
      <div class="choice" style="margin-top:16px">
        <button class="B" data-elegir="B"><span class="dot B"></span> <b>${nombre("B")}</b><div class="muted small">Tema pastel</div></button>
        <button class="A" data-elegir="A"><span class="dot A"></span> <b>${nombre("A")}</b><div class="muted small">Tema azul acero</div></button>
      </div></div>`;
  }

  /* ---------- Vista: panel ---------- */
  function tarjetaPersona(p) {
    const tp = hechosTotal(p) / TODOS.length, ex = esperado(), a = promedio(p), h = horas(p), dif = tp - ex;
    let est = ["Al día", "ok"];
    if (dif < -0.10) est = ["Atrasado", "bad"]; else if (dif < -0.02) est = ["Un poco atrasado", "warn"]; else if (dif > 0.05) est = ["Adelantado", "ok"];
    const sig = DIAS.findIndex((_, i) => pctDia(p, i + 1) < 1) + 1;
    return `<div class="card person-card ${p}">
      <div class="row between"><h3><span class="dot ${p}"></span> ${nombre(p)}${p === "B" ? ' <span class="muted small">(Dayanara)</span>' : ""}</h3><span class="pill ${est[1]}">${est[0]}</span></div>
      <div class="grid g3" style="margin-top:16px">
        <div><div class="label muted">Avance total</div><div class="stat">${pct(tp)}</div></div>
        <div><div class="label muted">Promedio</div><div class="stat ${clsNota(a)}">${a == null ? "–" : a.toFixed(1)}</div></div>
        <div><div class="label muted">Horas</div><div class="stat">${(Math.round(h * 10) / 10)}<span class="muted" style="font-size:16px"> / ${metaHoras()} h</span></div></div>
      </div>
      <div class="row" style="margin-top:14px;gap:8px">${[1, 2].map(s => { const w = notaSemanal(p, s); return `<span class="pill">Nota semanal S${s}: <b class="${clsNota(w.prom)}">${w.prom == null ? "–" : w.prom.toFixed(1)}</b> <span class="muted">(${w.hechas}/${w.total} prácticas)</span></span>`; }).join("")}</div>
      <div class="bar ${p}" style="margin-top:14px"><i style="width:${pct(tp)}"></i></div>
      <div class="muted small" style="margin-top:8px">${hechosTotal(p)} de ${TODOS.length} temas completados · Esperado a hoy: ${pct(ex)}${sig ? " · Siguiente: día " + sig : " · Plan completo"}</div>
    </div>`;
  }
  function anillo(x, p) {
    const r = 54, c = 2 * Math.PI * r, off = c * (1 - x);
    return `<svg class="ring" viewBox="0 0 128 128" aria-hidden="true">
      <circle cx="64" cy="64" r="${r}" class="ring-bg"/>
      <circle cx="64" cy="64" r="${r}" class="ring-fg ${p}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg>`;
  }
  function proximaEval() {
    const h = diaHoy();
    return evaluaciones().find(e => e.dia >= h && P.some(p => nota(p, e.id) == null)) || null;
  }
  function vistaPanel() {
    const h = diaHoy(), me = S.me, tp = hechosTotal(me) / TODOS.length;
    const hoyD = Math.min(Math.max(h, 1), DIAS.length), d = DIAS[hoyD - 1];
    const fechaHoy = new Date();
    const saludo = fechaHoy.getHours() < 12 ? "Buenos días" : fechaHoy.getHours() < 19 ? "Buenas tardes" : "Buenas noches";
    let sub;
    if (h < 1) sub = `El plan empieza el ${fLarga(fecha(1))}. Faltan ${1 - h} día(s): pueden adelantar la lectura del día 1.`;
    else if (h > DIAS.length) sub = "Terminaron los 15 días. Revisen sus notas y los temas débiles de la bitácora.";
    else sub = `Hoy toca el día ${h} de ${DIAS.length}: ${esc(d.titulo)}.`;
    const pendHoy = d.temas.length - temasDia(hoyD).filter(id => hecho(me, id)).length;
    const v = d.videos.find(x => x.tipo === "video");
    const sem = d.semana, ns = notaSemanal(me, sem), prom = promedio(me), hrs = horas(me), pe = proximaEval();
    const practHoy = d.practica.length ? (notaPractica(me, hoyD) == null ? "Pendiente" : notaPractica(me, hoyD) + " / 20") : "No hay";
    const minLect = Math.max(Math.round(d.lectura.reduce((a, x) => a + (x.parrafos.join(" ") + (x.ejemplos || []).map(e => e.codigo).join(" ")).split(/\s+/).length, 0) / 120), d.lectura.length ? 2 : 0);

    const tira = DIAS.map((x, i) => {
      const n = i + 1, pc = pctDia(me, n);
      const cls = [x.eval ? "eval" : "", n === h ? "hoy" : "", pc === 1 ? "full" : pc > 0 ? "half" : "", n < h && pc < 1 ? "late" : ""].join(" ");
      return `<a class="tl-dot ${cls}" href="#/clase/${n}" title="Día ${n}: ${esc(x.titulo)} (${pct(pc)})"><span>${n}</span></a>`;
    }).join("");

    const hero = `<section class="hero">
      <div class="hero-text">
        <div class="label kicker">${fLarga(fechaHoy).toUpperCase()} · SEMANA ${h < 1 ? 1 : sem}</div>
        <h1 class="hero-title">${saludo}, ${nombre(me)}</h1>
        <p class="hero-sub">${sub}</p>
        <div class="row" style="margin-top:18px">
          <a class="btn pri big" href="#/clase/${hoyD}">${h < 1 ? "Ver la clase del día 1" : "Ir a la clase de hoy"}</a>
          <a class="btn big" href="#/plan">Ver el plan</a>
        </div>
      </div>
      <div class="hero-ring">${anillo(tp, me)}<div class="ring-txt"><b>${pct(tp)}</b><span>${hechosTotal(me)} de ${TODOS.length} temas</span></div></div>
    </section>
    <div class="timeline">
      <div class="tl-week"><span class="label muted">SEMANA 1 · JAVA BÁSICO</span><span class="label muted">SEMANA 2 · POO A SPRING SECURITY</span></div>
      <div class="tl-track">${tira}</div>
      <div class="tl-legend small muted"><span><i class="lg full"></i>Completo</span><span><i class="lg half"></i>En curso</span><span><i class="lg eval"></i>Evaluación</span><span><i class="lg late"></i>Atrasado</span></div>
    </div>`;

    const tiles = `<div class="tiles">
      <div class="tile"><div class="label muted">Nota semanal S${h < 1 ? 1 : sem}</div><div class="stat ${clsNota(ns.prom)}">${ns.prom == null ? "–" : ns.prom.toFixed(1)}</div><div class="muted small">${ns.hechas} de ${ns.total} prácticas</div></div>
      <div class="tile"><div class="label muted">Promedio de evaluaciones</div><div class="stat ${clsNota(prom)}">${prom == null ? "–" : prom.toFixed(1)}</div><div class="muted small">Escala de 0 a 20</div></div>
      <div class="tile"><div class="label muted">Horas de estudio</div><div class="stat">${Math.round(hrs * 10) / 10}<span class="unit"> / ${metaHoras()} h</span></div><div class="bar ${me}" style="margin-top:8px;height:6px"><i style="width:${metaHoras() ? Math.min(hrs / metaHoras(), 1) * 100 : 0}%"></i></div></div>
      <div class="tile"><div class="label muted">Próxima evaluación</div>${pe ? `<div class="stat sm">${esc(pe.nombre)}</div><div class="muted small">${fLarga(fecha(pe.dia))}${pe.dia - h > 0 ? " · en " + (pe.dia - h) + " día(s)" : pe.dia === h ? " · hoy" : ""}</div>` : `<div class="stat sm">Ninguna pendiente</div>`}</div>
    </div>`;

    const clase = `<div class="card today-card">
      <div class="today-media">${v ? `<a href="#/clase/${hoyD}" class="thumb"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"><span class="play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span></a>` : `<div class="thumb empty-thumb"><span>${d.eval ? esc(d.eval) : "Clase"}</span></div>`}</div>
      <div class="today-info">
        <div class="row" style="gap:8px"><span class="pill ${h === hoyD ? "today" : ""}">${h === hoyD ? "Hoy · " : ""}Día ${hoyD}</span>${d.eval ? `<span class="pill eval">${esc(d.eval)}</span>` : ""}</div>
        <h2 style="margin-top:10px">${esc(d.titulo)}</h2>
        <p class="muted" style="margin:6px 0 14px">${esc(d.resumen)}</p>
        <div class="today-facts">
          <div><b>${d.temas.length}</b><span>temas · ${pendHoy} pendiente(s)</span></div>
          <div><b>${minLect} min</b><span>de lectura</span></div>
          <div><b>${d.videos.filter(x => x.tipo !== "buscar").length}</b><span>video(s)</span></div>
          <div><b>${practHoy}</b><span>práctica</span></div>
        </div>
        <a class="btn pri" href="#/clase/${hoyD}" style="margin-top:16px">Abrir clase</a>
      </div>
    </div>`;

    const barras = DIAS.map((x, i) => `<div class="col ${x.eval ? "eval" : ""}" title="Día ${i + 1}: ${nombre("B")} ${pct(pctDia("B", i + 1))} · ${nombre("A")} ${pct(pctDia("A", i + 1))}">
      <i class="B" style="height:${pctDia("B", i + 1) * 100}%"></i><i class="A" style="height:${pctDia("A", i + 1) * 100}%"></i></div>`).join("");
    const eje = DIAS.map((x, i) => `<div class="${x.eval ? "eval" : ""}">${i + 1}</div>`).join("");
    const filas = evaluaciones().map(e => `<tr><td>Día ${e.dia} · ${esc(e.nombre)}<div class="muted small">${esc(e.tipo)} · ${fLarga(fecha(e.dia))}</div></td>
      ${P.map(p => { const n = nota(p, e.id); return `<td class="grade ${clsNota(n)}">${n == null ? "–" : n}</td>`; }).join("")}</tr>`).join("");

    return `${hero}${tiles}${clase}
      <h3 class="section-title">Cómo van los dos</h3>
      <div class="grid g2">${P.map(tarjetaPersona).join("")}</div>
      <div class="card">
        <div class="row between"><div><h3>Avance de los 15 días</h3><div class="muted small">Comparativa diaria. Las columnas sombreadas son días de evaluación.</div></div>
        <div class="row small">${P.map(p => `<span class="row" style="gap:6px"><span class="dot ${p}"></span>${nombre(p)}</span>`).join("")}</div></div>
        <div class="chart">${barras}</div><div class="chart-x">${eje}</div>
      </div>
      <div class="card">
        <h3>Resumen de notas</h3><div class="muted small">Escala de 0 a 20. Aprobado desde 13, en riesgo 11 a 12, desaprobado menos de 11.</div>
        <table class="t" style="margin-top:12px"><tr><th>Evaluación</th>${P.map(p => `<th class="ink${p}">${nombre(p)}</th>`).join("")}</tr>${filas}</table>
      </div>`;
  }

  /* ---------- Casillas de temas ---------- */
  function tablaTemas(dia, agrupar) {
    const d = DIAS[dia - 1], ids = temasDia(dia);
    const NB = { v: "Bloque 1 · Video (1 h)", p: "Bloque 2 · Práctica (1 h 30 min)", e: "Bloque 3 · Ejercicios (30 min)" };
    let ultimo = null, html = "";
    d.temas.forEach((t, i) => {
      if (agrupar && t.bloque !== ultimo) { html += `<tr><td colspan="3" class="blk">${NB[t.bloque]}</td></tr>`; ultimo = t.bloque; }
      const vbtn = agrupar && t.vid != null && d.videos[t.vid] ? ` <button class="mini" data-video="${t.vid}" data-dia="${dia}" data-scroll="1">Ver video</button>` : "";
      html += `<tr><td>${esc(t.titulo)}${vbtn}${t.detalle ? `<span class="detail">${esc(t.detalle)}</span>` : ""}</td>
        ${P.map(p => `<td class="ck"><input type="checkbox" class="ckbox ${p}" data-tema="${ids[i]}" data-p="${p}" ${hecho(p, ids[i]) ? "checked" : ""} ${puedeEditar(p) ? "" : "disabled"} title="${puedeEditar(p) ? "Marcar" : "Lo marca " + nombre(p) + " en su PC"}" aria-label="${esc(t.titulo)}, ${nombre(p)}"></td>`).join("")}</tr>`;
    });
    return `<table class="tasks"><tr><th>Tema</th>${P.map(p => `<th class="ck ink${p}">${nombre(p)}</th>`).join("")}</tr>${html}</table>`;
  }

  /* ---------- Vista: plan ---------- */
  let abiertos = null;
  function vistaPlan() {
    const h = diaHoy();
    if (!abiertos) abiertos = new Set([diaActivo()]);
    let html = "", semana = 0;
    DIAS.forEach((d, i) => {
      const dia = i + 1;
      if (d.semana !== semana) {
        semana = d.semana;
        html += `<h3 class="week-title">${semana === 1 ? "Semana 1 · Java básico" : "Semana 2 · POO a Spring Security"}</h3>`;
      }
      const abierto = abiertos.has(dia);
      const evNotas = d.eval ? evaluaciones().filter(e => e.dia === dia).map(e => P.map(p => { const n = nota(p, e.id); return n == null ? "" : nombre(p) + " " + n; }).filter(Boolean).join(" · ")).filter(Boolean).join(" · ") : "";
      html += `<div class="day-card ${d.eval ? "eval" : ""} ${dia === h ? "today" : ""} ${abierto ? "open" : ""}" id="dia-${dia}">
        <div class="day-head" data-toggle="${dia}">
          <div class="row" style="gap:14px;flex-wrap:nowrap">
            <div class="day-num">${dia}</div>
            <div><h4>${esc(d.titulo)}</h4>
              <div class="day-meta small"><span class="muted">${dia === h ? "Hoy · " : ""}${fLarga(fecha(dia))}</span>
              ${d.eval ? `<span class="pill eval">${esc(d.eval)}</span>` : ""}
              ${P.every(p => pctDia(p, dia) === 1) ? '<span class="pill ok">Listo</span>' : ""}
              ${evNotas ? `<span class="muted">${evNotas}</span>` : ""}
              ${d.practica.length ? `<span class="muted">Práctica: ${P.map(p => nombre(p) + " " + (notaPractica(p, dia) == null ? "–" : notaPractica(p, dia))).join(" · ")}</span>` : ""}</div></div>
          </div>
          <div class="row" style="flex-wrap:nowrap;gap:12px">
            <div class="day-progress">${P.map(p => `<div class="row"><span class="dot ${p}"></span><div class="bar ${p}"><i style="width:${pct(pctDia(p, dia))}"></i></div><span class="num" style="width:36px;text-align:right">${pct(pctDia(p, dia))}</span></div>`).join("")}</div>
            ${ICON.chev}
          </div>
        </div>
        <div class="day-body ${abierto ? "" : "hidden"}">
          <p class="muted" style="margin:14px 0 0">${esc(d.resumen)}</p>
          ${tablaTemas(dia, false)}
          <div class="row between" style="margin-top:14px">
            <span class="muted small">${d.videos.filter(v => v.tipo !== "buscar").length} video(s) · ${d.material.length} material(es) de la profesora · Meta: ${META_HORAS} h</span>
            <a class="btn pri" href="#/clase/${dia}">Abrir clase</a>
          </div>
        </div>
      </div>`;
    });
    return `<div class="page-head"><div><h1>Plan de 15 días</h1><p class="muted">Semana 1: Java básico · Semana 2: POO a Spring Security · ${fCorta(fecha(1))} al ${fCorta(fecha(DIAS.length))}</p></div>
      <div class="row"><button class="btn" data-accion="abrirTodos">Abrir todos</button><button class="btn" data-accion="cerrarTodos">Cerrar todos</button></div></div>${html}`;
  }

  /* ---------- Vista: clase del dia ---------- */
  const sel = {}; // dia -> {v: indice video, m: indice material}
  function cronoMs(p, dia) {
    let ms = (S[p].crono[dia] && S[p].crono[dia].ms) || 0;
    if (S.run && S.run.p === p && S.run.dia === dia) ms += ahora() - S.run.inicio;
    return ms;
  }
  const fmtCrono = ms => { const s = Math.floor(ms / 1000); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2, "0")).join(":"); };
  function bloquesCrono(ms) {
    const min = ms / 60000, lim = [60, 90, 30];
    let resto = min;
    return lim.map(l => { const v = Math.max(Math.min(resto, l), 0); resto -= l; return v / l; });
  }
  function vistaClase(dia) {
    if (!(dia >= 1 && dia <= DIAS.length)) dia = diaActivo();
    const d = DIAS[dia - 1], h = diaHoy();
    sel[dia] = sel[dia] || { v: 0, m: d.material.findIndex(previsualizable) };
    const embeds = d.videos.filter(v => v.tipo !== "buscar");
    const vSel = embeds[sel[dia].v] || embeds[0];
    const mSel = d.material[sel[dia].m];
    const me = S.me;
    const ms = me ? cronoMs(me, dia) : 0, corriendo = S.run && S.run.p === me && S.run.dia === dia;
    const blq = bloquesCrono(ms);
    const animo = me === "B" && pctDia("B", dia) === 1 ? `<span class="pill ok">Día ${dia} listo</span>` : me === "B" && pctDia("B", dia) >= 0.5 ? '<span class="pill">Buen ritmo hoy</span>' : "";

    return `<div class="clase-nav">
        <a class="btn" href="#/clase/${Math.max(dia - 1, 1)}" ${dia === 1 ? 'style="visibility:hidden"' : ""}>${ICON.izq} Día ${dia - 1}</a>
        <div class="row"><span class="pill ${dia === h ? "today" : ""}">${dia === h ? "Hoy · " : ""}Día ${dia} de ${DIAS.length}</span><span class="pill">Semana ${d.semana}</span>${d.eval ? `<span class="pill eval">${esc(d.eval)}</span>` : ""}${animo}<span class="pill">Meta: ${META_HORAS} h</span></div>
        <a class="btn" href="#/clase/${Math.min(dia + 1, DIAS.length)}" ${dia === DIAS.length ? 'style="visibility:hidden"' : ""}>Día ${dia + 1} ${ICON.der}</a>
      </div>
      <div class="page-head"><div><h1>${esc(d.titulo)}</h1><p class="muted">${fLarga(fecha(dia))} · ${esc(d.resumen)}</p></div>
        <div class="row">${P.map(p => `<div class="card tight" style="margin:0;min-width:150px"><div class="row" style="gap:6px"><span class="dot ${p}"></span><b class="label">${nombre(p)}</b><span class="num" style="margin-left:auto">${pct(pctDia(p, dia))}</span></div>
          <div class="bar ${p}" style="margin-top:8px;height:6px"><i style="width:${pct(pctDia(p, dia))}"></i></div>
          <div class="muted small" style="margin-top:4px">${temasDia(dia).filter(id => hecho(p, id)).length} de ${d.temas.length} temas</div></div>`).join("")}</div>
      </div>

      <div class="clase-grid">
        <div>
          <div class="card" id="cardVideo">
            <div class="row between"><h3>Video de la clase</h3>${vSel ? `<a class="btn" href="${urlVideoAbrir(vSel)}" target="_blank" rel="noopener">${ICON.abrir} Abrir en YouTube</a>` : ""}</div>
            <div class="frame" style="margin-top:12px">${vSel ? `<iframe src="${urlVideoEmbed(vSel)}" title="${esc(vSel.titulo)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>` : '<div class="empty">Hoy no hay video: es día de evaluación.</div>'}</div>
            <div class="res-list">
              ${embeds.map((v, i) => `<button class="res ${i === sel[dia].v ? "on" : ""}" data-video="${i}" data-dia="${dia}"><span>${esc(v.titulo)}</span><span class="ext">${v.tipo === "playlist" ? "lista" : "video"}</span></button>`).join("")}
              ${d.videos.filter(v => v.tipo === "buscar").map(v => `<a class="res" href="${urlVideoAbrir(v)}" target="_blank" rel="noopener"><span>${esc(v.titulo)}</span><span class="ext">YouTube</span></a>`).join("")}
            </div>
            <p class="muted small" style="margin-bottom:0">Si el video no carga dentro del aula, usa "Abrir en YouTube". Para que se vea aquí, abre el aula con iniciar-aula.bat (no con doble clic al index.html).</p>
          </div>

          ${d.lectura.length ? `<div class="card lectura"><div class="row between"><h3>Lectura del día</h3><span class="pill">${d.lectura.length} secciones · ${Math.max(Math.round(d.lectura.reduce((a, x) => a + (x.parrafos.join(" ") + (x.ejemplos || []).map(e => e.codigo).join(" ")).split(/\s+/).length, 0) / 120), 2)} min de lectura</span></div>
            ${d.lectura.map(x => `<h4>${esc(x.titulo)}</h4>${x.parrafos.map(pa => `<p>${inline(pa)}</p>`).join("")}${(x.ejemplos || []).map(ej => `<div class="ejemplo">
              <div class="code"><div class="code-head"><span>${esc(ej.titulo)}</span><button data-copiar-txt="${esc(ej.codigo)}">Copiar</button></div><pre><code>${esc(ej.codigo)}</code></pre>
              ${ej.salida ? `<div class="salida"><div class="salida-head">Salida en consola</div><pre>${esc(ej.salida)}</pre></div>` : ""}</div></div>`).join("")}${x.nota ? `<p class="nota-lectura">${inline(x.nota)}</p>` : ""}`).join("")}</div>` : ""}

          <div class="card">
            <h3>Ruta de aprendizaje de hoy</h3>
            <div class="muted small">Marca cada tema cuando lo termines. Solo puedes marcar tu columna; la del otro llega cuando importas su avance.</div>
            ${tablaTemas(dia, true)}
          </div>

          ${d.codigo ? `<div class="card"><h3>Código de ejemplo</h3>
            <div class="code"><div class="code-head"><span>${esc(d.codigo.archivo)}</span><button data-copiar="${dia}">Copiar código</button></div><pre><code>${esc(d.codigo.texto)}</code></pre></div></div>` : ""}

          <div class="card">
            <div class="row between"><h3>Ejercicios (30 min)</h3><span class="pill">${d.retos.length} reto(s)</span></div>
            <ol class="retos">${d.retos.map(r => `<li><span>${esc(r)}</span></li>`).join("")}</ol>
          </div>
          ${vistaPractica(dia)}
        </div>

        <div>
          <div class="card">
            <div class="row between"><h3>Material de la profesora</h3>${mSel ? `<a class="btn" href="${urlDocAbrir(mSel)}" target="_blank" rel="noopener">${ICON.abrir} Abrir en Drive</a>` : ""}</div>
            <div class="frame doc" style="margin-top:12px">${mSel && previsualizable(mSel) ? `<iframe src="${urlDocEmbed(mSel)}" title="${esc(mSel.titulo)}" allow="autoplay"></iframe>` : '<div class="empty">Elige un PDF o PPT de la lista para verlo aquí.</div>'}</div>
            <div class="res-list">
              ${d.material.map((m, i) => previsualizable(m)
                ? `<button class="res ${i === sel[dia].m ? "on" : ""}" data-mat="${i}" data-dia="${dia}"><span>${esc(m.titulo)}</span><span class="ext">${esc(m.ext)}</span></button>`
                : `<a class="res" href="${urlDocAbrir(m)}" target="_blank" rel="noopener"><span>${esc(m.titulo)}</span><span class="ext">${m.ext === "carpeta" ? "carpeta" : esc(m.ext) + " · descargar"}</span></a>`).join("")}
            </div>
            <p class="muted small" style="margin-bottom:0">Para ver el material dentro del aula, abre sesión en Google con la cuenta que tiene acceso a la carpeta de la profesora. Los .zip y .rar son proyectos: se descargan y se abren en IntelliJ.</p>
          </div>

          <div class="card">
            <h3>Cronómetro de estudio</h3>
            ${me ? `<div class="muted small">${nombre(me)} · día ${dia}</div>
            <div class="timer" id="crono" data-dia="${dia}">${fmtCrono(ms)}</div>
            <div class="timer-blocks" title="Video 1 h · Práctica 1 h 30 min · Ejercicios 30 min">${blq.map(x => `<div><i style="width:${Math.round(x * 100)}%"></i></div>`).join("")}</div>
            <div class="row small muted" style="justify-content:space-between;margin-top:4px"><span>Video 1 h</span><span>Práctica 1 h 30 min</span><span>Ejercicios 30 min</span></div>
            <div class="row" style="margin-top:14px">
              <button class="btn pri" data-crono="${corriendo ? "pausa" : "inicio"}" data-dia="${dia}">${corriendo ? "Pausar" : "Iniciar"}</button>
              <button class="btn" data-crono="bitacora" data-dia="${dia}">Pasar a la bitácora</button>
              <button class="btn danger" data-crono="reiniciar" data-dia="${dia}">Reiniciar</button>
            </div>` : `<p class="muted">Elige quién usa esta PC para usar el cronómetro.</p>`}
          </div>

          <div class="card">
            <h3>Bitácora del día</h3>
            ${P.map(p => { const l = S[p].bitacora[dia]; return `<div class="log-item"><div class="row" style="gap:6px"><span class="dot ${p}"></span><b class="label">${nombre(p)}</b><span class="muted small">${l && l.horas ? fmtH(l.horas) : "sin registro"}</span></div>${l && l.texto ? `<div class="small">${esc(l.texto)}</div>` : ""}</div>`; }).join("")}
            <a class="btn" href="#/bitacora/${dia}" style="margin-top:10px">Registrar horas en la bitácora</a>
          </div>
        </div>
      </div>`;
  }

  /* ---------- Practica del dia ---------- */
  const reintento = {}; // dia -> {resp: [], enviado: bool} solo en memoria
  const borrador = {};  // dia -> respuestas marcadas antes de enviar
  function vistaPractica(dia) {
    const d = DIAS[dia - 1], qs = d.practica;
    if (!qs.length) return "";
    const me = S.me, oficial = S[me].practicas[dia];
    const modo = reintento[dia] || null;
    const resp = modo ? modo.resp : oficial ? oficial.resp : (borrador[dia] || []);
    const enviado = modo ? modo.enviado : !!oficial;
    const otro = P.find(p => p !== me);
    const nOtro = notaPractica(otro, dia);
    const correctas = enviado ? qs.filter((q, i) => resp[i] === q.ok).length : 0;
    const notaIntento = Math.round(correctas / qs.length * 20 * 10) / 10;
    return `<div class="card practica" id="practica-${dia}">
      <div class="row between"><div><h3>Práctica del día</h3><div class="muted small">${qs.length} preguntas · se califica sola de 0 a 20 · cuenta para la nota semanal. Vale el primer intento.</div></div>
        <div class="row">${P.map(p => { const n = notaPractica(p, dia); return `<span class="pill"><span class="dot ${p}"></span>${nombre(p)}: <b class="${clsNota(n)}">${n == null ? "–" : n}</b></span>`; }).join("")}</div></div>
      ${qs.map((q, i) => `<div class="pq ${enviado ? (resp[i] === q.ok ? "bien" : "mal") : ""}">
        <div class="pq-q"><span class="num">${i + 1}.</span> ${inline(q.q)}</div>
        <div class="pq-ops">${q.ops.map((o, j) => `<label class="pq-op ${enviado && j === q.ok ? "ok" : ""} ${enviado && resp[i] === j && j !== q.ok ? "ko" : ""}">
          <input type="radio" name="pq-${dia}-${i}" value="${j}" data-pq="${dia}" data-i="${i}" ${resp[i] === j ? "checked" : ""} ${enviado ? "disabled" : ""}> <span>${inline(o)}</span></label>`).join("")}</div>
        ${enviado ? `<div class="pq-exp small">${resp[i] === q.ok ? "Correcto." : "Incorrecto."} ${inline(q.exp)}</div>` : ""}
      </div>`).join("")}
      <div class="row between" style="margin-top:16px">
        ${enviado ? `<div><b>${correctas} de ${qs.length} correctas · ${modo ? "este intento: " + notaIntento : "nota: " + (oficial ? oficial.nota : notaIntento)}</b>${modo && oficial ? `<div class="muted small">La nota oficial sigue siendo ${oficial.nota} (primer intento).</div>` : ""}</div>
          <button class="btn" data-practica="reintentar" data-dia="${dia}">Practicar de nuevo</button>`
        : `<span class="muted small">Responde todas las preguntas antes de enviar.</span><button class="btn pri" data-practica="enviar" data-dia="${dia}">Enviar práctica</button>`}
      </div>
      ${nOtro == null ? `<div class="muted small" style="margin-top:8px">La nota de ${nombre(otro)} aparece cuando importes su avance.</div>` : ""}
    </div>`;
  }
  function accionPractica(acc, dia) {
    const qs = DIAS[dia - 1].practica, me = S.me;
    if (acc === "reintentar") { reintento[dia] = { resp: [], enviado: false }; }
    if (acc === "enviar") {
      const resp = qs.map((_, i) => { const r = $(`input[name="pq-${dia}-${i}"]:checked`); return r ? Number(r.value) : null; });
      if (resp.some(r => r == null)) { toast("Faltan preguntas por responder"); return; }
      const nota = Math.round(qs.filter((q, i) => resp[i] === q.ok).length / qs.length * 20 * 10) / 10;
      if (!S[me].practicas[dia]) {
        S[me].practicas[dia] = { resp, nota, ts: ahora() };
        delete reintento[dia]; delete borrador[dia];
        guardar(); toast("Práctica enviada: " + nota + " de 20");
      } else {
        reintento[dia] = { resp, enviado: true };
        toast("Intento de práctica: " + nota + " de 20");
      }
    }
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }

  /* ---------- Vista: examenes ---------- */
  function vistaExamenes() {
    const tarjetas = evaluaciones().map(e => {
      const extra = !!S.extras[e.id];
      const pendiente = P.every(p => nota(p, e.id) == null);
      return `<div class="card eval-card">
        <div class="row between"><div><div class="label" style="color:#6E4FC4">DÍA ${e.dia} · ${esc(e.tipo).toUpperCase()}</div><h3 style="margin-top:4px">${esc(e.nombre)}</h3>
          <div class="muted small">${pendiente ? "Pendiente · " : ""}${fLarga(fecha(e.dia))}</div></div>
          ${extra ? `<button class="btn danger" data-borrar-ev="${e.id}">Quitar</button>` : ""}</div>
        <div class="grid g2" style="margin-top:16px;gap:16px">
          ${P.map(p => { const g = S[p].notas[e.id] || {}, ed = puedeEditar(p), n = nota(p, e.id);
            return `<div class="eval-person"><div class="row between"><span class="row" style="gap:6px"><span class="dot ${p}"></span><b class="label">${nombre(p)}</b></span><span class="grade ${clsNota(n)}">${n == null ? "–" : n}</span></div>
              <label class="f">Nota (0 a 20)</label><input type="number" min="0" max="20" step="0.5" value="${esc(g.nota == null ? "" : g.nota)}" data-nota="${e.id}" data-p="${p}" data-campo="nota" ${ed ? "" : "disabled"}>
              <label class="f">Errores y comentarios</label><textarea data-nota="${e.id}" data-p="${p}" data-campo="comentario" ${ed ? "" : "disabled"} placeholder="${ed ? "Qué te faltó o en qué te equivocaste" : "Lo completa " + nombre(p)}">${esc(g.comentario || "")}</textarea></div>`; }).join("")}
        </div></div>`;
    }).join("");
    const semanal = [1, 2].map(s => `<tr><td><b>Semana ${s}</b><div class="muted small">${diasPractica(s).map(n => "día " + n).join(", ")}</div></td>
      ${P.map(p => { const w = notaSemanal(p, s); return `<td><span class="grade ${clsNota(w.prom)}">${w.prom == null ? "–" : w.prom.toFixed(1)}</span><div class="muted small">${diasPractica(s).map(n => notaPractica(p, n) == null ? "–" : notaPractica(p, n)).join(" · ")}</div></td>`; }).join("")}</tr>`).join("");
    return `<div class="page-head"><div><h1>Exámenes y trabajos</h1><p class="muted">Notas de 0 a 20 · Aprobado desde 13, en riesgo 11 a 12, desaprobado menos de 11. Se guarda al salir del campo.</p></div></div>
      <div class="card"><h3>Nota semanal (prácticas diarias)</h3><div class="muted small">Promedio de las prácticas de cada día de clase. Se califican solas en la Clase del día.</div>
        <table class="t" style="margin-top:12px"><tr><th>Semana</th>${P.map(p => `<th class="ink${p}">${nombre(p)}</th>`).join("")}</tr>${semanal}</table></div>
      ${tarjetas}
      <div class="card"><h3>Agregar evaluación extra</h3>
        <div class="grid" style="grid-template-columns:2fr 1fr 1fr auto;gap:12px;align-items:end">
          <div><label class="f">Nombre</label><input type="text" id="evNombre" placeholder="Ej. Quiz de JPA"></div>
          <div><label class="f">Tipo</label><select id="evTipo"><option>Examen</option><option>Trabajo</option><option>Quiz</option><option>Práctica</option></select></div>
          <div><label class="f">Día (1 a 15)</label><input type="number" id="evDia" min="1" max="15" value="${diaActivo()}"></div>
          <button class="btn pri" data-accion="agregarEv">Agregar</button>
        </div></div>`;
  }

  /* ---------- Vista: bitacora ---------- */
  function vistaBitacora(diaSel) {
    const me = S.me, dia = diaSel >= 1 && diaSel <= DIAS.length ? diaSel : diaActivo();
    const l = (me && S[me].bitacora[dia]) || {};
    const opciones = DIAS.map((d, i) => `<option value="${i + 1}" ${i + 1 === dia ? "selected" : ""}>Día ${i + 1} · ${fCorta(fecha(i + 1))} · ${esc(d.titulo)}</option>`).join("");
    const historial = p => {
      const ent = Object.entries(S[p].bitacora).filter(([, x]) => x.horas || x.texto || x.dudas).sort((a, b) => b[0] - a[0]);
      if (!ent.length) return '<p class="muted small">Sin registros todavía.</p>';
      return ent.map(([d, x]) => `<div class="log-item"><div class="row between"><b class="label">Día ${d} · ${fCorta(fecha(Number(d)))}</b>
        <span class="pill ${(Number(x.horas) || 0) < META_HORAS ? "warn" : "ok"}">${fmtH(Number(x.horas) || 0)}${(Number(x.horas) || 0) < META_HORAS ? " (menos de 3 h)" : ""}</span></div>
        ${x.texto ? `<div class="small" style="margin-top:4px">${esc(x.texto)}</div>` : ""}${x.dudas ? `<div class="small muted" style="margin-top:4px">Duda: ${esc(x.dudas)}</div>` : ""}</div>`).join("");
    };
    return `<div class="page-head"><div><h1>Bitácora diaria</h1><p class="muted">Registra tus horas (meta: 3 h), lo que aprendiste y las dudas para repasar juntos.</p></div></div>
      <div class="card">${me ? `<div class="row between"><h3>Registro de ${nombre(me)}</h3><span class="pill">Meta: ${META_HORAS} h</span></div>
        <div class="grid" style="grid-template-columns:2fr 1fr;gap:12px">
          <div><label class="f">Día</label><select id="bDia">${opciones}</select></div>
          <div><label class="f">Horas estudiadas</label><input type="number" id="bHoras" min="0" max="24" step="0.25" value="${esc(l.horas == null ? "" : l.horas)}"></div>
        </div>
        <label class="f">¿Qué aprendiste hoy?</label><textarea id="bTexto">${esc(l.texto || "")}</textarea>
        <label class="f">Dudas para repasar juntos</label><textarea id="bDudas">${esc(l.dudas || "")}</textarea>
        <div class="row" style="margin-top:14px"><button class="btn pri" data-accion="guardarBitacora">Guardar en la bitácora</button><span class="muted small">Si ese día ya tiene registro, se reemplaza.</span></div>`
        : `<p class="muted">Elige quién usa esta PC para registrar tu bitácora.</p>`}</div>
      <div class="grid g2">${P.map(p => `<div class="card"><h3><span class="dot ${p}"></span> ${nombre(p)}</h3>${historial(p)}</div>`).join("")}</div>`;
  }

  /* ---------- Vista: configuracion ---------- */
  function vistaConfig() {
    return `<div class="page-head"><div><h1>Configuración</h1><p class="muted">Quién usa esta PC, la fecha de inicio y cómo compartir el avance.</p></div></div>
      <div class="card"><h3>¿Quién usa esta PC?</h3>
        <div class="choice" style="margin-top:12px">
          <button class="B ${S.me === "B" ? "on" : ""}" data-elegir="B"><span class="dot B"></span> <b>${nombre("B")} (Dayanara)</b><div class="muted small">Tema pastel${S.me === "B" ? " activo" : ""}</div></button>
          <button class="A ${S.me === "A" ? "on" : ""}" data-elegir="A"><span class="dot A"></span> <b>${nombre("A")}</b><div class="muted small">Tema azul acero${S.me === "A" ? " activo" : ""}</div></button>
        </div></div>
      <div class="card"><h3>Datos del plan</h3>
        <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">
          <div><label class="f">Persona A</label><input type="text" id="cA" value="${esc(S.config.nombreA)}"></div>
          <div><label class="f">Persona B</label><input type="text" id="cB" value="${esc(S.config.nombreB)}"></div>
          <div><label class="f">Fecha del día 1</label><input type="date" id="cInicio" value="${esc(S.config.inicio)}"></div>
        </div>
        <div class="row" style="margin-top:14px"><button class="btn pri" data-accion="guardarConfig">Guardar</button><span class="muted small">El plan asume que el día 1 es lunes, así los días 6, 7, 13 y 14 caen sábado y domingo.</span></div></div>
      <div class="card"><h3>Compartir el avance</h3>
        <ol class="small" style="padding-left:18px">
          <li>Al terminar el día pulsa <b>Exportar avance</b>. Se descarga un archivo .json.</li>
          <li>Envíaselo al otro por WhatsApp o Drive, o súbelo a tu rama del repositorio.</li>
          <li>El otro pulsa <b>Importar avance</b> y elige el archivo. Se combinan los datos y de cada tema, nota o registro queda el cambio más reciente. Nada se borra.</li>
        </ol>
        <div class="row"><button class="btn pri" data-accion="exportar">Exportar avance (.json)</button><button class="btn" data-accion="importar">Importar avance</button></div></div>
      <div class="card"><h3>Reiniciar datos locales</h3><p class="muted small">Borra los temas marcados, notas y bitácora de esta PC. Exporta antes si quieres conservarlos.</p>
        <button class="btn danger" data-accion="borrarTodo">Borrar todo</button></div>`;
  }

  /* ---------- Exportar e importar ---------- */
  function exportar() {
    const copia = JSON.parse(JSON.stringify(S));
    delete copia.run;
    copia.exportado = new Date().toISOString();
    copia.exportadoPor = S.me;
    const blob = new Blob([JSON.stringify(copia, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    const quien = (S.me === "B" ? S.config.nombreB : S.config.nombreA).toLowerCase().replace(/[^a-z0-9]+/gi, "-");
    const hoy = new Date();
    a.href = URL.createObjectURL(blob);
    a.download = "avance-" + quien + "-" + hoy.getFullYear() + "-" + String(hoy.getMonth() + 1).padStart(2, "0") + "-" + String(hoy.getDate()).padStart(2, "0") + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Avance exportado");
  }
  function combinar(mio, suyo) {
    const out = Object.assign({}, mio);
    for (const [k, v] of Object.entries(suyo || {})) {
      if (!v || typeof v !== "object") continue;
      if (!out[k] || (Number(v.ts) || 0) > (Number(out[k].ts) || 0)) out[k] = v;
    }
    return out;
  }
  function importar(texto) {
    let o;
    try { o = JSON.parse(texto); } catch (e) { toast("El archivo no es un JSON válido"); return; }
    if (!o || !o.A || !o.B) { toast("El archivo no parece un avance del aula"); return; }
    for (const p of ["A", "B"]) for (const f of ["temas", "notas", "bitacora", "crono", "practicas"]) S[p][f] = combinar(S[p][f], o[p][f]);
    S.extras = combinar(S.extras, o.extras);
    if (o.config && (Number(o.config.ts) || 0) > (Number(S.config.ts) || 0)) S.config = Object.assign({}, S.config, o.config);
    guardar(); render(); toast("Avance importado y combinado");
  }

  /* ---------- Router ---------- */
  function ruta() {
    const partes = (location.hash || "#/panel").replace(/^#\/?/, "").split("/");
    return { r: partes[0] || "panel", n: parseInt(partes[1], 10) };
  }
  function render() {
    const { r, n } = ruta();
    pintarCabecera(r);
    const app = $("#app");
    if (!S.me) { app.innerHTML = vistaElegir(); return; }
    if (r === "plan") app.innerHTML = vistaPlan();
    else if (r === "clase") app.innerHTML = vistaClase(n);
    else if (r === "examenes") app.innerHTML = vistaExamenes();
    else if (r === "bitacora") app.innerHTML = vistaBitacora(n);
    else if (r === "configuracion") app.innerHTML = vistaConfig();
    else app.innerHTML = vistaPanel();
    $$(".thumb img").forEach(i => i.addEventListener("error", () => i.remove()));
  }
  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });

  /* ---------- Eventos ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest("button, [data-toggle], [data-who]");
    if (!t) return;
    if (t.dataset.who) { S.me = t.dataset.who; S.meTs = ahora(); guardar(); render(); return; }
    if (t.dataset.elegir) { S.me = t.dataset.elegir; S.meTs = ahora(); guardar(); render(); toast("Listo, esta PC es de " + (S.me === "A" ? S.config.nombreA : S.config.nombreB)); return; }
    if (t.dataset.toggle) {
      const dia = Number(t.dataset.toggle);
      abiertos.has(dia) ? abiertos.delete(dia) : abiertos.add(dia);
      const card = $("#dia-" + dia); card.classList.toggle("open"); $(".day-body", card).classList.toggle("hidden");
      return;
    }
    if (t.dataset.video) { sel[t.dataset.dia].v = Number(t.dataset.video); const y = window.scrollY; render(); if (t.dataset.scroll) { const c = $("#cardVideo"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); } else window.scrollTo(0, y); return; }
    if (t.dataset.practica) { accionPractica(t.dataset.practica, Number(t.dataset.dia)); return; }
    if (t.dataset.mat) { sel[t.dataset.dia].m = Number(t.dataset.mat); const y = window.scrollY; render(); window.scrollTo(0, y); return; }
    if (t.dataset.copiar || t.dataset.copiarTxt != null) {
      const txt = t.dataset.copiarTxt != null ? t.dataset.copiarTxt : DIAS[Number(t.dataset.copiar) - 1].codigo.texto;
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast("Código copiado"), () => toast("Selecciona el código y cópialo con Ctrl + C"));
      return;
    }
    if (t.dataset.crono) { accionCrono(t.dataset.crono, Number(t.dataset.dia)); return; }
    if (t.dataset.borrarEv) { const ev = S.extras[t.dataset.borrarEv]; if (ev) { ev.borrado = true; ev.ts = ahora(); } guardar(); render(); return; }
    if (t.id === "btnExport") { exportar(); return; }
    switch (t.dataset.accion) {
      case "abrirTodos": abiertos = new Set(DIAS.map((_, i) => i + 1)); render(); break;
      case "cerrarTodos": abiertos = new Set(); render(); break;
      case "exportar": exportar(); break;
      case "importar": $("#fileIn").click(); break;
      case "agregarEv": {
        const nom = $("#evNombre").value.trim(), dia = Math.min(Math.max(parseInt($("#evDia").value, 10) || 1, 1), DIAS.length);
        if (!nom) { toast("Escribe un nombre"); break; }
        const id = "x" + ahora().toString(36);
        S.extras[id] = { id, dia, nombre: nom, tipo: $("#evTipo").value, ts: ahora() };
        guardar(); render(); toast("Evaluación agregada"); break;
      }
      case "guardarBitacora": {
        const dia = $("#bDia").value;
        S[S.me].bitacora[dia] = { horas: Number($("#bHoras").value) || 0, texto: $("#bTexto").value.trim(), dudas: $("#bDudas").value.trim(), ts: ahora() };
        guardar(); location.hash = "#/bitacora/" + dia; render(); toast("Bitácora guardada"); break;
      }
      case "guardarConfig":
        S.config = Object.assign({}, S.config, { nombreA: $("#cA").value.trim() || "Rafael", nombreB: $("#cB").value.trim() || "Day", inicio: $("#cInicio").value || S.config.inicio, ts: ahora() });
        guardar(); render(); toast("Configuración guardada"); break;
      case "borrarTodo":
        if (confirm("Se borrará todo el avance guardado en esta PC. ¿Continuar?")) {
          const me = S.me, meTs = S.meTs; localStorage.removeItem(KEY); S = estadoInicial(); S.me = me; S.meTs = meTs;
          const fin = () => { guardar(); render(); toast("Datos borrados"); };
          if (modo === "sqlite") fetch("api/borrar", { method: "POST" }).then(fin, fin); else fin();
        }
        break;
    }
  });

  document.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.tema) {
      if (!puedeEditar(t.dataset.p)) { t.checked = !t.checked; return; }
      S[t.dataset.p].temas[t.dataset.tema] = { v: t.checked, ts: ahora() };
      guardar();
      const dia = Number(t.dataset.tema.split("-")[0].slice(1));
      if (t.checked && pctDia(S.me, dia) === 1) toast(S.me === "B" ? "Día " + dia + " listo" : "Día " + dia + " completado");
      const y = window.scrollY; render(); window.scrollTo(0, y);
      return;
    }
    if (t.dataset.nota) {
      const p = t.dataset.p; if (!puedeEditar(p)) return;
      let val = t.value;
      if (t.dataset.campo === "nota" && val !== "") val = Math.min(Math.max(Number(val), 0), 20);
      S[p].notas[t.dataset.nota] = Object.assign({}, S[p].notas[t.dataset.nota], { [t.dataset.campo]: val, ts: ahora() });
      guardar(); const y = window.scrollY; render(); window.scrollTo(0, y); toast("Guardado");
      return;
    }
    if (t.dataset.pq) {
      const dia = Number(t.dataset.pq), i = Number(t.dataset.i);
      const dest = reintento[dia] && !reintento[dia].enviado ? reintento[dia].resp : (borrador[dia] = borrador[dia] || []);
      dest[i] = Number(t.value);
      return;
    }
    if (t.id === "bDia") { location.hash = "#/bitacora/" + t.value; return; }
    if (t.id === "fileIn" && t.files[0]) { const r = new FileReader(); r.onload = () => importar(r.result); r.readAsText(t.files[0]); t.value = ""; }
  });

  /* ---------- Cronometro ---------- */
  function accionCrono(acc, dia) {
    const p = S.me; if (!p) return;
    const c = S[p].crono[dia] || { ms: 0 };
    const detener = () => { if (S.run && S.run.p === p) { const r = S.run; const cr = S[p].crono[r.dia] || { ms: 0 }; cr.ms += ahora() - r.inicio; cr.ts = ahora(); S[p].crono[r.dia] = cr; S.run = null; } };
    if (acc === "inicio") { detener(); S.run = { p, dia, inicio: ahora() }; }
    if (acc === "pausa") detener();
    if (acc === "reiniciar") { if (S.run && S.run.p === p && S.run.dia === dia) S.run = null; S[p].crono[dia] = { ms: 0, ts: ahora() }; }
    if (acc === "bitacora") {
      if (S.run && S.run.p === p && S.run.dia === dia) detener();
      const ms = (S[p].crono[dia] || c).ms || 0;
      if (ms < 60000) { toast("El cronómetro tiene menos de 1 minuto"); return; }
      const hs = Math.round(ms / 3600000 * 4) / 4;
      const l = S[p].bitacora[dia] || {};
      S[p].bitacora[dia] = Object.assign({}, l, { horas: (Number(l.horas) || 0) + hs, ts: ahora() });
      S[p].crono[dia] = { ms: 0, ts: ahora() };
      toast(fmtH(hs) + " sumadas a la bitácora del día " + dia);
    }
    guardar(); const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  setInterval(() => {
    const el = $("#crono");
    if (!el || !S.run || S.run.p !== S.me || S.run.dia !== Number(el.dataset.dia)) return;
    const ms = cronoMs(S.me, S.run.dia);
    el.textContent = fmtCrono(ms);
    $$(".timer-blocks i").forEach((i, k) => { i.style.width = Math.round(bloquesCrono(ms)[k] * 100) + "%"; });
  }, 1000);

  render();
  pintarGuardado();
  if (location.protocol.startsWith("http") && window.fetch) {
    fetch("api/estado", { cache: "no-store" })
      .then(r => { if (!r.ok) throw new Error(); return r.text(); })
      .then(txt => {
        modo = "sqlite"; estadoGuardado = "ok";
        aplicarFilas(txt);
        localStorage.setItem(KEY, JSON.stringify(S));
        render(); pintarGuardado();
        sincronizar(); // sube lo que solo estaba en el navegador
      })
      .catch(() => { modo = "local"; estadoGuardado = "local"; pintarGuardado(); });
  }
})();
