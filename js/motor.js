/* Motor de nomenclatura: construye fórmulas y nombres, revisa respuestas y explica errores. */
const PRE = ['','','di','tri','tetra','penta','hexa','hepta','octa','nona','deca'];
const PRE2 = ['','','bis','tris','tetrakis','pentakis','hexakis'];
const ROM = ['','I','II','III','IV','V','VI','VII','VIII'];
const mcd = (a, b) => b ? mcd(b, a % b) : a;
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const NOMBRE_EL = Object.fromEntries(ELEMENTOS.map(e => [e.s, e.n])); NOMBRE_EL.Ge = 'germanio';

/* Fórmula plana -> HTML con subíndices */
const fx = f => f.replace(/\((ac|g)\)$/, '<small>($1)</small>').replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
const carga = (q, s) => `<sup>${q > 1 ? q : ''}${s}</sup>`;
const ionx = (x, s) => fx(x.f) + carga(x.q, s);
const parte = (f, n, poly) => n === 1 ? f : poly ? `(${f})${n}` : f + n;
const pre = (n, w) => (n === 1 ? '' : PRE[n]) + w;
const mono = w => w === 'óxido' ? 'monóxido' : 'mono' + w;

/* Cuenta átomos de una fórmula; null si no es válida */
function atomos(f) {
  f = f.replace(/\((ac|g)\)$/, '');
  const total = {};
  for (const trozo of f.split('·')) {
    const m = trozo.match(/^(\d*)(.+)$/); if (!m) return null;
    const k = +(m[1] || 1), pila = [{}]; let s = m[2], r;
    while (s) {
      if (r = s.match(/^([A-Z][a-z]?)(\d*)/)) { const t = pila.at(-1); t[r[1]] = (t[r[1]] || 0) + +(r[2] || 1); }
      else if (r = s.match(/^\(/)) pila.push({});
      else if ((r = s.match(/^\)(\d*)/)) && pila.length > 1) { const g = pila.pop(), t = pila.at(-1); for (const e in g) t[e] = (t[e] || 0) + g[e] * +(r[1] || 1); }
      else return null;
      s = s.slice(r[0].length);
    }
    if (pila.length > 1) return null;
    for (const e in pila[0]) total[e] = (total[e] || 0) + pila[0][e] * k;
  }
  return total;
}

const SIS = { stock:'Stock', sist:'Sistemática', trad:'Tradicional', sust:'De sustitución', com:'Nombre común' };
/* Un nombre: s sistema, t texto, o oculto (se acepta pero no se muestra), l etiqueta propia */
const N = (s, t, o, l) => ({ s, t, o: !!o, l });

