// Lógica sin interfaz: de líneas de log a "qué misiones tengo" y "en qué mapas".
const API_MODO = { Regular: 'regular', Pve: 'pve', PvpSeason: 'pvp-season' };
const DIA = 864e5;
const aMs = t => Date.parse(t.replace(' ', 'T'));

// Líneas -> eventos por modo. Cada sesión del juego empieza sin modo conocido.
function leerEventos(lineas) {
  const por = {};
  let modo = '', perfil = '', sesion = '';
  for (const l of lineas) {
    const p = l.split('|');
    if (p[0] === 'D') { modo = perfil = ''; sesion = p[1]; continue; }
    if (p[1] === 'M') { modo = p[2]; perfil = ''; }
    else if (p[1] === 'P') perfil = p[2];
    else if (p[1] === 'Q' && modo) (por[modo] ||= []).push({ t: p[0], ms: aMs(p[0]), tipo: p[2], q: p[3], suf: p[4] || '', perfil, sesion });
  }
  return por;
}

const NOTA = { 10: 'active', 11: 'failed', 12: 'done' };

// Un reinicio se nota porque en pocos días vuelves a empezar varias misiones ya hechas,
// o porque el modo pasa a tener otro personaje.
function buscarReinicio(evs, tareas) {
  let ini = 0;
  for (let vuelta = 0; vuelta < 200; vuelta++) {
    const est = {}; let rep = [], empezadas = [], corte = -1, perfil = '';
    for (let i = ini; i < evs.length; i++) {
      const e = evs[i];
      if (e.perfil && perfil && e.perfil !== perfil) { corte = i; break; }
      perfil = e.perfil || perfil;
      const q = tareas[e.q];
      if (!q) continue;
      if (e.tipo === '10') {
        const cerca = r => e.ms - r.ms < 3 * DIA && r.q !== e.q;
        empezadas = empezadas.filter(cerca);
        empezadas.push({ ms: e.ms, q: e.q });
        rep = rep.filter(cerca);
        if (est[e.q] === 'done' && !q.restartable) rep.push({ ms: e.ms, q: e.q, i });
        // Alguna suelta la vuelve a dar el juego; en un reinicio se repiten casi todas
        if (rep.length >= 4 && rep.length >= empezadas.length * 0.4) {
          corte = rep[0].i;
          while (corte > ini + 1 && evs[corte - 1].sesion === evs[rep[0].i].sesion) corte--;
          break;
        }
      }
      est[e.q] = NOTA[e.tipo];
    }
    if (corte <= ini) break;
    ini = corte;
  }
  return ini;
}

const soloCompletar = r => r.status.length === 1 && r.status[0] === 'complete';

function calcularEstado(evs, tareas, corr) {
  corr = corr || {};
  const desde = corr.desde ? aMs(corr.desde + ' 00:00:00.000') : null;
  const ini = desde != null ? evs.findIndex(e => e.ms >= desde) : buscarReinicio(evs, tareas);
  const usados = ini < 0 ? [] : evs.slice(ini);
  const inicio = desde != null ? desde : (usados.length ? usados[0].ms : 0);
  const est = {}, raras = {};
  for (const e of usados) {
    if (tareas[e.q]) est[e.q] = { st: NOTA[e.tipo], ms: e.ms, via: 'log' };
    // Las diarias y semanales llevan sufijos distintos y no están en tarkov.dev
    else if (e.suf === 'description') raras[e.q] = { ms: e.ms };
    else delete raras[e.q];
  }
  // Manda lo último: una corrección vale hasta que el juego apunte algo más nuevo
  for (const [q, c] of Object.entries(corr.q || {})) {
    if (!tareas[q] || c.ms < inicio || (est[q] && est[q].ms > c.ms)) continue;
    est[q] = { st: c.st, ms: c.ms, via: 'mano' };
  }
  // Si tienes una misión, sus requisitos están hechos aunque no haya aviso en el log
  const cola = Object.keys(est).filter(q => est[q].st === 'active' || est[q].st === 'done');
  const vistos = new Set(cola);
  while (cola.length) {
    for (const r of tareas[cola.pop()].taskRequirements || []) {
      if (!soloCompletar(r) || !tareas[r.task]) continue;
      if (!est[r.task]) est[r.task] = { st: 'done', ms: 0, via: 'deducida' };
      if (est[r.task].st === 'done' && !vistos.has(r.task)) { vistos.add(r.task); cola.push(r.task); }
    }
  }
  const objHechos = new Set(Object.entries(corr.o || {}).filter(([, ms]) => ms >= inicio).map(([id]) => id));
  return { est, inicio, manual: desde != null, objHechos, raras, ultimo: usados.length ? usados[usados.length - 1].ms : 0 };
}

const COMBATE = new Set(['shoot', 'extract', 'visit', 'mark', 'plantItem', 'plantQuestItem', 'useItem', 'findQuestItem', 'experience']);
const OBJETOS = new Set(['findItem', 'giveItem', 'sellItem']);
const LIBRES = new Set(['shoot', 'extract', 'experience', 'useItem']);

