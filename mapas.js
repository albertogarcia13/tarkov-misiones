// Mapa con los puntos pendientes, y fotos y guía de la wiki.
// Los mapas son de tarkov.dev; las posiciones del juego se giran y encajan igual que en su web.
let planos = {}, numeros = {}, punto = null, plano_ = null;
const guias = {}, abiertas = new Set(), svgs = {};

const claveMapa = m => m.toLowerCase().replace(/ /g, '-');
const hayPlano = m => !!planos[claveMapa(m)];

async function cargarPlanos() {
  try {
    for (const g of await pedir('/api/mapas')) {
      const m = (g.maps || []).find(x => x.projection === 'interactive');
      if (m && (m.svgPath || m.tilePath)) planos[g.normalizedName] = m;
    }
    if (juego) pintar();
  } catch { /* sin mapas, la lista sigue funcionando */ }
}

// Posiciones de un objetivo, sin repetir las de variantes del mismo mapa (día/noche)
function puntosDe(o, nombreMapa) {
  const v = [], visto = new Set();
  const mete = (mapa, p, posible) => {
    if (!p || !mapa) return;
    const k = [mapa, Math.round(p.x), Math.round(p.y), Math.round(p.z)].join();
    if (!visto.has(k)) { visto.add(k); v.push({ mapa, x: p.x, y: p.y, z: p.z, posible }); }
  };
  for (const z of o.zones || []) if (z) mete(nombreMapa(z.map?.id || z.map), z.position, false);
  for (const l of o.possibleLocations || []) if (l) for (const p of l.positions || []) mete(nombreMapa(l.map?.id || l.map), p, l.positions.length > 1);
  return v;
}

const puntosEn = (q, mapa) => q.objs.filter(o => !hecho(o)).flatMap(o => o.puntos.filter(p => p.mapa === mapa).map(p => ({ ...p, q, o })));
function numerar(mapa, lista) {
  numeros = {};
  if (!hayPlano(mapa)) return;
  let n = 0;
  for (const q of lista) if (puntosEn(q, mapa).length) numeros[q.id] = ++n;
}

