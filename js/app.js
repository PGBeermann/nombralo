/* Interfaz de Nómbralo */
{
const $ = s => document.querySelector(s), V = $('#vista'), CLAVE = 'nombralo.v1';
const I = (d, x = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" ${x}>${d}</svg>`;
const IC = { casa:I('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'), libro:I('<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>'), tabla:I('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>'),
  ion:I('<circle cx="12" cy="12" r="8.5"/><path d="M8 12h8"/>'), lapiz:I('<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>'), atras:I('<path d="M15 5l-7 7 7 7"/>'), sig:I('<path d="M9 5l7 7-7 7"/>'), x:I('<path d="M6 6l12 12M18 6L6 18"/>'),
  mic:I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'), oir:I('<path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 010 6M18.500 6.500a8 8 0 010 11"/>'), mudo:I('<path d="M4 10v4h4l5 4V6L8 10zM16 10l5 5M21 10l-5 5"/>'),
  ok:I('<path d="M5 12.500l4.500 4.500L19 7"/>'), foco:I('<path d="M9 18h6M10 21h4M8.500 15a6.500 6.500 0 117 0V16h-7z"/>'), salir:I('<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9.5"/>'), info:I('<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8v.01"/>') };

let E = { items:{}, rec:{}, total:0, bien:0, racha:0, mejor:0, son:true, lec:{}, cfg:{ tipo:'comp', fams:['oxmet','hidrox','salbin'], dir:'nombre', sis:'todos', n:10 }, ses:null };
try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (g) E = { ...E, ...g, cfg:{ ...E.cfg, ...g.cfg } }; } catch {}
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch {} };
const fam = id => FAMILIAS.find(f => f.id === id);
const col = f => f ? `--c:${f.c};--t:${f.tx || '#fff'}` : '';
const domina = it => { const s = E.items[it.id]; return s && s.o >= Math.max(1, s.b); };
const avance = l => l.length ? Math.round(100 * l.filter(domina).length / l.length) : 0;
const deFam = id => COMP.filter(c => c.fam === id);
let tAviso; const aviso = t => { $('#aviso').innerHTML = ''; const d = document.createElement('div'); d.textContent = t; $('#aviso').append(d); clearTimeout(tAviso); tAviso = setTimeout(() => d.remove(), 5200); };
/* El navegador solo deja que la aplicación se cierre sola si no acumuló historial. Por eso, instalada o en el teléfono,
   se navega sin agregar entradas, y el botón Atrás de Android se atiende con CloseWatcher. */
const SIN_HIST = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true || ('CloseWatcher' in window && matchMedia('(pointer: coarse)').matches);
let pila = [], vigia = null;
const aqui = () => decodeURIComponent(location.hash.slice(1)) || 'inicio';
const ir = h => {
  if (location.hash === '#' + h) return pintar();
  if (!SIN_HIST) { location.hash = h; return; }
  if (h === 'inicio') pila = []; else pila.push(aqui());
  history.replaceState(null, '', '#' + h); pintar(); vigilar();
};
const vigilar = () => {
  if (!SIN_HIST || !('CloseWatcher' in window)) return;
  if (aqui() === 'inicio' && $('#hoja').hidden) { if (vigia) { vigia.onclose = null; vigia.destroy(); vigia = null; } return; }
  if (!vigia) { vigia = new CloseWatcher(); vigia.onclose = () => { vigia = null; if (!$('#hoja').hidden) cerrar(); else { history.replaceState(null, '', '#' + (pila.pop() || 'inicio')); pintar(); } vigilar(); }; }
};