function ionico(cat, an, fam) {
  const c = CATIONES[cat], a = ANIONES[an], g = mcd(c.q, a.q), nc = a.q / g, na = c.q / g;
  const it = { fam, c, a, nc, na, g, f: parte(c.f, nc, c.poly) + parte(a.f, na, a.poly), nom: [] };
  if (an === 'O2') it.f = parte(c.f, nc, c.poly) + (na > 1 ? `(O2)${na}` : 'O2');
  if (an === 'AcO') { it.alt = [it.f]; it.f = (na > 1 ? `(CH3COO)${na}` : 'CH3COO') + c.f; }
  const L = it.nom, rom = c.r ? `(${c.r})` : '', sc = c.sis || pre(nc, c.n);
  L.push(N('stock', `${a.n} de ${c.n}${rom}`));
  if (an === 'O2') { L.push(N('sist', `${na > 1 ? 'bis(dióxido)' : 'dióxido'} de ${sc}`), N('sist', `peróxido de ${sc}`, 1)); }
  else if (a.sys) L.push(N('sist', `${na > 1 ? `${PRE2[na]}(${a.sys})` : a.sys} de ${sc}`), ...(c.r && na === 1 && nc === 1 ? [] : [N('sist', `${na > 1 ? `${PRE2[na]}(${a.n})` : a.n} de ${sc}`, 1)]));
  else if (a.g === 'mono' || an === 'OH' || an === 'CN') {
    L.push(N('sist', `${pre(na, a.n)} de ${sc}`));
    if (na === 1) L.push(N('sist', `${mono(a.n)} de ${sc}`, 1));
  } else if (!(c.r && na === 1 && nc === 1)) L.push(N('sist', `${na > 1 ? `${PRE2[na]}(${a.n})` : a.n} de ${sc}`, 1));
  for (const x of a.trad || [a.n]) L.push(N('trad', c.r ? (c.trad ? `${x} ${c.trad}` : '') : `${x} de ${c.n}`));
  for (const x of a.trad || [a.n]) if (c.adj) L.push(N('trad', `${x} ${c.adj}`, 1));
  for (const x of [...(a.trad || []), ...(a.alt || [])]) L.push(N('stock', `${x} de ${c.n}${rom}`, 1));
  if (it.f === 'CrO3') L.push(N('trad', 'anhídrido crómico'));
  if (it.f === 'Mn2O7') L.push(N('trad', 'anhídrido permangánico'));
  it.nom = L.filter(n => n.t);
  return it;
}
function pasosIonico(it) {
  const { c, a, nc, na, g } = it;
  const p = [`Separa los iones: catión <b>${ionx(c, '+')}</b> y anión <b>${ionx(a, '−')}</b>.`];
  if (c.f === 'Hg2') p.push('El mercurio(I) existe como par <b>Hg₂²⁺</b>, por eso el subíndice 2 no se simplifica.');
  else p.push(`Comprueba la neutralidad: ${nc} × (+${c.q}) + ${na} × (−${a.q}) = 0.` + (g > 1 ? ` Al cruzar las cargas se dividen los subíndices entre ${g}.` : ' Las cargas cruzadas dan los subíndices.'));
  p.push(`Nombra primero el anión: <b>${a.n}</b>.` + (a.g === 'hid' ? ' «Hidrogeno» indica los H que conserva el anión.' : ''));
  p.push(c.r ? `${cap(c.n)} tiene varios números de oxidación: aquí actúa con +${c.f === 'Hg2' ? 1 : c.q}, así que en Stock se escribe <b>(${c.r})</b>.`
             : `${cap(c.n)} ${c.f === 'NH4' ? 'es un catión poliatómico de carga +1' : `actúa siempre con +${c.q}`}: no lleva número romano.`);
  return p;
}
function covalente([x, n, y, m, trad, otros = []], fam) {
  const a = ANIONES[y], el = NOMBRE_EL[x], ox = m * a.q / n, inv = x === 'O';
  const it = { fam, f: parte(x, n) + parte(y, m), nom: [] }, L = it.nom;
  L.push(N('sist', `${m === 1 && n === 1 && y === 'O' ? mono(a.n) : pre(m, a.n)} de ${pre(n, el)}`));
  if (m === 1) L.push(N('sist', `${a.n} de ${pre(n, el)}`, 1), N('sist', `${mono(a.n)} de ${pre(n, el)}`, 1));
  const dim = it.f === 'N2O4';
  if (!inv && Number.isInteger(ox)) L.push(N('stock', `${a.n} de ${el}(${ROM[ox]})`, dim || it.f === 'SiC' || it.f === 'BN'));
  if (inv && n === 1) L.push(N('stock', `${a.n} de ${el}`, 1));
  if (trad) L.push(N('trad', trad));
  otros.forEach(t => L.push(N(t.includes('(') ? 'stock' : 'trad', t, 1)));
  it.pasos = [
    `Cuenta los átomos: ${n} de ${el} y ${m} de ${NOMBRE_EL[y]}.`,
    inv ? `El ${NOMBRE_EL[y]} va a la derecha: la IUPAC (2005) coloca los halógenos después del oxígeno. Por eso se nombra como <b>${a.n} de oxígeno</b>.`
        : `El elemento de la derecha recibe la terminación: <b>${a.n}</b>.`,
    `Escribe los prefijos: ${m} → <b>${m === 1 ? 'mono- (suele omitirse)' : PRE[m] + '-'}</b>${n > 1 ? `, ${n} → <b>${PRE[n]}-</b>` : ''}.`
  ];
  if (!inv && Number.isInteger(ox)) it.pasos.push(`Número de oxidación del ${el}: ${m} × ${a.q} ÷ ${n} = +${ox}` + (dim ? ', igual que en NO₂: por eso aquí conviene el nombre con prefijos.' : `. En Stock: <b>(${ROM[ox]})</b>.`));
  return it;
}