// Coordenadas del juego -> plano sin escalar
function proyector(m) {
  const a = (m.coordinateRotation || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  const [ex, mx, ey, my] = m.transform || [1, 0, 1, 0];
  return (x, z) => ({ X: ex * (x * c - z * s) + mx, Y: -ey * (x * s + z * c) + my });
}
function marco(m) {
  const pr = proyector(m), b = (m.svgPath && m.svgBounds) || m.bounds;
  const p = pr(b[0][0], b[0][1]), q = pr(b[1][0], b[1][1]);
  return { x: Math.min(p.X, q.X), y: Math.min(p.Y, q.Y), w: Math.abs(p.X - q.X), h: Math.abs(p.Y - q.Y) };
}

// Planta a la que pertenece un punto: índice en layers, o -1 si es la base
function plantaDe(m, p) {
  return (m.layers || []).findIndex(l => (l.svgLayer || l.tilePath) && (l.extents || []).some(e =>
    p.y >= e.height[0] && p.y < e.height[1] && (!e.bounds || e.bounds.some(([a, b]) =>
      p.x >= Math.min(a[0], b[0]) && p.x <= Math.max(a[0], b[0]) && p.z >= Math.min(a[1], b[1]) && p.z <= Math.max(a[1], b[1])))));
}
const PLANTAS = { '2nd Floor': '2ª planta', '3rd Floor': '3ª planta', '4th Floor': '4ª planta', '5th Floor': '5ª planta', Underground: 'Subterráneo', Garage: 'Garaje', Tunnels: 'Túneles', Bunkers: 'Búnkeres', 'Second Level': '2ª planta', Technical: 'Nivel técnico' };
const nombrePlanta = (m, i) => i < 0 ? m.layerLabel || 'Base' : PLANTAS[m.layers[i].name] || m.layers[i].name;

async function capaSvg(m, i) {
  const k = m.key + i;
  if (svgs[k]) return svgs[k];
  const texto = await (svgs[m.key] ||= fetch(m.svgPath).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }));
  const doc = new DOMParser().parseFromString(texto, 'image/svg+xml'), raiz = doc.documentElement;
  const alta = i >= 0 ? m.layers[i].svgLayer : '';
  for (const g of [...raiz.children]) {
    if (g.localName !== 'g' || !g.id) continue;
    if (g.id === m.svgLayer) { if (alta) g.setAttribute('opacity', '.55'); } else if (g.id !== alta) g.remove();
    else g.style.display = 'inline';
  }
  const v = raiz.viewBox.baseVal;
  raiz.setAttribute('width', v.width * 2); raiz.setAttribute('height', v.height * 2);
  raiz.setAttribute('preserveAspectRatio', 'none');
  // Como imagen, el SVG no puede ejecutar nada
  return svgs[k] = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(doc)], { type: 'image/svg+xml' }));
}
function capaTeselas(m, i, r) {
  const ruta = i >= 0 ? m.layers[i].tilePath : m.tilePath, t = m.tileSize || 256;
  let z = m.minZoom || 1;
  while (z < (m.maxZoom || 5) && Math.max(r.w, r.h) * 2 ** z < 1600) z++;
  const e = 2 ** z; let h = '';
  for (let x = Math.floor(r.x * e / t); x * t < (r.x + r.w) * e; x++) for (let y = Math.floor(r.y * e / t); y * t < (r.y + r.h) * e; y++) {
    if (x < 0 || y < 0) continue;
    h += `<img alt="" draggable="false" referrerpolicy="no-referrer" src="${esc(ruta.replace('{z}', z).replace('{x}', x).replace('{y}', y))}" style="left:${(x * t / e - r.x) / r.w * 100}%;top:${(y * t / e - r.y) / r.h * 100}%;width:${t / e / r.w * 100 + .02}%;height:${t / e / r.h * 100 + .02}%">`;
  }
  return h;
}