/* ---------- piezas ---------- */
const cab = (t, d, o = {}) => `<header class="cab" style="${o.e || ''}">${o.v ? `<div class="fila"><button class="ic" data-ir="${o.v}" aria-label="Volver">${IC.atras}</button>${o.der || ''}</div>` : ''}<h1>${t}</h1>${d ? `<p>${d}</p>` : ''}${o.x || ''}</header>`;
function nombres(it, conF = true) {
  const g = []; visibles(it).forEach(n => { const y = g.find(x => x.t === n.t); y ? y.l.push(etiqueta(n)) : g.push({ t:n.t, l:[etiqueta(n)] }); });
  return `<div class="noms">${conF ? `<div class="cx">${it.h}</div>` : ''}${g.map(x => `<div><span>${x.l.join(' · ')}</span><b>${cap(x.t)}</b></div>`).join('')}</div>`;
}
function balanza(it) {
  if (!it.c) return ''; const { c, a, nc, na } = it, T = nc * c.q;
  const fila = (k, n, x, s) => `<div class="${k}">${Array(n).fill(`<span style="flex:${x.q}"><b>${ionx(x, s)}</b></span>`).join('')}</div>`;
  return `<div class="bal ${nc + na > 5 ? 'mini' : ''}" role="img" aria-label="${nc} cationes y ${na} aniones equilibran sus cargas">${fila('mas', nc, c, '+')}${fila('menos', na, a, '−')}<p>Cargas positivas: ${T}. Cargas negativas: ${T}. Suma: 0.</p></div>`;
}
const pasos = p => `<ol class="pasos">${p.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
const explica = it => `<div class="expl">${balanza(it)}${pasos(it.pasos)}</div>`;

/* ---------- vistas ---------- */
let destacado = COMP.find(c => c.f === 'CuSO4·5H2O'), abierto = false;
const FRASCO = `<svg viewBox="0 0 320 300" aria-hidden="true"><defs><linearGradient id="v" x2="1"><stop stop-color="#cfe6ff"/><stop offset=".5" stop-color="#f3faff"/><stop offset="1" stop-color="#9cc6f5"/></linearGradient><linearGradient id="q" x2="1" y2="1"><stop stop-color="#37a0ff"/><stop offset="1" stop-color="#0a3f98"/></linearGradient><clipPath id="k"><path d="M128 62h64v22c0 14 58 20 58 58v124a20 20 0 01-20 20H90a20 20 0 01-20-20V142c0-38 58-44 58-58z"/></clipPath></defs>
<ellipse cx="170" cy="287" rx="140" ry="10" fill="#063a8c"/><g clip-path="url(#k)"><path fill="url(#v)" d="M60 50h200v240H60z"/><path fill="#1f7fe8" d="M60 190l24-18 28 14 30-22 34 20 30-16 26 16 30-8v120H60z"/><path fill="url(#q)" d="M60 226l34-22 40 20 38-20 44 22 46-18v90H60z"/><path fill="#7cc2ff" d="M94 204l40 20-22 14zM172 204l44 22-30 10z"/><path fill="#fff" opacity=".55" d="M80 140q4-24 28-34v170H80z"/></g>
<path fill="#161a20" d="M118 18h84a8 8 0 018 8v32a8 8 0 01-8 8h-84a8 8 0 01-8-8V26a8 8 0 018-8z"/><path fill="#fff" opacity=".18" d="M122 24h8v36h-8zM138 24h5v36h-5zM151 24h5v36h-5zM164 24h5v36h-5zM177 24h5v36h-5zM190 24h5v36h-5z"/>
<path fill="#2b8df0" d="M20 286l8-34 24-12 14 20-4 26z"/><path fill="#8ccaff" d="M28 252l24-12-6 22z"/><path fill="#0a3f98" d="M46 262l6-22 14 20-4 26H42z"/><path fill="#2b8df0" d="M262 286l-4-22 20-16 22 14 2 24z"/><path fill="#8ccaff" d="M258 264l20-16 2 20z"/><path fill="#0a3f98" d="M280 268l-2-20 22 14 2 24h-20z"/></svg>`;
let instalar = null; const enApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone;

const VISTAS = {
  inicio() {
    const f = fam(destacado.fam), pct = E.total ? Math.round(100 * E.bien / E.total) + ' %' : '–';
    return `<section class="hero"><div class="top"><div><h1>Nómbralo</h1><p>Nomenclatura química inorgánica, paso a paso.</p></div><button class="ic" data-a="son" aria-label="${E.son ? 'Silenciar' : 'Activar'} sonido">${E.son ? IC.oir : IC.mudo}</button><button class="ic" data-ir="ayuda" aria-label="Ayuda y referencias">${IC.info}</button></div><button class="salir-app" data-a="salirApp">${IC.salir}Salir</button>
    <button class="frasco" data-a="frasco" style="${col(f)}" aria-label="Ver el nombre del compuesto">${FRASCO}<span class="etq"><i></i><b style="${destacado.f.length > 10 ? 'font-size:19px' : destacado.f.length > 7 ? 'font-size:22px' : ''}">${destacado.h}</b><span>${abierto ? principal(destacado) : 'Toca para ver su nombre'}</span></span></button>
    <button class="b p w" data-ir="${E.ses ? 'sesion' : 'practicar'}">${IC.lapiz}${E.ses ? 'Continuar la práctica' : 'Practicar'}</button></section>
    <section class="cifras"><div><b>${E.bien}</b><span>aciertos</span></div><div><b>${pct}</b><span>precisión</span></div><div><b>${E.mejor}</b><span>mejor racha</span></div></section>
    ${instalar ? `<section class="sec"><button class="b a w" data-a="instalar">Instalar en este dispositivo</button></section>` : ''}
    <section class="sec"><h2>Familias de compuestos</h2><div class="fams">${FAMILIAS.map(f => { const p = avance(deFam(f.id)); return `<a class="fam" href="#leccion-${f.id}" style="${col(f)}"><b>${fx(f.ej)}</b><span>${f.n}</span><div class="bar" role="img" aria-label="Dominio ${p} %"><i style="width:${p}%"></i></div></a>`; }).join('')}</div></section><div class="fin"></div>`;
  },
  aprender() {
    const L = id => { const l = LECCIONES[id]; return `<a class="fi" href="#leccion-${id}" style="${col(l)}"><i class="m" style="font-style:normal">${E.lec[id] ? IC.ok : l.s.length}</i><div><h3>${l.n}</h3><span>${l.d}</span></div>${IC.sig}</a>`; };
    return cab('Aprender', 'Empieza por las bases y luego elige una familia.') +
    `<section class="sec"><h2>Bases</h2><div class="lista">${BASES.map(L).join('')}</div></section>
    <section class="sec"><h2>Laboratorio</h2><a class="fi" href="#laboratorio" style="--c:var(--am);--t:#161a20"><i class="m">${IC.ion}</i><div><h3>Construye una fórmula</h3><span>Combina iones y mira cómo se equilibran</span></div>${IC.sig}</a></section>
    <section class="sec"><h2>Familias</h2><div class="lista">${FAMILIAS.map(f => L(f.id)).join('')}</div></section><div class="fin"></div>`;
  },
  elementos() {
    const q = sinTilde(busca.toLowerCase().trim()), l = ELS.filter(x => (!filtro || x.e.t === filtro) && (!q || sinTilde(x.e.n).startsWith(q) || x.f.toLowerCase() === q || x.e.alt.some(a => a.startsWith(q))));
    return cab('Elementos', `${ELS.length} elementos que más aparecen en las fórmulas.`, { x:`<button class="b p w" style="margin-top:14px" data-rapido="el">${IC.lapiz}Practicar símbolos</button>` }) +
    `<div class="busca"><input type="search" id="busca" placeholder="Buscar por nombre o símbolo" aria-label="Buscar elemento" value="${esc(busca)}" autocomplete="off"></div>
    <div class="chips">${[['','Todos'], ...Object.entries(TIPOS)].map(([k, n]) => `<button class="ch" data-filtro="${k}" aria-pressed="${filtro === k}">${n}</button>`).join('')}</div>
    <div class="els" id="els">${tarjetasEl(l)}</div>`;
  },
  iones() {
    const cat = vIon === 'cat', T = cat ? CATS : ANS;
    const fila = x => `<div class="ion"><b>${x.h}</b><span>${x.nom[0].t}${x.nom[1] && !x.nom[1].o ? `<span>${x.nom.filter((n, i) => i && n.s === 'trad' && (!cat || 1)).map(n => n.t).join(', ')}</span>` : x.x.ac ? `<span>del ácido ${x.x.ac}</span>` : ''}</span><button class="oir" data-decir="${esc(x.nom[0].t)}" aria-label="Escuchar ${esc(x.nom[0].t)}">${IC.oir}</button></div>`;
    let c = '';
    if (vIon === 'regla') c = `<div class="lec" style="flex:none!important"><h2>Del ácido al anión</h2><dl class="cmp"><dt>-hídrico</dt><dd>→ <b>-uro</b>: clorhídrico, cloruro</dd><dt>-oso</dt><dd>→ <b>-ito</b>: nitroso, nitrito</dd><dt>-ico</dt><dd>→ <b>-ato</b>: nítrico, nitrato</dd></dl>
      <h2>La escalera de los oxoaniones</h2><p>Con el mismo elemento central, el prefijo y la terminación dicen si hay más o menos oxígeno.</p><dl class="esc">${['ClO4','ClO3','ClO2','ClO'].map(k => `<dt>${ionx(ANIONES[k], '−')}</dt><dd><b>${ANIONES[k].n}</b></dd>`).join('')}</dl>
      <h2>Cada H⁺ resta una carga</h2><p>CO<sub>3</sub><sup>2−</sup> + H<sup>+</sup> → HCO<sub>3</sub><sup>−</sup>: carbonato pasa a hidrogenocarbonato.</p></div>`;
    else if (cat) c = [['Con una sola carga','Sin número romano.', x => !x.x.r],['Con varias cargas','En Stock, el número romano indica cuál.', x => x.x.r]].map(([t, d, f]) => `<div class="grupo"><h2>${t}</h2><p>${d}</p></div><div class="ions">${T.filter(f).map(fila).join('')}</div>`).join('');
    else c = Object.entries(GRUPOS_ANION).map(([g, [t, d]]) => `<div class="grupo"><h2>${t}</h2><p>${d}</p></div><div class="ions">${T.filter(x => x.x.g === g).map(fila).join('')}</div>`).join('');
    return cab('Iones', 'Si dominas los aniones, dominas las sales.', { x:`<button class="b p w" style="margin-top:14px" data-rapido="${cat ? 'cat' : 'ion'}">${IC.lapiz}Practicar ${cat ? 'cationes' : 'aniones'}</button>` }) +
      `<div class="camp"><div class="seg">${[['an','Aniones'],['cat','Cationes'],['regla','Reglas']].map(([k, n]) => `<button data-ion="${k}" aria-pressed="${vIon === k}">${n}</button>`).join('')}</div></div>${c}<div class="fin"></div>`;
  },
  practicar() {
    const c = E.cfg, seg = (k, o) => `<div class="seg">${o.map(([v, n]) => `<button data-cfg="${k}" data-v="${v}" aria-pressed="${String(c[k]) === String(v)}">${n}</button>`).join('')}</div>`, n = mazo(c).length;
    return cab('Practicar', 'Ejercicios al azar. Responde escribiendo o hablando.') +
    (E.ses ? `<div class="camp"><button class="b a w" data-ir="sesion">Continuar la práctica pendiente</button></div>` : '') +
    `<div class="camp"><h3>¿Qué quieres practicar?</h3>${seg('tipo', [['comp','Compuestos'],['el','Elementos'],['ion','Aniones'],['cat','Cationes']])}</div>
    ${c.tipo === 'comp' ? `<div class="camp"><h3>Familias</h3><div class="fch">${FAMILIAS.map(f => `<button data-fam="${f.id}" style="${col(f)}" aria-pressed="${c.fams.includes(f.id)}">${f.n}</button>`).join('')}</div><button class="ch" style="margin-top:9px" data-a="todas">${c.fams.length === FAMILIAS.length ? 'Quitar todas' : 'Elegir todas'}</button></div>` : ''}
    ${c.tipo === 'comp' || c.tipo === 'el' ? `<div class="camp"><h3>Tipo de ejercicio</h3>${seg('dir', c.tipo === 'el' ? [['nombre','Símbolo a nombre'],['formula','Nombre a símbolo']] : [['nombre','Fórmula a nombre'],['formula','Nombre a fórmula']])}</div>` : ''}
    ${c.tipo === 'comp' ? `<div class="camp"><h3>Nomenclatura</h3>${seg('sis', [['todos','Cualquiera'],['stock','Stock'],['sist','Sistemática'],['trad','Tradicional']]).replace('class="seg"', 'class="seg" style="font-size:14px;letter-spacing:-.02em"')}</div>` : ''}
    <div class="camp"><h3>Cantidad de ejercicios</h3>${seg('n', [[5,'5'],[10,'10'],[20,'20'],[0,'Sin límite']])}</div>
    <p class="nota pad" style="padding-bottom:6px">${n ? `${n} posibles en esta selección.` : 'No hay ejercicios con esta selección. Elige al menos una familia u otra nomenclatura.'}</p>
    <div class="pie"><button class="b p" data-a="empezar" ${n ? '' : 'disabled style="opacity:.45"'}>Empezar</button></div>`;
  },
  sesion() {
    const s = E.ses; if (!s) { return VISTAS.practicar(); }
    const it = TODO.get(s.id), f = it.k === 'comp' ? fam(it.fam) : null, inv = s.dir === 'formula', i = s.hist.length + (s.hecho ? 0 : 1);
    const que = inv ? (it.k === 'el' ? 'Escribe el símbolo de' : 'Escribe la fórmula de') : it.k === 'el' ? '¿Qué elemento es?' : it.k === 'ion' ? '¿Cómo se llama este ion?' : s.cfg.sis === 'todos' ? '¿Cómo se llama este compuesto?' : `Nómbralo en nomenclatura ${SIS[s.cfg.sis].toLowerCase()}`;
    const L = it.f.length, r = s.fb;
    return `<div class="ses"><div class="sest"><button class="ic" data-a="salir" aria-label="Salir de la práctica">${IC.x}</button><div class="bar"><i style="width:${s.cfg.n ? 100 * s.hist.length / s.cfg.n : 100}%"></i></div><span>${s.cfg.n ? `${i}/${s.cfg.n}` : i}</span></div>
    <div class="carta" style="${col(f)}"><p>${que}</p><div class="f ${inv ? 'n' : L > 11 ? 'xl' : L > 7 ? 'l' : ''}">${inv ? cap(s.nom) + (it.f.match(/\((ac|g)\)$/)?.[0] || '') : it.h}</div>${f && s.hecho ? `<p>${f.n}</p>` : ''}</div>
    <div class="resp">${s.hecho ? '' : `<form id="form" class="ent"><input type="text" id="resp" value="${esc(s.txt || '')}" placeholder="${inv ? 'Por ejemplo: Ca(OH)2' : 'Escribe el nombre'}" aria-label="Tu respuesta" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done">${inv ? '' : `<button type="button" class="mic" id="mic" data-a="mic" aria-label="Responder con voz">${IC.mic}</button>`}</form>
      ${inv ? `<div class="prev" id="prev">${s.txt ? fx(esc(limpiaF(s.txt))) : ''}</div>` : `<div class="prev" id="oido" hidden></div>`}
      ${it.k === 'el' || (it.k === 'ion' && it.x.g) ? '' : `<div class="tec">${(inv ? ['(',')','2','3','4','·'] : ['(I)','(II)','(III)','(IV)','(VI)']).map(x => `<button data-tec="${x}">${x}</button>`).join('')}</div>`}`}
      <div id="fb" aria-live="assertive">${r ? `<div class="fb ${r.c}"><h2>${r.c === 'ok' ? IC.ok : r.c === 'no' ? IC.x : IC.foco}${r.t}</h2>${r.m ? `<p>${r.m}</p>` : ''}</div>` : ''}</div>
      ${s.hecho ? nombres(it, inv || it.k !== 'comp') + `<h3>Por qué</h3>` + (it.k === 'comp' ? explica(it) : pasos(it.pasos)) : `<div class="dos"><button class="b" data-a="pista">${IC.foco}Pista</button><button class="b p" data-a="comprobar">Comprobar</button></div>`}</div>
    ${s.hecho ? `<div class="pie"><button class="b x" data-decir="${esc(principal(it, s.cfg.sis))}" aria-label="Escuchar el nombre">${IC.oir}</button><button class="b p" data-a="siguiente">${s.cfg.n && s.hist.length >= s.cfg.n ? 'Ver resultado' : 'Siguiente'}</button></div>` : ''}</div>`;
  },
  resultado() {
    const r = E.fin; if (!r) return VISTAS.practicar();
    const a = r.hist.filter(h => h.r === 2).length, b = r.hist.filter(h => h.r === 1).length, n = r.hist.length, mal = r.hist.filter(h => h.r < 2), p = a / n;
    return `<header class="cab" style="text-align:center;padding-bottom:26px"><p style="margin:14px 0 4px">${p === 1 ? 'Sin un solo error' : p >= .7 ? 'Vas muy bien' : p >= .4 ? 'Buen avance' : 'Repasa la lección y vuelve a intentarlo'}</p><div class="nota10">${a}<span> de ${n}</span></div><p>correctas al primer intento${b ? ` y ${b} al segundo` : ''}</p></header>
    <section class="sec">${mal.length ? `<h2>Para repasar</h2><div class="lista">${mal.map(h => { const it = TODO.get(h.id); return `<button class="fi" data-ficha="${esc(it.id)}"><b style="font-size:19px;color:var(--enl);min-width:84px;white-space:nowrap">${it.h}</b><div>${principal(it, r.cfg.sis)}</div></button>`; }).join('')}</div>` : '<p>Prueba ahora con más familias o con el modo de nombre a fórmula.</p>'}</section><div class="fin"></div>
    <div class="pie">${mal.length ? '<button class="b" data-a="repasar">Repasar errores</button>' : '<button class="b" data-ir="inicio">Inicio</button>'}<button class="b p" data-a="otra">Otra ronda</button></div>`;
  },
  laboratorio() {
    const it = ionico(lab.c, lab.a, 'lab'); it.h = fx(it.f); it.pasos = pasosIonico(it);
    const op = (o, v, s) => Object.entries(o).map(([k, x]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${txtIon(x, s)}  ${x.n}${x.r ? `(${x.r})` : ''}</option>`).join('');
    return cab('Laboratorio', 'Elige un catión y un anión.', { v:'aprender' }) + `<div class="lec"><label><h3>Catión (+)</h3><select id="labc">${op(CATIONES, lab.c, '⁺')}</select></label><label><h3>Anión (−)</h3><select id="laba">${op(ANIONES, lab.a, '⁻')}</select></label>
      <p class="gf" style="margin:0">${it.h}</p>${balanza(it)}${nombres(it, false)}<button class="b" data-a="azar">Combinar al azar</button><h2>Cómo se construye</h2>${pasos(it.pasos)}<p class="nota">El laboratorio solo combina cargas: algunas de estas sustancias no son estables o no se conocen.</p></div>`;
  },
  ayuda() {
    return cab('Ayuda y referencias', '', { v:'inicio' }) + `<div class="lec"><h2>Cómo usar la aplicación</h2>${pasos(['En <b>Aprender</b>, estudia las bases y una familia.','En <b>Elementos</b> e <b>Iones</b>, memoriza símbolos, nombres y cargas.','En <b>Practicar</b>, elige familias y responde. Tienes dos intentos por ejercicio.','Revisa la explicación después de cada respuesta.'])}
    <h2>Responder con voz</h2><p>Toca el micrófono y di el nombre completo. El número romano se dice como número: «cloruro de hierro <b>tres</b>».</p><p>El dictado necesita permiso de micrófono e internet, y funciona mejor en Chrome (Android y computadora) y Safari (iPhone). El navegador puede enviar el audio a su proveedor para transcribirlo; esta aplicación no lo guarda.</p>
    <h2>Instalar</h2><p><b>Android:</b> menú de Chrome, «Instalar aplicación».<br><b>iPhone:</b> en Safari, Compartir, «Agregar a inicio».</p>
    <h2>Criterios de nomenclatura</h2><p>Se aceptan los nombres Stock, sistemáticos y tradicionales. La IUPAC no recomienda formas como «férrico» o «anhídrido»; se incluyen porque todavía se encuentran en libros y etiquetas.</p>
    <h2>Referencias</h2><ul style="padding-left:20px"><li>Connelly, N. G., Damhus, T., Hartshorn, R. M. y Hutton, A. T. (2005). <i>Nomenclature of Inorganic Chemistry: IUPAC Recommendations 2005</i>. RSC Publishing. ISBN 0-85404-438-8.</li><li>Ciriano, M. A. y Román Polo, P. (trads.) (2007). <i>Nomenclatura de química inorgánica: recomendaciones de la IUPAC de 2005</i>. Prensas Universitarias de Zaragoza. ISBN 978-84-7733-905-2.</li><li>Hartshorn, R. M., Hellwich, K.-H., Yerin, A., Damhus, T. y Hutton, A. T. (2015). Brief guide to the nomenclature of inorganic chemistry. <i>Pure and Applied Chemistry, 87</i>(9-10), 1039–1049. <a href="https://doi.org/10.1515/pac-2014-0718" target="_blank" rel="noopener">doi.org/10.1515/pac-2014-0718</a></li></ul>
    <h2>Tu progreso</h2><p>Se guarda solo en este dispositivo.</p><button class="b" data-a="borrar">Borrar mi progreso</button></div>`;
  }
};
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'; const txtIon = (x, s) => x.f.replace(/\d/g, d => SUBN[d]) + (x.q > 1 ? SUP[x.q] : '') + s;
let busca = '', filtro = '', vIon = 'an', lab = { c:'Fe3', a:'SO4' }, lam = 0, barajadas = {};
const CT = { nm:'#46505c', hal:'#00705f', gn:'#5b4a9e', alc:'#c41f4b', alt:'#a8391a', met:'#0b5ad0', pm:'#1779a8', sm:'#8a1455' };
const tarjetasEl = l => l.map(x => `<button class="el" style="--c:${CT[x.e.t]}" data-ficha="${x.id}"><i>${x.e.z}</i><b>${x.f}</b><span>${x.e.n}</span></button>`).join('') || '<p style="grid-column:1/-1">Ningún elemento coincide con la búsqueda.</p>';