const COMP = [];
for (const fam in PARES) PARES[fam].split(',').forEach(p => { const it = ionico(...p.split(' '), fam); it.pasos = pasosIonico(it); COMP.push(it); });
for (const fam in COVALENTES) COVALENTES[fam].forEach(r => COMP.push(covalente(r, fam)));
COMP.push({ fam:'oxmet', f:'Fe3O4', nom:[N('stock','óxido de hierro(II,III)'),N('sist','tetraóxido de trihierro'),N('trad','óxido ferroso férrico'),N('trad','óxido ferrosoférrico',1),N('com','magnetita')],
  pasos:['Es un óxido mixto: contiene Fe²⁺ y Fe³⁺ a la vez (FeO · Fe₂O₃).','Neutralidad: 1 × (+2) + 2 × (+3) + 4 × (−2) = 0.','En Stock se escriben los dos números: <b>(II,III)</b>.'] });
COMP.push({ fam:'perox', f:'H2O2', nom:[N('stock','peróxido de hidrógeno',0,'Aceptado (IUPAC)'),N('sist','dióxido de dihidrógeno'),N('sist','peróxido de dihidrógeno',1),N('com','agua oxigenada')],
  pasos:['Contiene el ion peróxido <b>O₂²⁻</b>: dos oxígenos unidos entre sí, cada uno con −1.','Neutralidad: 2 × (+1) + (−2) = 0. El subíndice 2 del peróxido no se simplifica.','Nombra: peróxido + de + hidrógeno.'] });
HIDRUROS_NM.forEach(([f, sist, sust, com, otros = []]) => COMP.push({ fam:'hidruros', f,
  nom:[N('sist',sist), N('sust',sust), ...(com ? [N('com',com)] : []), ...otros.map(t => N(sist.startsWith('óx') ? 'sist' : 'com',t,1)), ...(f === 'H2O' ? [] : [N('stock', 'hidruro de ' + sist.split(' de ')[1] + (f === 'CH4' || f === 'SiH4' || f === 'GeH4' ? '(IV)' : '(III)'), 1)])],
  pasos:[ f === 'H2O' ? 'El hidrógeno está unido al oxígeno: 2 H por cada O.' : `Es un hidruro de no metal o semimetal: ${f.match(/\d/)[0]} hidrógenos → <b>${PRE[f.match(/\d/)[0]]}hidruro</b>.`,
    `La IUPAC acepta también el nombre de sustitución, terminado en -ano: <b>${sust}</b>.`, com ? `Además conserva un nombre común muy usado: <b>${com}</b>.` : 'El prefijo indica el número de hidrógenos.'] }));