// El plano se conserva entre repintados para no perder zoom ni parpadear
function crearPlano(clave) {
  const m = planos[clave], r = marco(m);
  const el = document.createElement('div');
  el.innerHTML = `<div class="plano"><div class="lienzo"><div class="fondo"></div><div class="pines"></div></div>
    <div class="mandos plantas" role="group" aria-label="Planta"></div>
    <div class="mandos zoom"><button data-z="1.5" aria-label="Acercar">+</button><button data-z="0.667" aria-label="Alejar">−</button><button data-z="0" aria-label="Ver el mapa entero">⤢</button></div></div>
    <div class="ficha"></div><p class="nota pie-plano"></p>`;
  const caja = el.querySelector('.plano'), lienzo = el.querySelector('.lienzo');
  const P = { clave, m, r, el, planta: -1, z: 1, cx: .5, cy: .5 };
  P.colocar = () => {
    const W = caja.clientWidth, H = caja.clientHeight;
    if (!W) return;
    const f = Math.min(W / r.w, H / r.h) * P.z, w = r.w * f, h = r.h * f;
    // El centro no puede salirse del mapa
    const lim = (c, total, vista) => total <= vista ? .5 : Math.min(1 - vista / total / 2, Math.max(vista / total / 2, c));
    P.cx = lim(P.cx, w, W); P.cy = lim(P.cy, h, H);
    Object.assign(lienzo.style, { width: w + 'px', height: h + 'px', left: W / 2 - P.cx * w + 'px', top: H / 2 - P.cy * h + 'px' });
  };
  P.zoom = (k, px, py) => {
    const b = caja.getBoundingClientRect(), z0 = P.z, z1 = Math.min(14, Math.max(1, z0 * k));
    const f0 = Math.min(b.width / r.w, b.height / r.h);
    const dx = (px ?? b.width / 2) - b.width / 2, dy = (py ?? b.height / 2) - b.height / 2;
    P.cx += dx / (r.w * f0) * (1 / z0 - 1 / z1); P.cy += dy / (r.h * f0) * (1 / z0 - 1 / z1);
    P.z = z1; P.colocar();
  };
  P.ir = p => { const a = proyector(m)(p.x, p.z); P.cx = (a.X - r.x) / r.w; P.cy = (a.Y - r.y) / r.h; P.z = Math.max(P.z, 3); P.colocar(); };
  P.capa = async i => {
    P.planta = i;
    const f = el.querySelector('.fondo');
    if (!m.svgPath) { f.innerHTML = capaTeselas(m, i, r); return; }
    try {
      const u = await capaSvg(m, i);
      if (P.planta === i) f.innerHTML = `<img alt="Mapa" draggable="false" src="${u}" style="inset:0;width:100%;height:100%">`;
    } catch { delete svgs[m.key]; f.textContent = 'No se ha podido cargar el dibujo del mapa.'; }
  };
  caja.addEventListener('wheel', ev => {
    ev.preventDefault();
    const b = caja.getBoundingClientRect();
    P.zoom(ev.deltaY < 0 ? 1.25 : .8, ev.clientX - b.left, ev.clientY - b.top);
  }, { passive: false });
  let ini = null;
  caja.addEventListener('pointerdown', ev => { if (!ev.target.closest('button')) { ini = { x: ev.clientX, y: ev.clientY, cx: P.cx, cy: P.cy }; caja.setPointerCapture(ev.pointerId); caja.classList.add('moviendo'); } });
  caja.addEventListener('pointermove', ev => {
    if (!ini) return;
    P.cx = ini.cx - (ev.clientX - ini.x) / lienzo.offsetWidth; P.cy = ini.cy - (ev.clientY - ini.y) / lienzo.offsetHeight; P.colocar();
  });
  for (const t of ['pointerup', 'pointercancel']) caja.addEventListener(t, () => { ini = null; caja.classList.remove('moviendo'); });
  el.querySelector('.zoom').addEventListener('click', ev => {
    const k = ev.target.dataset.z;
    if (k === '0') { P.z = 1; P.colocar(); } else if (k) P.zoom(Number(k));
  });
  new ResizeObserver(P.colocar).observe(caja);
  P.capa(-1);
  return P;
}

