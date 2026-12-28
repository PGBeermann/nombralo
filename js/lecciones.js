/* Contenido de las lecciones. Tipos de lámina:
   p: texto | ej: ejemplo paso a paso | tabla: nombres | err: errores comunes | q: pregunta con opciones (la 1.ª es la correcta) */
const LECCIONES = {
  simbolos:{ n:'Símbolos y fórmulas', c:'#0b5ad0', d:'Qué dice una fórmula', s:[
    {h:'Una fórmula es una lista de ingredientes', p:'<p class="gf">H<sub>2</sub>SO<sub>4</sub></p><p>Cada <b>símbolo</b> representa un elemento: H es hidrógeno, S es azufre y O es oxígeno.</p><p>El <b>subíndice</b> dice cuántos átomos hay del símbolo que tiene a su izquierda. Si no hay número, es 1.</p><p>Aquí hay 2 H, 1 S y 4 O.</p>'},
    {h:'Las mayúsculas importan', p:'<p>La primera letra siempre va en mayúscula y la segunda, en minúscula.</p><dl class="cmp"><dt>Co</dt><dd>cobalto, un metal</dd><dt>CO</dt><dd>monóxido de carbono, un gas tóxico</dd></dl><p>Cambiar una letra cambia la sustancia.</p>'},
    {h:'Los paréntesis agrupan', p:'<p class="gf">Ca(OH)<sub>2</sub></p><p>El subíndice fuera del paréntesis multiplica <b>todo</b> lo que está dentro: 1 Ca, 2 O y 2 H.</p><p>Se usan cuando un ion de varios átomos aparece más de una vez.</p>'},
    {h:'Quién va primero', p:'<p>Se escribe primero la parte <b>positiva</b> (metal, hidrógeno o amonio) y luego la <b>negativa</b>.</p><p>El nombre se lee al revés: primero la parte negativa.</p><p class="gf">Na Cl</p><p style="text-align:center">cloruro de sodio</p>'},
    {h:'Comprueba', q:{t:'¿Cuántos átomos de oxígeno hay en Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>?', op:['12','4','7'], ex:'Son 4 oxígenos por cada sulfato y hay 3 sulfatos: 4 × 3 = 12.'}}
  ]},
  oxidacion:{ n:'Número de oxidación', c:'#a8391a', d:'La carga que guía el nombre', s:[
    {h:'¿Qué es?', p:'<p>Es la carga que tendría un átomo si los electrones de cada enlace se asignaran al elemento más electronegativo.</p><p>Se escribe con el signo delante: <b>+2</b>. La carga real de un ion se escribe con el signo detrás: <b>2+</b>.</p>'},
    {h:'Reglas que siempre ayudan', p:'<dl class="cmp"><dt>Li Na K Ag</dt><dd>+1</dd><dt>Mg Ca Ba Zn</dt><dd>+2</dd><dt>Al</dt><dd>+3</dd><dt>H</dt><dd>+1; con metales, −1</dd><dt>O</dt><dd>−2; en peróxidos, −1</dd><dt>F</dt><dd>−1</dd></dl><p>En un compuesto neutro, la suma es <b>cero</b>.</p>'},
    {h:'Calcula el que falta', p:'<p class="gf">Fe<sub>2</sub>O<sub>3</sub></p><ol><li>El oxígeno aporta 3 × (−2) = −6.</li><li>Los dos hierros deben sumar +6.</li><li>Cada hierro tiene +6 ÷ 2 = <b>+3</b>.</li></ol><p>Por eso se llama óxido de hierro(III).</p>'},
    {h:'Comprueba', q:{t:'¿Qué número de oxidación tiene el azufre en H<sub>2</sub>SO<sub>4</sub>?', op:['+6','+4','−2'], ex:'2 × (+1) + S + 4 × (−2) = 0, entonces S = +6.'}}
  ]},
  cruce:{ n:'Cruce de cargas', c:'#00705f', d:'De los iones a la fórmula', s:[
    {h:'Las cargas deben equilibrarse', ej:'Al2O3', p:'<p>Observa las barras: cada bloque mide lo que vale su carga. La fila positiva y la negativa deben medir lo mismo.</p>'},
    {h:'El método rápido', p:'<ol><li>Escribe los iones: Al<sup>3+</sup> y O<sup>2−</sup>.</li><li>Cruza los números sin signo: Al<sub>2</sub>O<sub>3</sub>.</li><li>Simplifica si se puede.</li></ol><p>Con Ca<sup>2+</sup> y O<sup>2−</sup> el cruce da Ca<sub>2</sub>O<sub>2</sub>, que se simplifica a <b>CaO</b>.</p>'},
    {h:'Con iones de varios átomos', ej:'Fe2(SO4)3', p:'<p>El ion no se rompe. Si aparece más de una vez, va entre paréntesis.</p>'},
    {h:'Comprueba', q:{t:'Mg<sup>2+</sup> y PO<sub>4</sub><sup>3−</sup> forman:', op:['Mg<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>','Mg<sub>2</sub>(PO<sub>4</sub>)<sub>3</sub>','MgPO<sub>4</sub>'], ex:'3 × (+2) = +6 y 2 × (−3) = −6: la suma es cero.'}}
  ]},
  sistemas:{ n:'Los tres sistemas', c:'#8a1455', d:'Stock, sistemática y tradicional', s:[
    {h:'Un compuesto, varios nombres', tabla:['FeCl3'], p:'<p>Los tres nombres describen la misma sustancia. Esta aplicación acepta cualquiera, y puedes pedir que exija uno solo.</p>'},
    {h:'Stock', p:'<p>Indica el <b>número de oxidación</b> del metal con números romanos entre paréntesis, pegados al nombre.</p><p class="gn">óxido de cobre(II)</p><p>Si el elemento tiene un solo número de oxidación, <b>no se escribe</b>: CaO es óxido de calcio.</p>'},
    {h:'Sistemática', p:'<p>Indica <b>cuántos átomos</b> hay con prefijos. También se llama estequiométrica o de composición.</p><dl class="cmp pf"><dt>1</dt><dd>mono-</dd><dt>2</dt><dd>di-</dd><dt>3</dt><dd>tri-</dd><dt>4</dt><dd>tetra-</dd><dt>5</dt><dd>penta-</dd><dt>6</dt><dd>hexa-</dd><dt>7</dt><dd>hepta-</dd><dt>8</dt><dd>octa-</dd></dl><p>«Mono» suele omitirse, salvo en nombres como monóxido de carbono. Para grupos que ya llevan prefijo se usan <b>bis</b>, <b>tris</b>, <b>tetrakis</b>.</p>'},
    {h:'Tradicional', p:'<p>Usa terminaciones para distinguir los estados de oxidación.</p><dl class="cmp"><dt>hipo-…-oso</dt><dd>el más bajo</dd><dt>-oso</dt><dd>bajo</dd><dt>-ico</dt><dd>alto</dd><dt>per-…-ico</dt><dd>el más alto</dd></dl><p>La IUPAC mantiene los nombres tradicionales de ácidos y oxisales (ácido sulfúrico, sulfato), pero <b>no recomienda</b> ferroso, férrico, cuproso o anhídrido. Conviene reconocerlos, porque aún aparecen en etiquetas y libros.</p>'},
    {h:'Comprueba', q:{t:'¿Cuál es el nombre Stock de PbO<sub>2</sub>?', op:['óxido de plomo(IV)','dióxido de plomo','óxido plúmbico'], ex:'Los otros dos también nombran PbO₂, pero en los sistemas sistemático y tradicional.'}}
  ]},
  oxmet:{ s:[
    {h:'Metal + oxígeno', p:'<p>Los óxidos metálicos contienen el ion <b>óxido, O<sup>2−</sup></b>. Muchos reaccionan con agua y forman hidróxidos; por eso se les llamó óxidos básicos.</p><p>La herrumbre, la cal viva (CaO) y el pigmento blanco TiO<sub>2</sub> son óxidos metálicos.</p>'},
    {h:'Paso a paso', ej:'Fe2O3'}, {h:'Así se nombran', tabla:['Fe2O3','CaO','CuO']},
    {h:'Errores comunes', err:[['óxido de calcio(II)','óxido de calcio','El calcio solo actúa con +2.'],['Ca₂O₂','CaO','Los subíndices se simplifican.'],['óxido de hierro','óxido de hierro(III)','En Stock, sin el número no se sabe cuál es.']]},
    {h:'Comprueba', q:{t:'¿Qué fórmula tiene el óxido de cobre(I)?', op:['Cu<sub>2</sub>O','CuO','CuO<sub>2</sub>'], ex:'Cu⁺ y O²⁻: hacen falta dos cobres por cada oxígeno.'}}]},
  oxnomet:{ s:[
    {h:'No metal + oxígeno', p:'<p>Son compuestos moleculares. Muchos reaccionan con agua y forman oxácidos: SO<sub>3</sub> da ácido sulfúrico. De ahí su nombre antiguo, <b>anhídridos</b>.</p><p>El nombre más usado es el <b>sistemático</b>, con prefijos.</p>'},
    {h:'Paso a paso', ej:'N2O5'}, {h:'Así se nombran', tabla:['CO2','SO3','P2O5'], p:'<p>P<sub>2</sub>O<sub>5</sub> es la fórmula empírica; la molécula real es P<sub>4</sub>O<sub>10</sub>.</p>'},
    {h:'La excepción: los halógenos', ej:'OCl2', p:'<p>Desde 2005 la IUPAC escribe el oxígeno <b>antes</b> del halógeno. Cl<sub>2</sub>O pasó a ser OCl<sub>2</sub>. En libros anteriores verás «monóxido de dicloro».</p>'},
    {h:'Comprueba', q:{t:'El nombre sistemático de N<sub>2</sub>O<sub>3</sub> es:', op:['trióxido de dinitrógeno','dióxido de trinitrógeno','óxido de nitrógeno'], ex:'3 oxígenos: trióxido. 2 nitrógenos: dinitrógeno.'}}]},
  perox:{ s:[
    {h:'Dos oxígenos unidos', p:'<p class="gf">O<sub>2</sub><sup>2−</sup></p><p>El ion <b>peróxido</b> tiene dos oxígenos enlazados entre sí. Cada uno tiene número de oxidación <b>−1</b>.</p><p>El agua oxigenada, H<sub>2</sub>O<sub>2</sub>, es el peróxido más conocido.</p>'},
    {h:'Paso a paso', ej:'Na2O2'}, {h:'Así se nombran', tabla:['Na2O2','BaO2','H2O2']},
    {h:'¿Peróxido o dióxido?', p:'<p>BaO<sub>2</sub> y PbO<sub>2</sub> se parecen, pero no son iguales.</p><dl class="cmp"><dt>BaO<sub>2</sub></dt><dd>El bario solo puede ser +2. Los dos O suman −2: es <b>peróxido</b>.</dd><dt>PbO<sub>2</sub></dt><dd>El plomo puede ser +4. Hay dos O<sup>2−</sup>: es <b>óxido de plomo(IV)</b>.</dd></dl><p>El subíndice 2 del peróxido <b>nunca se simplifica</b>.</p>'},
    {h:'Comprueba', q:{t:'¿Cuál es un peróxido?', op:['K<sub>2</sub>O<sub>2</sub>','K<sub>2</sub>O','SnO<sub>2</sub>'], ex:'En K₂O₂ los dos K suman +2, así que cada O tiene −1. En SnO₂ el estaño es +4.'}}]},
  hidruros:{ s:[
    {h:'Con metales: hidruro', p:'<p>Frente a un metal, el hidrógeno actúa con <b>−1</b> y se llama <b>hidruro, H<sup>−</sup></b>.</p><p>Reaccionan con agua y liberan hidrógeno gaseoso.</p>'},
    {h:'Paso a paso', ej:'CaH2'},
    {h:'Con no metales', tabla:['NH3','PH3','CH4'], p:'<p>La IUPAC acepta nombres terminados en <b>-ano</b>. Amoníaco y agua conservan su nombre común. «Fosfina» y «arsina» ya no se recomiendan.</p>'},
    {h:'¿Y los halógenos?', p:'<p>HCl, HBr o H<sub>2</sub>S también tienen hidrógeno, pero ahí el H va a la izquierda y actúa con +1. Se estudian en la lección de <b>hidrácidos</b>.</p>'},
    {h:'Comprueba', q:{t:'¿Cómo se llama AlH<sub>3</sub>?', op:['hidruro de aluminio','hidróxido de aluminio','ácido alumínico'], ex:'Contiene H⁻ (hidruro), no OH⁻ (hidróxido).'}}]},
  hidrox:{ s:[
    {h:'Metal + OH⁻', p:'<p>El ion <b>hidróxido, OH<sup>−</sup></b>, funciona como una sola unidad de carga −1. Por eso el metal lleva tantos OH como indica su carga.</p><p>La sosa cáustica (NaOH) y la leche de magnesia, Mg(OH)<sub>2</sub>, son hidróxidos.</p>'},
    {h:'Paso a paso', ej:'Fe(OH)3'}, {h:'Así se nombran', tabla:['Fe(OH)3','Ca(OH)2','NaOH']},
    {h:'Errores comunes', err:[['CaOH₂','Ca(OH)₂','Sin paréntesis, el 2 solo afecta al hidrógeno.'],['Na(OH)','NaOH','Con un solo OH no hacen falta paréntesis.'],['hidruro de sodio (NaOH)','hidróxido de sodio','Hidruro es H⁻; hidróxido es OH⁻.']], p:'<p>NH<sub>4</sub>OH aparece en muchos libros como hidróxido de amonio; en realidad es amoníaco disuelto, NH<sub>3</sub>(ac).</p>'},
    {h:'Comprueba', q:{t:'¿Qué fórmula tiene el hidróxido de cobre(II)?', op:['Cu(OH)<sub>2</sub>','CuOH','Cu<sub>2</sub>OH'], ex:'Cu²⁺ necesita dos OH⁻.'}}]},
  hidrac:{ s:[
    {h:'Una fórmula, dos nombres', p:'<p>Un hidrácido es hidrógeno + no metal, <b>sin oxígeno</b>. Su nombre depende de cómo se encuentre.</p><dl class="cmp"><dt>HCl(g)</dt><dd>gas puro: <b>cloruro de hidrógeno</b></dd><dt>HCl(ac)</dt><dd>en agua: <b>ácido clorhídrico</b></dd></dl><p>El jugo gástrico contiene ácido clorhídrico.</p>'},
    {h:'Paso a paso', ej:'HCl(ac)'},
    {h:'La regla de oro', p:'<p>Ácido terminado en <b>-hídrico</b> → anión terminado en <b>-uro</b>.</p><dl class="cmp"><dt>fluorhídrico</dt><dd>fluoruro, F<sup>−</sup></dd><dt>bromhídrico</dt><dd>bromuro, Br<sup>−</sup></dd><dt>sulfhídrico</dt><dd>sulfuro, S<sup>2−</sup></dd><dt>cianhídrico</dt><dd>cianuro, CN<sup>−</sup></dd></dl>'},
    {h:'Comprueba', q:{t:'H<sub>2</sub>S(ac) se llama:', op:['ácido sulfhídrico','ácido sulfúrico','sulfuro de hidrógeno'], ex:'Sin oxígeno y en agua: -hídrico. El sulfúrico es H₂SO₄.'}}]},
  oxac:{ s:[
    {h:'H + elemento central + O', p:'<p>Los oxácidos tienen <b>oxígeno</b>. El elemento central suele ser un no metal, aunque también hay ácidos de cromo y manganeso.</p><p>Se nombran con «ácido» y una terminación que depende del <b>número de oxidación</b> del elemento central.</p>'},
    {h:'La escalera del cloro', p:'<dl class="esc"><dt>HClO<sub>4</sub></dt><dd>+7<b>ácido perclórico</b></dd><dt>HClO<sub>3</sub></dt><dd>+5<b>ácido clórico</b></dd><dt>HClO<sub>2</sub></dt><dd>+3<b>ácido cloroso</b></dd><dt>HClO</dt><dd>+1<b>ácido hipocloroso</b></dd></dl><p>A más oxígenos, mayor número de oxidación.</p>'},
    {h:'Paso a paso', ej:'H2SO4'},
    {h:'Memoriza estos cinco', p:'<dl class="cmp"><dt>HNO<sub>3</sub></dt><dd>nítrico</dd><dt>H<sub>2</sub>SO<sub>4</sub></dt><dd>sulfúrico</dd><dt>H<sub>2</sub>CO<sub>3</sub></dt><dd>carbónico</dd><dt>H<sub>3</sub>PO<sub>4</sub></dt><dd>fosfórico</dd><dt>HClO<sub>3</sub></dt><dd>clórico</dd></dl><p>Con un oxígeno menos, -ico pasa a -oso: H<sub>2</sub>SO<sub>3</sub> es sulfur<b>oso</b> y HNO<sub>2</sub> es nitr<b>oso</b>.</p>'},
    {h:'Comprueba', q:{t:'¿Cómo se llama HNO<sub>2</sub>?', op:['ácido nitroso','ácido nítrico','ácido nitrhídrico'], ex:'N: 2 × 2 − 1 = +3, el estado menor: -oso.'}}]},
  salbin:{ s:[
    {h:'Metal + no metal', p:'<p>Resultan de cambiar el hidrógeno de un hidrácido por un metal. El no metal termina en <b>-uro</b>.</p><p>La sal de mesa, NaCl, y el fluoruro de sodio de algunas pastas dentales son sales binarias.</p>'},
    {h:'Paso a paso', ej:'FeCl3'}, {h:'Así se nombran', tabla:['FeCl3','CaF2','SnCl4']},
    {h:'Raíces que confunden', p:'<dl class="cmp"><dt>S</dt><dd>sulf<b>uro</b>, no azufruro</dd><dt>N</dt><dd>nitr<b>uro</b></dd><dt>P</dt><dd>fosf<b>uro</b></dd><dt>C</dt><dd>carb<b>uro</b></dd><dt>Se</dt><dd>seleni<b>uro</b></dd></dl><p>Por comodidad, aquí también practicarás nitruros, fosfuros, carburos y cianuros.</p>'},
    {h:'Comprueba', q:{t:'El nombre Stock de CuCl<sub>2</sub> es:', op:['cloruro de cobre(II)','cloruro de cobre(I)','dicloruro de cobre'], ex:'Dos Cl⁻ exigen Cu²⁺. «Dicloruro de cobre» también es correcto, pero es el nombre sistemático.'}}]},
  binnm:{ s:[
    {h:'Dos no metales', p:'<p>No hay iones: los átomos comparten electrones. Como un mismo par puede formar varios compuestos, los <b>prefijos</b> son la forma más clara de nombrarlos.</p>'},
    {h:'¿Quién lleva -uro?', p:'<p>El elemento que se escribe a la <b>derecha</b>, que suele ser el más electronegativo.</p><p class="gf">CS<sub>2</sub></p><p style="text-align:center">disulf<b>uro</b> de carbono</p>'},
    {h:'Paso a paso', ej:'PCl5'}, {h:'Así se nombran', tabla:['PCl3','SF6','CCl4']},
    {h:'Comprueba', q:{t:'¿Qué fórmula tiene el tetrafluoruro de silicio?', op:['SiF<sub>4</sub>','Si<sub>4</sub>F','SiF<sub>2</sub>'], ex:'Tetra indica 4 flúor; silicio sin prefijo indica 1.'}}]},
  oxisal:{ s:[
    {h:'Metal + oxoanión', p:'<p>Se forman al sustituir <b>todos</b> los hidrógenos de un oxácido por un metal o por amonio.</p><p>El yeso, la piedra caliza (CaCO<sub>3</sub>) y los nitratos de los abonos son oxisales.</p>'},
    {h:'Del ácido a la sal', p:'<dl class="cmp"><dt>-oso</dt><dd>pasa a <b>-ito</b>: sulfuroso → sulfito</dd><dt>-ico</dt><dd>pasa a <b>-ato</b>: sulfúrico → sulfato</dd></dl><p>Un truco para recordarlo:</p><p class="gn">Cuando el <b>oso</b> toca el p<b>ito</b>, Per<b>ico</b> toca el silb<b>ato</b></p><p>Los prefijos hipo- y per- se conservan: hipocloroso → hipoclorito.</p>'},
    {h:'Paso a paso', ej:'Fe2(SO4)3'}, {h:'Así se nombran', tabla:['Fe2(SO4)3','CaCO3','NaClO']},
    {h:'Comprueba', q:{t:'¿Cómo se llama Ca(NO<sub>2</sub>)<sub>2</sub>?', op:['nitrito de calcio','nitrato de calcio','nitruro de calcio'], ex:'NO₂⁻ viene del ácido nitroso: -oso → -ito.'}}]},
  salac:{ s:[
    {h:'Queda hidrógeno en el anión', p:'<p>Un ácido con varios H puede perder solo una parte. El anión que resulta conserva hidrógeno.</p><p>El bicarbonato de cocina, <b>NaHCO<sub>3</sub></b>, es una sal ácida.</p>'},
    {h:'La carga cambia', p:'<p>Cada H<sup>+</sup> que se queda reduce en 1 la carga negativa.</p><dl class="esc"><dt>PO<sub>4</sub><sup>3−</sup></dt><dd><b>fosfato</b></dd><dt>HPO<sub>4</sub><sup>2−</sup></dt><dd><b>hidrogenofosfato</b></dd><dt>H<sub>2</sub>PO<sub>4</sub><sup>−</sup></dt><dd><b>dihidrogenofosfato</b></dd></dl>'},
    {h:'Paso a paso', ej:'Ca(HCO3)2'}, {h:'Así se nombran', tabla:['NaHCO3','KHSO4','NaH2PO4'], p:'<p>Se escribe en una sola palabra y sin tilde: <b>hidrogenocarbonato</b>.</p>'},
    {h:'Comprueba', q:{t:'KHSO<sub>3</sub> es:', op:['hidrogenosulfito de potasio','hidrogenosulfato de potasio','sulfito de potasio'], ex:'SO₃²⁻ es sulfito; con un H se convierte en HSO₃⁻, hidrogenosulfito.'}}]},
  hiddob:{ s:[
    {h:'Sales con agua', p:'<p>Algunas sales atrapan un número fijo de moléculas de agua en su cristal. Se escriben después de un punto centrado.</p><p class="gf">CuSO<sub>4</sub>·5H<sub>2</sub>O</p><p>Al calentarla pierde el agua y pasa de azul a casi blanca.</p>'},
    {h:'Paso a paso', ej:'CuSO4·5H2O'},
    {h:'Prefijos del agua', p:'<dl class="cmp"><dt>·2H<sub>2</sub>O</dt><dd>dihidratado</dd><dt>·5H<sub>2</sub>O</dt><dd>pentahidratado</dd><dt>·6H<sub>2</sub>O</dt><dd>hexahidratado</dd><dt>·7H<sub>2</sub>O</dt><dd>heptahidratado</dd><dt>·10H<sub>2</sub>O</dt><dd>decahidratado</dd></dl><p>La IUPAC escribe también la proporción: sulfato de cobre(II)—agua (1/5).</p>'},
    {h:'Sales dobles', ej:'KAl(SO4)2', p:'<p>Tienen dos cationes. En el nombre van en orden alfabético.</p>'},
    {h:'Comprueba', q:{t:'El sulfato de calcio dihidratado es:', op:['CaSO<sub>4</sub>·2H<sub>2</sub>O','Ca(HSO<sub>4</sub>)<sub>2</sub>','2CaSO<sub>4</sub>·H<sub>2</sub>O'], ex:'Di- se refiere a las moléculas de agua. Es el yeso.'}}]}
};
FAMILIAS.forEach(f => Object.assign(LECCIONES[f.id], { n:f.n, c:f.c, tx:f.tx, d:f.gen, fam:f.id }));
const BASES = ['simbolos','oxidacion','cruce','sistemas'];