HIDRACIDOS.forEach(([f, k]) => {
  const a = ANIONES[k], dos = f[1] === '2', el = k === 'CN' ? 'grupo cianuro' : NOMBRE_EL[k];
  COMP.push({ fam:'hidrac', f:f + '(ac)', a, nom:[N('trad', 'ácido ' + a.ac, 0, 'Nombre del ácido')],
    pasos:[`<b>(ac)</b> significa disuelto en agua: se nombra como ácido.`, `El anión es <b>${a.n}</b> (${el}).`, `Cambia la terminación -uro por <b>-hídrico</b> y antepón «ácido».`] });
  COMP.push({ fam:'hidrac', f:f + '(g)', a, nom:[N('stock', `${a.n} de hidrógeno`, 0, 'Aceptado (IUPAC)'), ...(dos ? [N('sist', `${a.n} de dihidrógeno`)] : [N('sist', `mono${a.n} de hidrógeno`, 1)]), ...(k === 'S' ? [N('sust','sulfano')] : [])],
    pasos:[`<b>(g)</b> significa gas puro, sin agua: no se nombra como ácido.`, `Nombra el anión: <b>${a.n}</b>.`, `Completa con «de hidrógeno».`] });
});
OXACIDOS.forEach(([f, n, x, h, otros = []]) => {
  const t = atomos(f), ox = (2 * t.O - t.H) / t[x], nh = t.H;
  const suf = n.endsWith('oso') ? '-oso' : '-ico', p = n.match(/^(hipo|per|meta|di)/);
  COMP.push({ fam:'oxac', f, nom:[N('trad','ácido ' + n,0,'Tradicional (aceptado IUPAC)'), ...(h ? [N('sist', `${pre(nh,'hidrogeno')}(${h})`,0,'De hidrógeno (IUPAC)')] : []), ...otros.map(o => N('trad',o,1))],
    pasos:[`Empieza con H y contiene O: es un <b>oxácido</b>. Se nombra «ácido» + raíz del ${NOMBRE_EL[x]}.`,
      `Número de oxidación del ${NOMBRE_EL[x]}: (${t.O} × 2 − ${t.H}) ÷ ${t[x]} = <b>+${ox}</b>.`,
      p && p[1] === 'hipo' ? 'Es el más bajo de cuatro estados: <b>hipo-…-oso</b>.' : p && p[1] === 'per' ? 'Es el más alto de su serie: <b>per-…-ico</b>.'
      : p && p[1] === 'meta' ? 'Tiene una molécula de agua menos que el ácido «orto»: prefijo <b>meta-</b>.' : p && p[1] === 'di' ? 'Tiene dos átomos centrales: prefijo <b>di-</b>.'
      : suf === '-oso' ? 'Es el estado menor: terminación <b>-oso</b>.' : 'Es el estado mayor (o el único habitual): terminación <b>-ico</b>.'] });
});
const HID = [,,'dihidratado',,,'pentahidratado','hexahidratado','heptahidratado',,,'decahidratado'];
HIDRATOS.forEach(([p, w]) => {
  const b = ionico(...p.split(' '), 'hiddob'), h = HID[w], hh = h.replace('ratado','rato');
  const nom = b.nom.filter(n => n.s !== 'sist').flatMap(n => [N(n.s, `${n.t} ${h}`, n.o), N(n.s, `${n.t} ${hh}`, 1)]);
  COMP.push({ fam:'hiddob', f:`${b.f}·${w}H2O`, nom, pasos:[`El punto separa la sal <b>${fx(b.f)}</b> del agua de cristalización.`, `Nombra la sal: <b>${b.nom[0].t}</b>.`, `Cuenta las moléculas de agua: ${w} → <b>${h}</b>.`] });
});
DOBLES.forEach(([f, an, a, b, alt]) => { const n = ANIONES[an].n;
  COMP.push({ fam:'hiddob', f, alt, nom:[N('stock',`${n} de ${a} y ${b}`,0,'Aceptado'),N('stock',`${n} de ${b} y ${a}`,1),N('trad',`${n} doble de ${a} y ${b}`,1),N('trad',`${n} doble de ${b} y ${a}`,1)],
    pasos:[`Hay dos cationes distintos y un solo tipo de anión: es una <b>sal doble</b>.`, `Nombra el anión: <b>${n}</b>.`, `Escribe los cationes en orden alfabético unidos por «y».`] }); });
COMP.forEach(it => { it.id = it.f; it.k = 'comp'; it.h = fx(it.f); });

const ELS = ELEMENTOS.map(e => ({ k:'el', id:'el:' + e.s, f:e.s, h:e.s, e, nom:[N('stock',e.n,0,'Nombre'), ...e.alt.map(t => N('stock',t,1))],
  pasos:[`Es del grupo: <b>${TIPOS[e.t].toLowerCase()}</b>. Número atómico ${e.z}.`, e.dat] }));