function leccion(id) {
  const l = LECCIONES[id]; if (!l) return VISTAS.aprender();
  lam = Math.max(0, Math.min(lam, l.s.length - 1)); const s = l.s[lam], ult = lam === l.s.length - 1; let c = '';
  if (ult && !E.lec[id]) { E.lec[id] = 1; guardar(); }
  if (s.ej) { const it = TODO.get(s.ej); c += `<p class="gf">${it.h}</p>${explica(it)}<p class="gn">${cap(principal(it))}</p>`; }
  if (s.p && !s.tabla) c = s.ej ? s.p + c : s.p + c;
  if (s.tabla) c += s.tabla.map(f => nombres(TODO.get(f))).join('') + (s.p || '');
  if (s.err) c = `<div class="err">${s.err.map(([m, b, x]) => `<div><s>${m}</s><b>${b}</b><span>${x}</span></div>`).join('')}</div>` + (s.p || '');
  if (s.q) { const k = id + lam, o = barajadas[k] ||= s.q.op.map((t, i) => ({ t, i })).sort(() => Math.random() - .5); c += `<p style="font-size:18px">${s.q.t}</p><div class="ops">${o.map(x => `<button data-op="${x.i}">${x.t}</button>`).join('')}</div><div id="opx" aria-live="polite"></div>`; }
  const vuelve = l.fam ? `<button class="ic der" data-familia="${id}" aria-label="Ver todos los compuestos">${IC.tabla}</button>` : '';
  return `<header class="cab" style="${col(l)};padding-bottom:16px"><div class="fila"><button class="ic" data-ir="aprender" aria-label="Volver a las lecciones">${IC.atras}</button><b>${l.n}</b><button class="ic der" style="margin-left:auto" data-a="leer" aria-label="Escuchar esta lámina">${IC.oir}</button>${vuelve.replace(' der"', '"')}</div><h1 style="font-size:27px">${s.h}</h1><div class="puntos" role="img" aria-label="Lámina ${lam + 1} de ${l.s.length}">${l.s.map((_, i) => `<i class="${i <= lam ? 'on' : ''}"></i>`).join('')}</div></header>
  <article class="lec" id="lam">${c}</article><div class="pie"><button class="b" data-lam="-1" ${lam ? '' : 'disabled style="opacity:.4"'}>Anterior</button>${ult ? `<button class="b p" ${l.fam ? `data-rapido="fam:${id}"` : 'data-ir="aprender"'}>${l.fam ? 'Practicar' : 'Terminar'}</button>` : `<button class="b p" data-lam="1">Siguiente</button>`}</div>`;
}