function ponerPlano() {
  const hueco = document.querySelector('#hueco');
  if (!hueco) return;
  const clave = claveMapa(ui.sel);
  if (plano_?.clave !== clave) plano_ = crearPlano(clave);
  const { m, r, el } = plano_, pr = proyector(m);
  hueco.replaceWith(el);
  const act = Object.keys(numeros).map(id => juego.tareas[id]);
  const ps = act.flatMap(q => puntosEn(q, ui.sel));
  if (punto && !ps.some(p => p.q.id === punto.q)) punto = null;
  el.querySelector('.pines').innerHTML = ps.map(p => {
    const a = pr(p.x, p.z), i = plantaDe(m, p), sel = punto && punto.o === p.o.id;
    const t = `${p.q.nombre}: ${p.o.d}${i >= 0 ? ' (' + nombrePlanta(m, i) + ')' : ''}`;
    return `<button class="pin${p.posible ? ' posible' : ''}${sel ? ' sel' : ''}${punto && punto.q !== p.q.id ? ' otro' : ''}" data-pin="${esc(p.o.id)}" data-pq="${esc(p.q.id)}" data-pm="${esc(p.mapa)}" data-planta="${i}" aria-label="${esc(t)}" style="left:${(a.X - r.x) / r.w * 100}%;top:${(a.Y - r.y) / r.h * 100}%">${numeros[p.q.id]}</button>`;
  }).join('');
  const capas = (m.layers || []).map((l, i) => i).filter(i => m.layers[i].svgLayer || m.layers[i].tilePath);
  el.querySelector('.plantas').innerHTML = capas.length ? [-1, ...capas].map(i => `<button data-capa="${i}" aria-pressed="${plano_.planta === i}">${esc(nombrePlanta(m, i))}</button>`).join('') : '';
  el.querySelector('.ficha').innerHTML = punto ? ficha(ps) : '';
  const sin = activas().filter(q => destinos(q).has(ui.sel) && !numeros[q.id]).length;
  el.querySelector('.pie-plano').innerHTML = `${ps.length ? 'Pasa el ratón por un punto para ver su foto y púlsalo para ver qué hay que hacer. El número es el de la misión en la lista.' : 'Ninguna misión de aquí tiene un punto exacto.'}${ps.some(p => p.posible) ? ' Los puntos discontinuos son sitios posibles.' : ''}${sin && ps.length ? ` ${sin} sin punto exacto, solo en la lista.` : ''} Mapa: <a href="${/^https:/.test(m.authorLink || '') ? esc(m.authorLink) : 'https://tarkov.dev'}" target="_blank" rel="noopener">${esc(m.author || 'tarkov.dev')}</a>, vía tarkov.dev.`;
  plano_.colocar();
}
function ficha(ps) {
  const q = juego.tareas[punto.q], mios = ps.filter(p => p.q === q);
  const os = [...new Set(mios.map(p => p.o))].sort((a, b) => (b.id === punto.o) - (a.id === punto.o));
  return `<div class="punto"><div><span class="num" style="display:inline-grid;place-items:center">${numeros[q.id]}</span><h3>${esc(q.nombre)}</h3><span class="trader">${esc(q.traderNombre)}</span>${wiki(q)}<button class="enlace cerrar" data-cerrar>Cerrar</button></div>
    ${os.map(o => { const i = plantaDe(plano_.m, mios.find(p => p.o === o)); return `<label><input type="checkbox" data-o="${esc(o.id)}"><span>${o.id === punto.o ? `<strong>${esc(o.d)}</strong>` : esc(o.d)} <small class="nota">${esc([o.extra, i >= 0 ? nombrePlanta(plano_.m, i) : ''].filter(Boolean).join(', '))}</small></span></label>`; }).join('')}
    ${bloqueGuia(q, fotosDelPunto(q, punto.o, ui.sel).fotos)}</div>`;
}

// ---- Fotos y guía de la wiki ----
const paginaWiki = q => (q.wikiLink || '').split('/wiki/')[1] || '';
const nombreFoto = u => decodeURIComponent(u.match(/\/images\/\w\/\w\w\/([^/]+)/)?.[1] || '').replace(/_/g, ' ');
// La foto entera es la misma dirección sin el recorte de tamaño
const urlFoto = u => u.replace(/\/scale-to-width(-down)?\/\d+/, '');

function leerGuia(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html'), g = { texto: [], fotos: [] };
  let n = doc.querySelector('#Guide')?.closest('h2');
  while (n && (n = n.nextElementSibling) && n.localName !== 'h2') {
    if (n.localName === 'table') continue;
    n.querySelectorAll('table, style, script, .mw-editsection').forEach(x => x.remove());
    for (const im of [...(n.matches('img') ? [n] : []), ...n.querySelectorAll('img')]) {
      const u = im.dataset.src || im.getAttribute('src') || '';
      if (!u.startsWith('https://static.wikia.nocookie.net/') || Math.max(im.getAttribute('width'), im.getAttribute('height')) < 100) continue;
      const pie = im.closest('.gallerybox')?.querySelector('.gallerytext') || im.closest('figure, .thumb')?.querySelector('figcaption, .thumbcaption, .lightbox-caption');
      const t = (pie?.textContent || im.alt || '').trim();
      if (!g.fotos.some(f => f.u === urlFoto(u))) g.fotos.push({ u: urlFoto(u), n: nombreFoto(u), mini: u, t: /\.(png|jpe?g|webp|gif)$/i.test(t) ? '' : t });
    }
    n.querySelectorAll('.gallery, figure, .thumb, .gallerybox').forEach(x => x.remove());
    if (n.matches('.gallery, figure, .thumb')) continue;
    const partes = n.matches('p, h3, h4') ? [n] : n.querySelectorAll('p, li, h3, h4');
    for (const p of partes) { const t = p.textContent.replace(/\s+/g, ' ').trim(); if (t && !g.texto.includes(t)) g.texto.push(t); }
  }
  return g;
}
async function pedirGuia(q) {
  const p = paginaWiki(q);
  if (!p || (guias[p] && !guias[p].error)) return;
  guias[p] = { cargando: true };
  try {
    const u = 'https://escapefromtarkov.fandom.com/api.php?action=parse&redirects=1&prop=text&format=json&formatversion=2&origin=*&page=' + encodeURIComponent(decodeURIComponent(p));
    const j = await (await fetch(u, { referrerPolicy: 'no-referrer' })).json();
    if (!j.parse) throw new Error('sin página');
    guias[p] = leerGuia(j.parse.text);
  } catch { guias[p] = { error: true }; }
  // Pasar el ratón también pide guías: solo se repinta todo si esta guía está abierta en la página
  if ([...abiertas, punto?.q].some(id => id && paginaWiki(juego.tareas[id] || {}) === p)) pintar();
  pintarVista();
}