const mkIon = (x, s, id) => ({ k:'ion', id, f:x.f, h:ionx(x, s), x,
  nom: s === '−' ? [N('stock',x.n,0,'Nombre'), ...(x.trad || []).map((t, i) => N('trad',t,i > 0)), ...(x.alt || []).map(t => N('stock',t,1))]
                 : [N('stock',x.n + (x.r ? `(${x.r})` : ''),0,'Nombre'), ...(x.trad ? [N('trad',x.trad)] : [])],
  pasos: s === '−' ? [GRUPOS_ANION[x.g][1], x.ac ? `Proviene del ácido <b>${x.ac}</b>: ${/hídrico$/.test(x.ac) ? '-hídrico → -uro' : /oso$/.test(x.ac) ? '-oso → -ito' : '-ico → -ato'}.` : `Su carga es ${x.q}−.`]
                   : [`Su carga es ${x.q}+.`, x.r ? 'Tiene varios números de oxidación: indica cuál con número romano.' : 'Tiene un solo número de oxidación: no necesita número romano.'] });
const ANS = Object.entries(ANIONES).map(([k, x]) => mkIon(x, '−', 'an:' + k));
const CATS = Object.entries(CATIONES).filter(([k]) => !['Cr6','Mn4','Mn7','Ti2'].includes(k)).map(([k, x]) => mkIon(x, '+', 'cat:' + k));
const TODO = new Map([...COMP, ...ELS, ...ANS, ...CATS].map(x => [x.id, x]));

/* ---------- Normalización de respuestas ---------- */
const sinTilde = t => t.normalize('NFD').replace(/n\u0303/g, 'ñ').replace(/[\u0300-\u036f]/g, '').replace(/ñ/g, 'n');
const NUM = { uno:1, un:1, dos:2, tres:3, cuatro:4, cinco:5, seis:6, siete:7, i:1, ii:2, iii:3, iv:4, v:5, vi:6, vii:7 };
const METALES = [...new Set(Object.values(CATIONES).map(c => sinTilde(c.n)))].join('|');
function tokens(t) {
  t = sinTilde(t.toLowerCase()).replace(/[^a-z0-9]+/g, ' ').trim();
  t = t.replace(new RegExp(`\\b(${METALES}|carbono|azufre|nitrogeno|fosforo|silicio|cloro)(vii|vi|iv|v|iii|ii|i|[1-7])\\b`, 'g'), '$1 $2');
  t = t.replace(/^(?:el |la |es |un |ion |anion |cation )+/, '');
  return t.split(' ').filter(Boolean).map(w => NUM[w] || w);
}
/* Clave de comparación: sin tildes, espacios ni signos; unifica grafías aceptadas */
function clave(t, voz) {
  let k = tokens(t); if (voz) k = k.filter(w => w !== 'de');
  return k.join('').replace(/cinc(?!o)/g, 'zinc').replace(/iod(?=[aiou])/g, 'yod').replace(/(tetr|pent|hept|hex)oxid/g, '$1aoxid').replace(/monooxid/g, 'monoxid').replace(/monohidrogeno/g, 'hidrogeno').replace(/oxigendo/g, 'oxigeno');
}
const sinNum = k => k.replace(/\d/g, '');
const INDICE = { comp:new Map(), el:new Map(), ion:new Map() }, VOCAB = new Set();
for (const it of TODO.values()) for (const n of it.nom) {
  const k = clave(n.t); if (!INDICE[it.k].has(k)) INDICE[it.k].set(k, it);
  tokens(n.t).forEach(w => VOCAB.add(String(w)));
}
function dist(a, b) {
  let f = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const g = [i]; for (let j = 1; j <= b.length; j++) g[j] = Math.min(f[j] + 1, g[j - 1] + 1, f[j - 1] + (a[i - 1] !== b[j - 1])); f = g; }
  return f[b.length];
}
const visibles = it => it.nom.filter(n => !n.o);
const etiqueta = n => n.l || SIS[n.s];
const tieneSis = (it, s) => s === 'todos' || visibles(it).some(n => n.s === s);
const principal = (it, s = 'todos') => (visibles(it).find(n => s === 'todos' || n.s === s) || visibles(it)[0]).t;