// Dónde se hace un objetivo -> { cat: 'mapa'|'cualquiera'|'objetos'|'sinraid'|'entrega'|'sindatos', mapas }
function ubicar(o, tarea, nombreMapa, listaMapas, texto) {
  const ids = [...(o.maps || []).map(m => m && m.id || m)];
  for (const k of ['zones', 'possibleLocations']) for (const z of o[k] || []) if (z && z.map) ids.push(z.map.id || z.map);
  let mapas = [...new Set(ids.map(nombreMapa).filter(Boolean))];
  if (mapas.length) return { cat: 'mapa', mapas };
  if (o.type === 'giveQuestItem') return { cat: 'entrega', mapas };
  if (OBJETOS.has(o.type)) return { cat: 'objetos', mapas };
  if (COMBATE.has(o.type)) {
    if (tarea.map && nombreMapa(tarea.map)) return { cat: 'mapa', mapas: [nombreMapa(tarea.map)] };
    if (/CheckPoint|LastHero|TeamFight|BlastGang|\bArena\b/.test(texto + tarea.nombre)) return { cat: 'sinraid', mapas };
    // A veces el mapa solo aparece en el texto del objetivo
    mapas = listaMapas.filter(m => texto.includes(m));
    if (mapas.length) return { cat: 'mapa', mapas };
    return { cat: LIBRES.has(o.type) ? 'cualquiera' : 'sindatos', mapas };
  }
  return { cat: 'sinraid', mapas };
}

// ---- Items a guardar ----
const DINERO = new Set(['5449016a4bdc2d6f028b456f', '5696686a4bdc2da3298b456a', '569668774bdc2da2298b4568']);
const idsDe = o => (o.items || (o.item ? [o.item] : [])).map(i => i.id || i);

function requisitoCumplido(r, est) {
  const st = est[r.task]?.st;
  return (r.status.includes('complete') && st === 'done') || (r.status.includes('active') && (st === 'active' || st === 'done')) || (r.status.includes('failed') && st === 'failed');
}

// Cuántas misiones faltan para llegar a cada una: 0 = activa. Sin dato = lejos o desconocido.
function calcularPasos(tareas, est, max) {
  const paso = {};
  const libre = q => { const st = est[q.id]?.st; return !st || st === 'none'; };
  for (const q of Object.values(tareas)) if (est[q.id]?.st === 'active') paso[q.id] = 0;
  for (let n = 1; n <= max; n++) for (const q of Object.values(tareas)) {
    if (paso[q.id] != null || !libre(q)) continue;
    const rs = (q.taskRequirements || []).filter(r => tareas[r.task]);
    // Sin misión previa conocida no se puede saber si está cerca
    if (rs.length && rs.every(r => requisitoCumplido(r, est) || (r.status.includes('complete') && paso[r.task] < n))) paso[q.id] = n;
  }
  return paso;
}

// Una fila por objeto (o grupo de objetos que valen igual), con lo que falta en cada plazo
function calcularItems(tareas, estado, corr, pasa) {
  const { est, inicio } = estado, marcas = (corr && corr.o) || {}, guardado = (corr && corr.items) || {};
  const paso = calcularPasos(tareas, est, 2);
  const mia = Object.keys(est).map(id => est[id].st !== 'none' && tareas[id].factionName).find(f => f && f !== 'Any');
  const filas = {};
  for (const q of Object.values(tareas)) {
    if (mia && q.factionName && q.factionName !== 'Any' && q.factionName !== mia) continue;
    const e = est[q.id];
    if (e && e.st === 'failed' && !q.restartable) continue;
    const grupo = paso[q.id] === 0 ? 'ya' : paso[q.id] ? 'pronto' : 'luego';
    for (const o of q.objectives) {
      if (o.type !== 'giveItem' && o.type !== 'plantItem') continue;
      const ids = idsDe(o).filter(i => !DINERO.has(i)).sort();
      if (!ids.length) continue;
      const k = ids.join() + (o.foundInRaid ? '|F' : '');
      const f = filas[k] ||= { k, ids, fir: !!o.foundInRaid, usos: [], gastado: 0 };
      const n = o.count || 1;
      // El objetivo se puede tachar en la entrega o en su "Encuentra X" gemelo
      const tachado = Math.max(0, ...q.objectives.filter(x => x.id === o.id || (o.type === 'giveItem' && x.type === 'findItem' && idsDe(x).sort().join() === ids.join()))
        .map(x => marcas[x.id] >= inicio ? marcas[x.id] : 0));
      const entregado = tachado || (e && e.st === 'done' ? e.ms : 0);
      if (entregado || (e && e.st === 'done')) {
        // Lo entregado después de apuntarlo ya no lo tienes
        if (guardado[k] && entregado > guardado[k].ms) f.gastado += n;
        continue;
      }
      const igual = f.usos.find(u => u.q === q && u.esconder === (o.type === 'plantItem'));
      if (igual) { igual.n += n; igual.opcional &&= !!o.optional; }
      else if (pasa(q)) f.usos.push({ q, n, grupo, desc: o.description, esconder: o.type === 'plantItem', opcional: !!o.optional });
    }
  }
  const res = [];
  for (const f of Object.values(filas)) {
    if (!f.usos.length) continue;
    const g = guardado[f.k];
    f.tengo = g && g.ms >= inicio ? Math.max(0, g.n - f.gastado) : 0;
    f.total = f.usos.reduce((s, u) => s + u.n, 0);
    f.falta = {};
    let quedan = f.tengo, pedido = 0;
    f.meta = 0;
    for (const p of ['ya', 'pronto', 'luego']) {
      const pide = f.usos.filter(u => u.grupo === p).reduce((s, u) => s + u.n, 0), usa = Math.min(pide, quedan);
      quedan -= usa; f.falta[p] = pide - usa; pedido += pide;
      // La meta es lo que toca ahora, no todo lo que pedirán algún día
      if (!f.meta && f.falta[p]) f.meta = pedido;
    }
    f.grupo = ['ya', 'pronto', 'luego'].find(p => f.falta[p]) || 'listo';
    f.meta ||= f.total;
    const orden = { ya: 0, pronto: 1, luego: 2 };
    f.usos.sort((a, b) => orden[a.grupo] - orden[b.grupo] || a.q.minPlayerLevel - b.q.minPlayerLevel);
    res.push(f);
  }
  return res;
}