/* ---------- hoja inferior ---------- */
let foco = null;
function hoja(html) { foco = document.activeElement; $('#hojaC').innerHTML = html; $('#hoja').hidden = false; $('#hojaC').scrollTop = 0; $('#hojaC').focus(); vigilar(); }
function cerrar() { if ($('#hoja').hidden) return; $('#hoja').hidden = true; Voz.callar(); foco?.focus?.(); vigilar(); }
const cx = `<button class="ic" data-a="cerrar" aria-label="Cerrar">${IC.x}</button>`;
function ficha(id) {
  const it = TODO.get(id); if (!it) return;
  if (it.k === 'el') { const e = it.e, ej = COMP.filter(c => atomos(c.f)[e.s] && !/·/.test(c.f)).slice(0, 5);
    hoja(`<div class="hc" style="--c:${CT[e.t]}"><b>${e.s}</b><div><h2>${cap(e.n)}</h2><p>${TIPOS[e.t]}</p></div>${cx}</div><div class="hb"><p>${e.dat}</p><dl class="cmp" style="margin:0"><dt>Número atómico</dt><dd>${e.z}</dd><dt>Números de oxidación</dt><dd>${e.ox}</dd></dl>${ej.length ? `<h3>Compuestos con ${e.n}</h3><div class="lista">${ej.map(c => `<div class="fi" style="padding:9px 14px"><b style="min-width:92px;color:var(--enl)">${c.h}</b><div>${principal(c)}</div></div>`).join('')}</div>` : ''}<button class="b" data-decir="${e.n}">${IC.oir}Escuchar</button></div>`);
  } else hoja(`<div class="hc" style="${col(fam(it.fam))}"><b style="${it.f.length > 9 ? 'font-size:28px' : ''}">${it.h}</b>${cx}</div><div class="hb">${nombres(it, false)}${it.k === 'comp' ? explica(it) : pasos(it.pasos)}<button class="b" data-decir="${esc(principal(it))}">${IC.oir}Escuchar</button></div>`);
}
const familia = id => hoja(`<div class="hc" style="${col(fam(id))}"><h2>${fam(id).n}</h2>${cx}</div><div class="hb"><p class="nota">Toca uno para ver sus nombres y su explicación.</p><div class="fams" style="grid-template-columns:repeat(auto-fill,minmax(98px,1fr))">${deFam(id).map(c => `<button class="ch" style="padding:8px 6px;text-align:center;font-weight:600" data-ficha="${esc(c.id)}">${c.h}</button>`).join('')}</div></div>`);