// ---- Foto al pasar el ratón por un punto ----
// Fotos emparejadas con el punto; "duda" si es una de ellas pero no se sabe cuál
function fotosDelPunto(q, idObj, mapa) {
  const t = typeof FOTOS_PUNTO === 'undefined' ? {} : FOTOS_PUNTO;
  const n = t[idObj + '@' + mapa] || t[idObj] || [], g = guias[paginaWiki(q)];
  return { hay: n.length > 0, duda: n[0] === '?', fotos: n.map(x => g?.fotos?.find(f => f.n.toLowerCase() === x.toLowerCase())).filter(Boolean) };
}
let vista = null, esperaVista = 0;
const grande = u => u.replace(/(\/scale-to-width-down\/)\d+/, '$1480');
function pintarVista() {
  const el = document.querySelector('#vista');
  if (!vista) { el.hidden = true; return; }
  const q = juego.tareas[vista.pq], o = q.objs.find(x => x.id === vista.pin), g = guias[paginaWiki(q)];
  const f = fotosDelPunto(q, vista.pin, vista.pm), ver = f.fotos.slice(0, 4), mas = f.fotos.length - ver.length;
  const planta = Number(vista.planta), donde = planta >= 0 ? ` <small>(${esc(nombrePlanta(plano_.m, planta))})</small>` : '';
  let cuerpo;
  if (ver.length) cuerpo = `${f.duda && f.fotos.length > 1 ? '<p class="nota">Es una de estas:</p>' : ''}<div class="${ver.length > 1 ? 'varias' : ''}">${ver.map(x => `<figure><img src="${esc(grande(x.mini))}" alt="" referrerpolicy="no-referrer">${x.t ? `<figcaption>${esc(x.t)}</figcaption>` : ''}</figure>`).join('')}</div>${mas > 0 ? `<p class="nota">Y ${mas} más. Pulsa el punto para verlas.</p>` : ''}`;
  else if (f.hay && g?.error) cuerpo = '<p class="nota">No he podido leer la wiki.</p>';
  else if (f.hay && (!g || g.cargando)) cuerpo = '<p class="nota">Cargando foto…</p>';
  else cuerpo = '<p class="nota">No tengo una foto de este punto.</p>';
  el.innerHTML = `<strong>${esc(q.nombre)}</strong><p>${esc(o.d)}${donde}</p>${cuerpo}`;
  el.hidden = false;
  // Al lado del punto, sin salirse de la ventana ni taparlo
  const r = vista.caja, w = el.offsetWidth, h = el.offsetHeight;
  const der = r.right + 12 + w <= innerWidth - 8;
  el.style.left = Math.max(8, der ? r.right + 12 : r.left - 12 - w) + 'px';
  el.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.top + r.height / 2 - h / 2)) + 'px';
}
function ponerVista(pin) {
  clearTimeout(esperaVista);
  if (!pin) { if (vista) { vista = null; pintarVista(); } return; }
  vista = { ...pin.dataset, caja: pin.getBoundingClientRect() };
  pintarVista();
  // Una pausa corta, para no pedir a la wiki los puntos por los que solo pasas de largo
  const q = juego.tareas[vista.pq];
  if (fotosDelPunto(q, vista.pin, vista.pm).hay) esperaVista = setTimeout(() => pedirGuia(q), 200);
}
document.addEventListener('pointerover', ev => { if (ev.pointerType === 'mouse') ponerVista(ev.buttons ? null : ev.target.closest('.pin')); });
document.addEventListener('focusin', ev => ponerVista(ev.target.matches('.pin:focus-visible') ? ev.target : null));
for (const t of ['pointerdown', 'wheel', 'scroll']) document.addEventListener(t, () => ponerVista(null), { capture: true, passive: true });
document.documentElement.addEventListener('pointerleave', () => ponerVista(null));
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') ponerVista(null); });