/* Revisa un nombre. Devuelve {ok, casi, msg, sis} */
function revisarNombre(it, resp, { sis = 'todos', voz = false } = {}) {
  const k = clave(resp, voz); if (!k) return { ok:false, vacio:true, msg:'Escribe o di una respuesta.' };
  const igual = it.nom.filter(n => clave(n.t, voz) === k);
  if (igual.length) {
    const sirve = igual.find(n => sis === 'todos' || n.s === sis) || (visibles(it).some(n => n.s === sis) ? null : igual[0]);
    if (!sirve) return { ok:false, casi:true, msg:`El nombre es correcto, pero pertenece a otro sistema (${etiqueta(igual[0])}). Escríbelo en nomenclatura ${SIS[sis]}.` };
    const lim = t => t.toLowerCase().normalize('NFC').replace(/[^a-záéíóúüñ]/g, '');
    const tilde = !voz && lim(resp) !== lim(sirve.t) && sinTilde(lim(resp)) === sinTilde(lim(sirve.t));
    return { ok:true, sis:etiqueta(sirve), msg: tilde ? `Cuida las tildes: «${sirve.t}».` : '' };
  }
  const otro = voz ? [...INDICE[it.k].entries()].find(([q]) => q.replace(/de(?=[a-z])/g, '') === k)?.[1] : INDICE[it.k].get(k);
  const claves = it.nom.map(n => clave(n.t, voz)), sn = sinNum(k);
  if (it.k === 'comp') {
    if (it.c?.r && claves.some(q => sinNum(q) === sn && q !== sn)) return /\d/.test(k)
      ? { ok:false, msg:`El número de oxidación no es ese. Calcula la carga del metal a partir del anión: ${ionx(it.a, '−')}.` }
      : { ok:false, msg:`Falta el número de oxidación: el ${it.c.n} puede tener más de uno. Escríbelo con número romano entre paréntesis.` };
    if (/\d/.test(k) && claves.includes(sn)) return { ok:false, msg: it.c ? `Sobra el número romano: el ${it.c.n} tiene un solo número de oxidación.` : 'En este nombre no se escribe número romano.' };
    if (it.f.endsWith('(ac)') && /hidrogeno$/.test(k)) return { ok:false, msg:'Ese nombre es para el gas puro. Está en disolución acuosa (ac): nómbralo como ácido.' };
    if (it.f.endsWith('(g)') && k.startsWith('acido')) return { ok:false, msg:'Ese nombre es para la disolución acuosa. Aquí es un gas (g): nómbralo como compuesto binario.' };
  }
  if (otro && otro !== it) return { ok:false, msg:`Ese nombre corresponde a <b>${otro.h}</b>. Compara las dos fórmulas.` };
  const raros = tokens(resp).map(String).filter(w => !VOCAB.has(w) && w.length > 2);
  const d = Math.min(...claves.map(q => dist(q, k)));
  if (raros.length && d <= (k.length > 14 ? 2 : 1)) return { ok:false, casi:true, msg:`Vas muy bien: revisa la escritura de «${esc(raros[0])}».` };
  if (it.a && it.k === 'comp') { const t = clave(resp); if (![it.a.n, ...(it.a.trad || []), ...(it.a.alt || []), it.a.sys, it.a.ac].filter(Boolean).some(n => t.includes(clave(n)))) return { ok:false, msg: it.f.endsWith('(ac)') ? 'Revisa la raíz y la terminación: los hidrácidos terminan en -hídrico.' : `Revisa el anión: identifica <b>${ionx(it.a, '−')}</b>.` };
    if (it.c) return { ok:false, msg:`El anión está bien. Revisa cómo nombras el catión <b>${ionx(it.c, '+')}</b> y los prefijos.` }; }
  if (it.fam === 'oxac') return { ok:false, msg: k.startsWith('acido') ? 'Revisa el prefijo y la terminación: calcula el número de oxidación del átomo central.' : 'Tiene H al inicio y O al final: es un oxácido. Empieza con «ácido».' };
  if (it.pasos && it.k === 'comp') return { ok:false, msg:it.pasos[0] };
  return { ok:false, msg: it.k === 'el' ? `Pista: ${it.pasos[0]}` : it.pasos[1] || it.pasos[0] };
}
/* Revisa una fórmula escrita a partir del nombre */
const SUBN = '₀₁₂₃₄₅₆₇₈₉';
const limpiaF = t => t.replace(/[₀-₉]/g, c => SUBN.indexOf(c)).replace(/\s+/g, '').replace(/\[/g, '(').replace(/\]/g, ')').replace(/[.*•∙]/g, '·').replace(/\((ac|aq|g|s|l)\)$/i, '');
function revisarFormula(it, resp) {
  const r = limpiaF(resp), f = limpiaF(it.f); if (!r) return { ok:false, vacio:true, msg:'Escribe la fórmula.' };
  if (r === f || (it.alt || []).includes(r)) return { ok:true, msg:'' };
  if (r.toLowerCase() === f.toLowerCase()) return { ok:false, casi:true, msg:'Cuida las mayúsculas: la primera letra de cada símbolo va en mayúscula y la segunda en minúscula.' };
  if (it.k === 'el') { const o = ELS.find(x => x.f === r); return { ok:false, msg: o ? `${r} es el símbolo del ${o.e.n}.` : `Pista: ${it.pasos[0]}` }; }
  const a = atomos(r), b = atomos(f); if (!a) return { ok:false, casi:true, msg:'No reconozco esa escritura. Usa símbolos, números y paréntesis, por ejemplo Ca(OH)2.' };
  const e = Object.keys(b);
  if (Object.keys(a).length === e.length && e.every(x => a[x])) {
    const q = a[e[0]] / b[e[0]];
    if (e.every(x => a[x] / b[x] === q)) return { ok:false, msg: q === 1 ? 'Los átomos son correctos, pero revisa el orden y los paréntesis: primero el catión y luego el anión.' : q > 1 ? 'Falta simplificar los subíndices.' : 'Aquí los subíndices no se simplifican.' };
    return { ok:false, msg: it.c ? `Los elementos son correctos; revisa los subíndices con las cargas ${ionx(it.c, '+')} y ${ionx(it.a, '−')}.` : 'Los elementos son correctos; revisa los subíndices.' };
  }
  return { ok:false, msg: it.c ? `Parte de los iones <b>${ionx(it.c, '+')}</b> y <b>${ionx(it.a, '−')}</b>.` : it.pasos[0] };
}

