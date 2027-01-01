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

// Mapa de misiones que tarkov.dev deja sin él, mirado en la wiki el 1-1-2027. Clave: enlace de la wiki
const MAPA_QUE_FALTA = { A_Healthy_Alternative: '55f2d3fd4bdc2d5f408b4567' }; // Factory

// Dónde se hace un objetivo -> { cat: 'mapa'|'cualquiera'|'objetos'|'sinraid'|'entrega'|'sindatos', mapas }
function ubicar(o, tarea, nombreMapa, listaMapas, texto) {
  const ids = [...(o.maps || []).map(m => m && m.id || m)];
  for (const k of ['zones', 'possibleLocations']) for (const z of o[k] || []) if (z && z.map) ids.push(z.map.id || z.map);
  let mapas = [...new Set(ids.map(nombreMapa).filter(Boolean))];
  if (mapas.length) return { cat: 'mapa', mapas };
  if (o.type === 'giveQuestItem') {
    // A algunas les falta en tarkov.dev el paso de recogerlo: sin esto, una misión de Woods salía en "Sin raid"
    const qi = x => x.questItem && (x.questItem.id || x.questItem);
    if (tarea.objectives.some(x => x.type === 'findQuestItem' && qi(x) === qi(o))) return { cat: 'entrega', mapas };
    const id = tarea.map || MAPA_QUE_FALTA[(tarea.wikiLink || '').split('/wiki/')[1]], m = id && nombreMapa(id.id || id);
    return m ? { cat: 'mapa', mapas: [m] } : { cat: 'sindatos', mapas };
  }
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

// Misiones que el juego da y tarkov.dev todavía no trae en ese modo. Si algún día las añade, manda lo suyo.
// Easy Money - Part 1 de temporada (vista el 30-12-2026): se reconoce por Skier y los tres carteles que entrega.
// Los puntos y el objetivo son los de la misma misión en PvP.
const MISIONES_QUE_FALTAN = {
  'pvp-season': [{
    id: '6a5e9a5e11ef8ccb6404a18b', name: 'Easy Money - Part 1', trader: '58330581ace78e27b8b10cee', map: '56f40101d2720b2a4d8b45d6',
    wikiLink: 'https://escapefromtarkov.fandom.com/wiki/Easy_Money_-_Part_1',
    minPlayerLevel: 10, factionName: 'Any', kappaRequired: false, restartable: false, taskRequirements: [],
    objectives: [{
      id: '6606b709f7ce34bb26221cab', type: 'plantItem', count: 1, optional: false, foundInRaid: false, items: ['675a0288c3102563bd01c9c3'],
      description: 'Coloca el Póster de Bison VS Undertaker en el alojamiento de la base Scav en Customs',
      maps: ['56f40101d2720b2a4d8b45d6'],
      zones: [[203.19, 1.98, -116.58], [206.75, 2.05, -120.2], [192.34, 2.17, -103.75], [187.22, 2.17, -101.97], [206.88, 1.98, -124.64]]
        .map(([x, y, z]) => ({ map: '56f40101d2720b2a4d8b45d6', position: { x, y, z } })),
    }],
  }, {
    // De Jaeger, vista el 1-1-2027: era la única suya activa que no estaba en tarkov.dev. Objetivos de la wiki, que no da coordenadas
    id: '6afff81825e7cd0e1237ebb5', name: 'The Guiding Hand - Failed Retreat', trader: '5c0647fdd443bc2504c2d371', map: '5704e5fad2720bc05b8b4567',
    wikiLink: 'https://escapefromtarkov.fandom.com/wiki/The_Guiding_Hand_-_Failed_Retreat',
    minPlayerLevel: 0, factionName: 'Any', kappaRequired: false, restartable: false, taskRequirements: [],
    objectives: ['la zona de tránsito a Woods', 'el primer barracón de la guardia', 'el segundo barracón de la guardia'].map((sitio, i) => ({
      id: '6afff81825e7cd0e1237ebb5-' + (i + 1), type: 'visit', count: 1, optional: false, description: `Investiga ${sitio} en Reserve`,
      maps: ['5704e5fad2720bc05b8b4567'],
    })),
  }, ...misionesUntar()],
};

// Temporada 2 (UNTAR Control) y su cadena de invierno, vistas el 1-1-2027. El log no da el nombre: se dedujo por
// trader, orden y recompensas, y lo que piden sale de la wiki y de otras guías, no del juego.
// Si un objetivo acepta muchos objetos distintos se dice en el texto y "items" va vacío.
function misionesUntar() {
  const PK = '5935c25fb3acc3127c3d8cd9', PRAPOR = '54cb50c76803fa8b248b4571', THERAPIST = '54cb57776803fa99248b456e', RAGMAN = '5ac3b934156ae10c4430e83c', JAEGER = '5c0647fdd443bc2504c2d371';
  const CUSTOMS = '56f40101d2720b2a4d8b45d6', INTERCHANGE = '5714dbc024597771384a510d';
  const PAZ = '6b13e179f59dfc4a9f698e8d', INDESEABLES = '6b29706ff23873d6d60fadc4';
  const m = (id, name, trader, previa, pagina, objetivos) => ({
    id, name, trader, wikiLink: pagina ? 'https://escapefromtarkov.fandom.com/wiki/' + pagina : '',
    minPlayerLevel: 0, factionName: 'Any', kappaRequired: false, restartable: false,
    taskRequirements: previa ? [{ task: previa, status: ['complete'] }] : [],
    objectives: objetivos.map(([type, description, count, mas], i) => ({ id: `${id}-${i + 1}`, type, description, count, optional: false, foundInRaid: false, items: [], maps: [], ...mas })),
  });
  return [
    m(PAZ, 'Peace Begins with Me', PK, '', 'Peace_Begins_with_Me', [
      ['shoot', 'Elimina Scavs en Ground Zero, Interchange, Streets of Tarkov, Customs, Woods, Shoreline o Lighthouse, sin atacar a soldados UNTAR', 5]]),
    m('6b13ebdbf644adbfe16e57c1', 'Lay the Cable', PK, PAZ, 'Lay_the_Cable', [
      ['plantItem', 'Esconde objetos de energía (pilas, baterías…) en los puestos de la ONU de Customs, sin atacar a soldados UNTAR', 2, { maps: [CUSTOMS] }],
      ['plantItem', 'Esconde objetos de energía (pilas, baterías…) en los puestos de la ONU de Interchange, sin atacar a soldados UNTAR', 2, { maps: [INTERCHANGE] }]]),
    // La menos segura: se la reconoce solo por ser de Peacekeeper y empezar con el personaje
    m('6b082d8218435408c90b9684', 'Reshaping the Market', PK, '', 'Reshaping_the_Market', [
      ['giveItem', 'Misión comunitaria: entrega bidones de combustible llenos', 1]]),
    m(INDESEABLES, 'Undesirable Elements', PK, PAZ, 'Undesirable_Elements', [
      ['shoot', 'Elimina Scavs con armas de calibre 5.56x45', 30]]),
    m('6b2a19f833ebb1d9dee77c13', 'A Package for Good People', PK, INDESEABLES, 'A_Package_for_Good_People', [
      ['giveItem', 'Entrega un HK G36 con mira Walther MRS, empuñadura Magpul RVG negra, adaptador Hybrid 46 Direct Thread y silenciador Hybrid 46', 1, { items: ['623063e994fc3f7b302a9696'] }],
      ['giveItem', 'Entrega el casco UNTAR', 1, { items: ['5aa7d03ae5b5b00016327db5'] }],
      ['giveItem', 'Entrega el chaleco MF-UNTAR', 1, { items: ['5ab8e4ed86f7742d8e50c7fa'] }]]),
    m('6b2a19f833ebb1d9dee77c1b', 'Supply Disruptions', PRAPOR, INDESEABLES, 'Supply_Disruptions', [
      ['giveItem', 'Entrega cajas de munición de 5.45x39, 7.62x39 o 7.62x54R', 5]]),
    m('6b2a19f833ebb1d9dee77c22', 'Empty Shelves', THERAPIST, INDESEABLES, 'Empty_Shelves', [
      ['giveItem', 'Entrega medicinas o suministros médicos. No valen los estimulantes', 10, { foundInRaid: true }]]),
    // Hay otra "Shortage", de Therapist
    m('6b2a19f833ebb1d9dee77c29', 'Shortage (invierno)', RAGMAN, INDESEABLES, '', [
      ['giveItem', 'Entrega mochilas de cualquier tipo', 7, { foundInRaid: true }]]),
    m('6b2a19f833ebb1d9dee77c30', 'Winter Stockpile', JAEGER, INDESEABLES, 'Winter_Stockpile', [
      ['giveItem', 'Entrega latas de comida', 5, { foundInRaid: true }]]),
  ];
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
// ---- Qué llevar a la raid ----
// Llaves que tarkov.dev tiene mal o no tiene, revisadas con la wiki el 30-12-2026. Clave: id del objetivo
const LLAVES_CORREGIDAS = {
  '5979ef7986f77431307dc514': [['593aa4be86f77457f56379f8']], // Golden Swag: habitación 303
  '5b478f6886f774464201225a': [], // Vitamins: contenedor de Factory, sin llave
  '6a5a9710671cbfe928bbfde2': [['63a39fc0af870e651d58e6ae']], // Debtor
  '6a6070549ba7daf0a3ca7ae9': [['5efde6b4f5448336730dbd61']], // Health Care Privacy - Part 6: sala de Sanitar
  '67dbdd4d6a2e4b8e002b647d': [['679b9716597ba2ed120c3d3f']], // Hidden Layer
  '67dbe0f532ff08bfa13237a8': [['679b9716597ba2ed120c3d3f']], // Offensive Reconnaissance
  '6afff81825e7cd0e1237ed83': [['5a0eb6ac86f7743124037a28']], // No One Walks Away from This Business
  // To the Light - The Other Side: en Reserve y Streets vale cualquiera de las marcadas
  '6a882691ba99684bb7ee794f': [['5d80c60f86f77440373c4ece', '5ede7a8229445733cb4c18e2', '5d80c62a86f7744036212b3f']],
  '6a8826a6bf5264603897739a': [['63a3a93f8a56922e82001f5d', '64ccc25f95763a1ae376e447']],
  '6a8826b7496918fb7c186c54': [['5780cf7f2459777de4559322']],
};
// Un objetivo -> [{ tipo: 'usar'|'llave'|'mision'|'equipo', ids, n }]. En "ids" vale cualquiera de ellos.
function necesidades(o) {
  const v = [], id = i => i && i.id || i;
  if (o.type === 'plantItem' && idsDe(o).length) v.push({ tipo: 'usar', ids: idsDe(o), n: o.count || 1 });
  if (o.type === 'mark' && o.markerItem) v.push({ tipo: 'usar', ids: [id(o.markerItem)], n: o.count || 1 });
  if (o.type === 'useItem' && o.useAny?.length) v.push({ tipo: 'usar', ids: o.useAny.map(id), n: o.count || 1 });
  if (o.type === 'plantQuestItem' && o.questItem) v.push({ tipo: 'mision', ids: [id(o.questItem)], n: 1 });
  // Cada grupo de llaves hace falta; dentro de un grupo vale cualquiera
  for (const g of LLAVES_CORREGIDAS[o.id] || o.requiredKeys || []) if (g?.length) v.push({ tipo: 'llave', ids: g.map(id), n: 1 });
  // tarkov.dev no distingue bien "todo esto" de "algo de esto": lo aclara el texto del objetivo
  if (['usingWeapon', 'usingWeaponMods', 'wearing', 'notWearing'].some(k => (o[k] || []).flat().length)) v.push({ tipo: 'equipo', ids: [], n: 1 });
  return v;
}

// Junta lo de varios objetivos: lo que se gasta se suma, las llaves no
function juntarLlevar(pares) {
  const m = {};
  for (const { q, o } of pares) for (const x of o.llevar) {
    const k = x.tipo === 'equipo' ? 'equipo|' + o.id : x.tipo + '|' + [...x.ids].sort().join();
    const e = m[k] ||= { ...x, n: 0, qs: new Set(), texto: o.d, opcional: true };
    e.n = x.tipo === 'usar' ? e.n + x.n : 1;
    e.qs.add(q); e.opcional &&= !!o.opcional;
  }
  const orden = { usar: 0, mision: 1, llave: 2, equipo: 3 };
  return Object.values(m).sort((a, b) => orden[a.tipo] - orden[b.tipo] || b.n - a.n);
}