/* ---------- práctica ---------- */
function mazo(c) {
  if (c.ids) return c.ids.map(i => TODO.get(i)).filter(Boolean);
  if (c.tipo === 'el') return ELS; if (c.tipo === 'ion') return ANS; if (c.tipo === 'cat') return CATS;
  return COMP.filter(x => c.fams.includes(x.fam) && tieneSis(x, c.sis));
}
function empezar(cfg) {
  const c = structuredClone(cfg); if (c.tipo !== 'comp') { c.sis = 'todos'; if (c.tipo !== 'el') c.dir = 'nombre'; }
  E.ses = { cfg:c, hist:[], racha:0 }; proxima(); ir('sesion');
}
function proxima() {
  const s = E.ses, m = mazo(s.cfg); if (!m.length) { E.ses = null; return ir('practicar'); }
  const clv = m[0].k, rec = E.rec[clv] ||= [], enM = new Set(m.map(x => x.id));
  let q; if (s.cfg.ids) q = TODO.get(s.cfg.ids[s.hist.length]); else q = elegir(m, rec.filter(i => enM.has(i)), E.items);
  rec.push(q.id); if (rec.length > 500) rec.splice(0, 200);
  const vis = visibles(q).filter(n => (s.cfg.sis === 'todos' || n.s === s.cfg.sis) && n.s !== 'com');
  Object.assign(s, { id:q.id, dir:s.cfg.dir, nom:(vis[Math.floor(Math.random() * vis.length)] || visibles(q)[0]).t, int:0, pis:0, hecho:false, txt:'', fb:null }); guardar();
}
function cerrarPregunta(r) {
  const s = E.ses, it = TODO.get(s.id), x = E.items[it.id] ||= { o:0, b:0 };
  s.hist.push({ id:it.id, r }); s.hecho = true; E.total++;
  if (r === 2) { E.bien++; x.o++; E.racha++; E.mejor = Math.max(E.mejor, E.racha); } else { x.b++; E.racha = 0; }
}
function evaluar(alts, voz) {
  const s = E.ses; if (!s || s.hecho) return; const it = TODO.get(s.id), inv = s.dir === 'formula';
  const rs = alts.map(t => ({ t, r: inv ? revisarFormula(it, t) : revisarNombre(it, t, { sis:s.cfg.sis, voz }) }));
  const g = rs.find(x => x.r.ok) || rs[0]; if (!g) return; s.txt = g.t; const r = g.r;
  if (r.vacio) { aviso(r.msg); return; }
  if (!r.ok && voz) { s.fb = { c:'cs', t:'¿Dijiste esto?', m:`«${esc(g.t)}». Si es tu respuesta, toca Comprobar. Si no, corrígela o repite.` }; guardar(); return repintar(); }
  if (r.ok) {
    const pr = s.int === 0; cerrarPregunta(pr ? 2 : 1);
    s.fb = { c:'ok', t: pr && E.racha >= 3 ? `Correcto: ${E.racha} seguidas` : pr ? 'Correcto' : 'Correcto al segundo intento', m: r.msg || (it.k === 'comp' ? sistemaDe(it, g.t, r) : '') };
  } else if (r.casi) s.fb = { c:'cs', t:'Casi', m:r.msg };
  else if (++s.int < 2) s.fb = { c:'no', t:'Incorrecto', m:`${r.msg} Te queda un intento.` };
  else { cerrarPregunta(0); s.fb = { c:'no', t:'Incorrecto', m:`${r.msg} La respuesta es: <b>${inv ? it.h : principal(it, s.cfg.sis)}</b>.` }; }
  if (E.son && !r.casi) { Voz.tono(r.ok); const t = r.ok ? `Correcto. ${principal(it, s.cfg.sis)}` : s.hecho ? `Incorrecto. Es ${principal(it, s.cfg.sis)}` : 'Incorrecto. Inténtalo otra vez.'; setTimeout(() => Voz.decir(t), 320); }
  guardar(); repintar(s.hecho);
}
function sistemaDe(it, t, r) {
  const l = visibles(it).filter(n => clave(n.t) === clave(t)).map(etiqueta);
  return l.length > 1 ? `Es el mismo nombre en: ${l.join(' y ')}.` : r.sis ? `Sistema: ${l[0] || r.sis}.` : '';
}
function pista() {
  const s = E.ses, it = TODO.get(s.id), inv = s.dir === 'formula'; let l;
  if (it.k === 'comp') l = inv ? [`Es de la familia: <b>${fam(it.fam).n.toLowerCase()}</b>.`, it.c ? `Los iones son <b>${ionx(it.c, '+')}</b> y <b>${ionx(it.a, '−')}</b>.` : it.pasos[0], 'Haz que las cargas sumen cero y escribe los subíndices.'].slice(0, it.c ? 3 : 2)
      : [`Es de la familia: <b>${fam(it.fam).n.toLowerCase()}</b>.`, ...it.pasos.slice(0, -1)];
  else l = [...it.pasos, `Empieza con «${(inv ? it.f : it.nom[0].t).slice(0, inv ? 1 : 2)}».`];
  s.fb = { c:'', t:`Pista ${Math.min(s.pis + 1, l.length)} de ${l.length}`, m:l[Math.min(s.pis, l.length - 1)] }; s.pis++; guardar(); repintar();
}
const repintar = arriba => { const y = V.scrollTop; V.innerHTML = VISTAS.sesion(); V.scrollTop = arriba ? 0 : y; const f = $('#fb'); if (!arriba && f?.firstChild) f.scrollIntoView({ block:'nearest' }); };
function microfono() {
  if (Voz.activo()) return Voz.parar();
  const id = E.ses.id, mic = $('#mic'), o = $('#oido'); mic.classList.add('on'); mic.setAttribute('aria-label', 'Detener'); o.hidden = false; o.textContent = 'Te escucho…';
  const vale = () => E.ses?.id === id && !E.ses.hecho && location.hash === '#sesion';
  Voz.escuchar({ parcial:t => { if (vale() && $('#oido')) $('#oido').textContent = t; }, final:a => vale() && evaluar(a, true), error:aviso,
    fin:() => { $('#mic')?.classList.remove('on'); const x = $('#oido'); if (x) x.hidden = true; } });
}
function terminar() { const s = E.ses; if (s && s.hist.length) { E.fin = { hist:s.hist, cfg:s.cfg }; E.ses = null; guardar(); ir('resultado'); } else { E.ses = null; guardar(); ir('practicar'); } }