/* ---------- Selección al azar sin repeticiones frecuentes ----------
   Excluye lo visto en el último 60 % del mazo, evita repetir catión o anión seguidos
   y da más peso a lo nuevo y a lo que se ha fallado. */
function elegir(mazo, recientes, stats = {}, azar = Math.random) {
  const vistos = recientes.slice(-Math.floor(mazo.length * .6)); let c = mazo.filter(x => !vistos.includes(x.id));
  const u = TODO.get(recientes.at(-1));
  if (u) { const d = c.filter(x => x.id !== u.id && !(x.c && u.c && x.c.n === u.c.n) && !(x.a && u.a && x.a === u.a && new Set(mazo.map(m => m.a)).size > 3)); if (d.length) c = d; }
  if (!c.length) c = mazo;
  const w = c.map(x => { const s = stats[x.id]; return !s ? 2 : s.b > s.o ? 3 : 1; });
  let r = azar() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < c.length; i++) if ((r -= w[i]) < 0) return c[i];
  return c.at(-1);
}
const hablado = t => t.replace(/\(([IVX,]+)\)/g, (_, r) => ' ' + r.split(',').map(x => ['','uno','dos','tres','cuatro','cinco','seis','siete'][ROM.indexOf(x)]).join(' ')).replace(/[()]/g, ' ');