function bloqueGuia(q, primero = []) {
  const g = guias[paginaWiki(q)];
  if (!g || g.cargando) return '<p class="nota guia">Cargando fotos y guía…</p>';
  if (g.error) return `<p class="nota guia">No he podido leer la wiki. ${wiki(q)}</p>`;
  if (!g.texto.length && !g.fotos.length) return `<p class="nota guia">La wiki no tiene guía de esta misión. ${wiki(q)}</p>`;
  // Las del punto pulsado van delante y marcadas
  const fotos = [...primero, ...g.fotos.filter(f => !primero.includes(f))];
  return `<div class="guia">${g.texto.map(t => `<p>${esc(t)}</p>`).join('')}
    ${fotos.length ? `<div class="fotos">${fotos.map(f => `<button${primero.includes(f) ? ' class="del-punto"' : ''} data-foto="${esc(f.u)}" data-pie="${esc(f.t)}"><img src="${esc(f.mini)}" alt="" loading="lazy" referrerpolicy="no-referrer">${esc(f.t) || 'Ampliar'}</button>`).join('')}</div>` : ''}
    <p class="nota" style="margin-top:8px">De la <a href="${esc(q.wikiLink)}" target="_blank" rel="noopener">wiki de Escape from Tarkov</a>, CC BY-NC-SA.</p></div>`;
}
function botonGuia(q) {
  if (!paginaWiki(q)) return '';
  const a = abiertas.has(q.id);
  return `<button class="enlace" data-guia="${esc(q.id)}" aria-expanded="${a}">${a ? 'Ocultar fotos y guía' : 'Fotos y guía'}</button>`;
}

document.addEventListener('click', ev => {
  const b = ev.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.pin) {
    punto = { q: d.pq, o: d.pin };
    if (Number(d.planta) !== plano_.planta) plano_.capa(Number(d.planta));
    pedirGuia(juego.tareas[d.pq]); pintar();
  } else if (d.foco) {
    const p = puntosEn(juego.tareas[d.foco], ui.sel)[0];
    if (!p) return;
    punto = { q: d.foco, o: p.o.id };
    plano_.capa(plantaDe(plano_.m, p));
    pedirGuia(juego.tareas[d.foco]); pintar(); plano_.ir(p);
    plano_.el.scrollIntoView({ block: 'start' });
  } else if ('cerrar' in d) { punto = null; pintar(); }
  else if (d.capa) { plano_.capa(Number(d.capa)); pintar(); }
  else if (d.guia) {
    if (abiertas.has(d.guia)) abiertas.delete(d.guia); else { abiertas.add(d.guia); pedirGuia(juego.tareas[d.guia]); }
    pintar();
  } else if (d.foto) {
    const f = document.querySelector('#foto');
    f.querySelector('img').src = d.foto; f.querySelector('img').alt = f.querySelector('span').textContent = d.pie;
    f.showModal();
  } else if (b.id === 'cerrarFoto') document.querySelector('#foto').close();
});