/* ---------- enrutado ---------- */
const NAV = [['inicio','Inicio','casa'],['aprender','Aprender','libro'],['elementos','Elementos','tabla'],['iones','Iones','ion'],['practicar','Practicar','lapiz']];
let ruta = '';
function pintar(mantener) {
  let h = decodeURIComponent(location.hash.slice(1)) || 'inicio'; const y = V.scrollTop;
  if (h !== ruta) { cerrar(); Voz.cancelar(); Voz.callar(); if (h.startsWith('leccion-')) lam = 0; }
  if (h === 'sesion' && !E.ses) h = 'practicar'; if (h === 'resultado' && !E.fin) h = 'practicar';
  const lec = h.startsWith('leccion-'); if (!lec && !VISTAS[h]) h = 'inicio';
  V.innerHTML = lec ? leccion(h.slice(8)) : VISTAS[h]();
  V.scrollTop = mantener ? y : 0; if (h !== ruta && ruta) V.focus({ preventScroll:true }); ruta = h;
  const act = lec || h === 'laboratorio' ? 'aprender' : ['sesion','resultado'].includes(h) ? 'practicar' : h === 'ayuda' ? 'inicio' : h;
  $('#nav').innerHTML = NAV.map(([k, n, i]) => `<a href="#${k}" ${act === k ? 'aria-current="page"' : ''}>${IC[i]}${n}</a>`).join('');
  $('#nav').hidden = lec || h === 'sesion' || h === 'resultado'; $('#autor').hidden = h !== 'inicio';
}
document.addEventListener('click', e => { const a = SIN_HIST && e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); ir(decodeURIComponent(a.getAttribute('href').slice(1))); } });
addEventListener('hashchange', () => pintar());

const ACC = {
  cerrar, son() { E.son = !E.son; guardar(); if (!E.son) Voz.callar(); pintar(true); aviso(E.son ? 'Sonido activado' : 'Sonido desactivado'); },
  frasco() { if (abierto) { let n; do n = COMP[Math.floor(Math.random() * COMP.length)]; while (n === destacado || n.f.length > 13); destacado = n; abierto = false; } else { abierto = true; if (E.son) Voz.decir(principal(destacado)); } pintar(true); },
  todas() { E.cfg.fams = E.cfg.fams.length === FAMILIAS.length ? [] : FAMILIAS.map(f => f.id); guardar(); pintar(true); },
  empezar() { empezar(E.cfg); }, comprobar() { evaluar([$('#resp').value], false); }, pista, mic:microfono,
  siguiente() { const s = E.ses; if (s.cfg.n && s.hist.length >= s.cfg.n) return terminar(); Voz.callar(); proxima(); repintar(true); if (matchMedia('(pointer:fine)').matches) $('#resp')?.focus(); },
  salir() { if (!E.ses.hist.length) return terminar(); hoja(`<div class="hc"><h2>¿Terminar la práctica?</h2>${cx}</div><div class="hb"><p>Llevas ${E.ses.hist.length} ${E.ses.hist.length === 1 ? 'ejercicio' : 'ejercicios'}.</p><button class="b p" data-a="terminar">Terminar y ver resultado</button><button class="b" data-ir="inicio">Guardar y seguir después</button></div>`); },
  salirApp() { hoja(`<div class="hc"><h2>¿Salir de Nómbralo?</h2>${cx}</div><div class="hb"><p>Tu progreso queda guardado en este dispositivo.</p><button class="b p" data-a="salirSi">Salir</button><button class="b" data-a="cerrar">Seguir aquí</button></div>`); },
  /* Algunos navegadores no permiten que la aplicación se cierre sola; en ese caso se explica cómo hacerlo. */
  salirSi() { cerrar(); guardar(); $('#nav').hidden = $('#autor').hidden = true;
    V.innerHTML = `<section class="despedida"><h1>Hasta pronto</h1><p>Tu progreso quedó guardado.</p><div hidden><p>Ya puedes cerrar esta ventana.</p><button class="b p" data-a="entrar">Volver a entrar</button></div></section>`;
    setTimeout(() => { window.close(); setTimeout(() => { const x = $('.despedida div'); if (x) x.hidden = false; }, 350); }, 700); },
  entrar() { pintar(); },
  terminar() { cerrar(); terminar(); }, otra() { const c = E.fin.cfg; empezar(c.ids ? E.cfg : c); },
  repasar() { const ids = [...new Set(E.fin.hist.filter(h => h.r < 2).map(h => h.id))].sort(() => Math.random() - .5); empezar({ ...E.fin.cfg, ids, n:ids.length }); },
  azar() { const r = o => { const k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; }; lab = { c:r(CATIONES), a:r(ANIONES) }; pintar(true); },
  leer() { const t = LECCIONES[ruta.slice(8)].s[lam].h + '. ' + $('#lam').innerText.replace(/\n+/g, '. '); if (!Voz.decir(t)) aviso('Este navegador no puede leer en voz alta.'); },
  borrar() { hoja(`<div class="hc" style="--c:var(--mal)"><h2>¿Borrar todo tu progreso?</h2>${cx}</div><div class="hb"><p>Se eliminarán tus aciertos, tu racha y las lecciones vistas en este dispositivo.</p><button class="b" style="background:var(--mal);color:#fff" data-a="borrarSi">Borrar</button><button class="b" data-a="cerrar">Cancelar</button></div>`); },
  borrarSi() { Object.assign(E, { items:{}, rec:{}, total:0, bien:0, racha:0, mejor:0, lec:{}, ses:null, fin:null }); guardar(); cerrar(); aviso('Progreso borrado'); },
  async instalar() { instalar?.prompt(); await instalar?.userChoice; instalar = null; pintar(true); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-a]'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.a) ACC[d.a]?.(); else if (d.ir) { cerrar(); ir(d.ir); }
  else if (d.ficha) ficha(d.ficha); else if (d.familia) familia(d.familia);
  else if (d.decir) { if (!Voz.decir(d.decir)) aviso('Este navegador no puede leer en voz alta.'); }
  else if (d.filtro !== undefined) { filtro = d.filtro; const x = b.parentNode.scrollLeft; pintar(true); $('.chips').scrollLeft = x; }
  else if (d.ion) { vIon = d.ion; pintar(); }
  else if (d.cfg) { E.cfg[d.cfg] = d.cfg === 'n' ? +d.v : d.v; guardar(); pintar(true); }
  else if (d.fam) { const f = E.cfg.fams, i = f.indexOf(d.fam); i < 0 ? f.push(d.fam) : f.splice(i, 1); guardar(); pintar(true); }
  else if (d.rapido) { const r = d.rapido; empezar(r.startsWith('fam:') ? { tipo:'comp', fams:[r.slice(4)], dir:'nombre', sis:'todos', n:10 } : { tipo:r, dir:'nombre', sis:'todos', n:10, fams:[] }); }
  else if (d.lam) { lam += +d.lam; Voz.callar(); pintar(); }
  else if (d.op !== undefined) { const s = LECCIONES[ruta.slice(8)].s[lam], ok = d.op === '0'; b.classList.add(ok ? 'si' : 'no'); if (E.son) Voz.tono(ok); if (ok) b.parentNode.querySelectorAll('button').forEach(x => x.disabled = true); $('#opx').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><h2>${ok ? IC.ok + 'Correcto' : IC.x + 'Incorrecto'}</h2><p>${ok ? s.q.ex : 'Mira otra vez y elige otra opción.'}</p></div>`; }
  else if (d.tec) { const i = $('#resp'), a = i.selectionStart ?? i.value.length, z = i.selectionEnd ?? a; i.value = i.value.slice(0, a) + d.tec + i.value.slice(z); i.focus(); i.setSelectionRange(a + d.tec.length, a + d.tec.length); i.dispatchEvent(new Event('input', { bubbles:true })); }
});
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-tec]')) e.preventDefault(); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'form') ACC.comprobar(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'busca') { busca = t.value; const d = document.createElement('div'); d.innerHTML = VISTAS.elementos(); $('#els').innerHTML = d.querySelector('#els').innerHTML; }
  else if (t.id === 'resp') { E.ses.txt = t.value; if ($('#prev')) $('#prev').innerHTML = fx(esc(limpiaF(t.value))); guardar(); }
  else if (t.id === 'labc' || t.id === 'laba') { lab = { c:$('#labc').value, a:$('#laba').value }; const id = t.id; pintar(true); $('#' + id).focus({ preventScroll:true }); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !vigia) cerrar();
  if (e.key === 'Tab' && !$('#hoja').hidden) { const f = [...$('#hojaC').querySelectorAll('button,a')]; if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === $('#hojaC'))) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
  if (e.key === 'Enter' && ruta === 'sesion' && E.ses?.hecho && $('#hoja').hidden && !e.target.closest('button,input')) { e.preventDefault(); ACC.siguiente(); }
});
addEventListener('beforeinstallprompt', e => { e.preventDefault(); if (enApp) return; instalar = e; if (ruta === 'inicio') pintar(true); });
addEventListener('pagehide', () => { Voz.cancelar(); Voz.callar(); });
pintar(); vigilar();
{ const s = $('#splash'), quita = () => { if (s.classList.contains('spl-fuera')) return; s.classList.add('spl-fuera'); setTimeout(() => s.remove(), 450); }; if (s) { s.onclick = quita; setTimeout(quita, 4200); } }
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
