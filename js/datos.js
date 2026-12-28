/* Datos químicos. Para agregar compuestos, edite las listas de COMPUESTOS al final. */
const TIPOS = {
  nm: 'No metales', hal: 'Halógenos', gn: 'Gases nobles', alc: 'Alcalinos',
  alt: 'Alcalinotérreos', met: 'Metales de transición', pm: 'Otros metales', sm: 'Semimetales'
};
/* símbolo, nombre, Z, tipo, números de oxidación comunes, dato, [otros nombres aceptados] */
const ELEMENTOS = [
  ['H','hidrógeno',1,'nm','+1, −1','El elemento más abundante del universo. Con metales activos actúa con −1.'],
  ['He','helio',2,'gn','0','Llena globos y enfría los imanes de los equipos de resonancia.'],
  ['Li','litio',3,'alc','+1','Está en las baterías de los celulares.'],
  ['Be','berilio',4,'alt','+2','Forma parte de la esmeralda.'],
  ['B','boro',5,'sm','+3','Da resistencia térmica al vidrio de laboratorio.'],
  ['C','carbono',6,'nm','+4, +2, −4','Diamante y grafito son carbono puro.'],
  ['N','nitrógeno',7,'nm','−3, +1 a +5','Constituye cerca del 78 % del aire.'],
  ['O','oxígeno',8,'nm','−2 (−1 en peróxidos)','Su número de oxidación habitual es −2.'],
  ['F','flúor',9,'hal','−1','El elemento más electronegativo: siempre actúa con −1 en sus compuestos.'],
  ['Ne','neón',10,'gn','0','Produce la luz rojo anaranjada de los rótulos.'],
  ['Na','sodio',11,'alc','+1','Su símbolo viene del latín natrium. Está en la sal de mesa.'],
  ['Mg','magnesio',12,'alt','+2','Es el centro de la molécula de clorofila.'],
  ['Al','aluminio',13,'pm','+3','El metal más abundante de la corteza terrestre.'],
  ['Si','silicio',14,'sm','+4, −4','Base de los chips y de la arena de playa.'],
  ['P','fósforo',15,'nm','−3, +3, +5','Presente en los huesos y en el ADN.'],
  ['S','azufre',16,'nm','−2, +4, +6','Su raíz para nombrar es sulf-: sulfuro, sulfato.'],
  ['Cl','cloro',17,'hal','−1, +1, +3, +5, +7','Desinfecta el agua potable.'],
  ['Ar','argón',18,'gn','0','Protege el metal caliente durante la soldadura.'],
  ['K','potasio',19,'alc','+1','Su símbolo viene del latín kalium.'],
  ['Ca','calcio',20,'alt','+2','Está en huesos, conchas y piedra caliza.'],
  ['Ti','titanio',22,'met','+4, +3, +2','Ligero y resistente: prótesis y aviones.'],
  ['Cr','cromo',24,'met','+2, +3, +6','Da brillo y protección al acero inoxidable.'],
  ['Mn','manganeso',25,'met','+2, +3, +4, +6, +7','No lo confundas con el magnesio (Mg).'],
  ['Fe','hierro',26,'met','+2, +3','Del latín ferrum: de ahí ferroso y férrico.'],
  ['Co','cobalto',27,'met','+2, +3','Sus sales dan el azul a vidrios y cerámicas.'],
  ['Ni','níquel',28,'met','+2, +3','Se usa en monedas y baterías recargables.'],
  ['Cu','cobre',29,'met','+1, +2','Del latín cuprum: de ahí cuproso y cúprico.'],
  ['Zn','zinc',30,'met','+2','Recubre el acero galvanizado.',['cinc']],
  ['As','arsénico',33,'sm','−3, +3, +5','Tóxico; históricamente usado en pigmentos.'],
  ['Se','selenio',34,'nm','−2, +4, +6','Nutriente necesario en cantidades muy pequeñas.'],
  ['Br','bromo',35,'hal','−1, +1, +5','Único no metal líquido a temperatura ambiente.'],
  ['Kr','kriptón',36,'gn','0 (+2)','Se usa en algunas lámparas.',['criptón']],
  ['Rb','rubidio',37,'alc','+1','Se emplea en relojes atómicos.'],
  ['Sr','estroncio',38,'alt','+2','Da el color rojo a los fuegos artificiales.'],
  ['Ag','plata',47,'met','+1','Del latín argentum.'],
  ['Cd','cadmio',48,'met','+2','Metal tóxico usado en baterías Ni-Cd.'],
  ['Sn','estaño',50,'pm','+2, +4','Del latín stannum: estannoso y estánnico.'],
  ['Sb','antimonio',51,'sm','−3, +3, +5','Del latín stibium.'],
  ['Te','telurio',52,'sm','−2, +4, +6','Se usa en paneles solares.',['teluro']],
  ['I','yodo',53,'hal','−1, +1, +5, +7','La tiroides lo necesita; se agrega a la sal.',['iodo']],
  ['Xe','xenón',54,'gn','0 (+2, +4, +6)','Se usa en faros y flashes.'],
  ['Cs','cesio',55,'alc','+1','Define el segundo en los relojes atómicos.'],
  ['Ba','bario',56,'alt','+2','El sulfato de bario se usa en radiografías.'],
  ['W','wolframio',74,'met','+6','Filamento de los bombillos incandescentes.',['tungsteno']],
  ['Pt','platino',78,'met','+2, +4','Catalizador en los autos.'],
  ['Au','oro',79,'met','+1, +3','Del latín aurum: auroso y áurico.'],
  ['Hg','mercurio',80,'met','+1, +2','Metal líquido. Del latín hydrargyrum.'],
  ['Pb','plomo',82,'pm','+2, +4','Del latín plumbum: plumboso y plúmbico.'],
  ['Bi','bismuto',83,'pm','+3, +5','Forma cristales de colores escalonados.'],
  ['U','uranio',92,'met','+4, +6','Combustible de las centrales nucleares.']
].map(([s,n,z,t,ox,dat,alt=[]]) => ({ s,n,z,t,ox,dat,alt }));

/* f: fórmula, q: carga, n: nombre, r: romano (solo si tiene varios números de oxidación), trad/adj: adjetivo tradicional */
const CATIONES = {
  Li:{f:'Li',q:1,n:'litio',adj:'lítico'}, Na:{f:'Na',q:1,n:'sodio',adj:'sódico'}, K:{f:'K',q:1,n:'potasio',adj:'potásico'},
  Rb:{f:'Rb',q:1,n:'rubidio',adj:'rubídico'}, Cs:{f:'Cs',q:1,n:'cesio',adj:'césico'}, Ag:{f:'Ag',q:1,n:'plata',adj:'argéntico'},
  NH4:{f:'NH4',q:1,n:'amonio',adj:'amónico',poly:1},
  Be:{f:'Be',q:2,n:'berilio',adj:'berílico'}, Mg:{f:'Mg',q:2,n:'magnesio',adj:'magnésico'}, Ca:{f:'Ca',q:2,n:'calcio',adj:'cálcico'},
  Sr:{f:'Sr',q:2,n:'estroncio',adj:'estróncico'}, Ba:{f:'Ba',q:2,n:'bario',adj:'bárico'}, Zn:{f:'Zn',q:2,n:'zinc',adj:'zíncico'},
  Cd:{f:'Cd',q:2,n:'cadmio',adj:'cádmico'}, Al:{f:'Al',q:3,n:'aluminio',adj:'alumínico'},
  Cu1:{f:'Cu',q:1,n:'cobre',r:'I',trad:'cuproso'}, Cu2:{f:'Cu',q:2,n:'cobre',r:'II',trad:'cúprico'},
  Hg1:{f:'Hg2',q:2,n:'mercurio',r:'I',trad:'mercurioso',poly:1,sis:'dimercurio'}, Hg2:{f:'Hg',q:2,n:'mercurio',r:'II',trad:'mercúrico'},
  Au1:{f:'Au',q:1,n:'oro',r:'I',trad:'auroso'}, Au3:{f:'Au',q:3,n:'oro',r:'III',trad:'áurico'},
  Fe2:{f:'Fe',q:2,n:'hierro',r:'II',trad:'ferroso'}, Fe3:{f:'Fe',q:3,n:'hierro',r:'III',trad:'férrico'},
  Co2:{f:'Co',q:2,n:'cobalto',r:'II',trad:'cobaltoso'}, Co3:{f:'Co',q:3,n:'cobalto',r:'III',trad:'cobáltico'},
  Ni2:{f:'Ni',q:2,n:'níquel',r:'II',trad:'niqueloso'}, Ni3:{f:'Ni',q:3,n:'níquel',r:'III',trad:'niquélico'},
  Cr2:{f:'Cr',q:2,n:'cromo',r:'II',trad:'cromoso'}, Cr3:{f:'Cr',q:3,n:'cromo',r:'III',trad:'crómico'}, Cr6:{f:'Cr',q:6,n:'cromo',r:'VI'},
  Mn2:{f:'Mn',q:2,n:'manganeso',r:'II',trad:'manganoso'}, Mn3:{f:'Mn',q:3,n:'manganeso',r:'III',trad:'mangánico'},
  Mn4:{f:'Mn',q:4,n:'manganeso',r:'IV'}, Mn7:{f:'Mn',q:7,n:'manganeso',r:'VII'},
  Sn2:{f:'Sn',q:2,n:'estaño',r:'II',trad:'estannoso'}, Sn4:{f:'Sn',q:4,n:'estaño',r:'IV',trad:'estánnico'},
  Pb2:{f:'Pb',q:2,n:'plomo',r:'II',trad:'plumboso'}, Pb4:{f:'Pb',q:4,n:'plomo',r:'IV',trad:'plúmbico'},
  Pt2:{f:'Pt',q:2,n:'platino',r:'II',trad:'platinoso'}, Pt4:{f:'Pt',q:4,n:'platino',r:'IV',trad:'platínico'},
  Ti2:{f:'Ti',q:2,n:'titanio',r:'II'}, Ti4:{f:'Ti',q:4,n:'titanio',r:'IV',trad:'titánico'}
};

/* g: grupo; sys: nombre sistemático del oxoanión; ac: ácido de origen; alt: nombres tradicionales alternativos */
const ANIONES = {
  H:{f:'H',q:1,n:'hidruro',g:'mono'}, F:{f:'F',q:1,n:'fluoruro',g:'mono',ac:'fluorhídrico'}, Cl:{f:'Cl',q:1,n:'cloruro',g:'mono',ac:'clorhídrico'},
  Br:{f:'Br',q:1,n:'bromuro',g:'mono',ac:'bromhídrico'}, I:{f:'I',q:1,n:'yoduro',g:'mono',ac:'yodhídrico'},
  O:{f:'O',q:2,n:'óxido',g:'mono'}, S:{f:'S',q:2,n:'sulfuro',g:'mono',ac:'sulfhídrico'}, Se:{f:'Se',q:2,n:'seleniuro',g:'mono',ac:'selenhídrico'},
  Te:{f:'Te',q:2,n:'telururo',g:'mono',ac:'telurhídrico'},
  N:{f:'N',q:3,n:'nitruro',g:'mono'}, P:{f:'P',q:3,n:'fosfuro',g:'mono'}, C:{f:'C',q:4,n:'carburo',g:'mono'},
  O2:{f:'O2',q:2,n:'peróxido',g:'otros',poly:1}, OH:{f:'OH',q:1,n:'hidróxido',g:'otros',poly:1},
  CN:{f:'CN',q:1,n:'cianuro',g:'otros',poly:1,ac:'cianhídrico'}, SCN:{f:'SCN',q:1,n:'tiocianato',g:'otros',poly:1},
  AcO:{f:'CH3COO',q:1,n:'acetato',g:'otros',poly:1,ac:'acético',alt:['etanoato']},
  S2O3:{f:'S2O3',q:2,n:'tiosulfato',g:'otros',poly:1,ac:'tiosulfúrico'},
  ClO:{f:'ClO',q:1,n:'hipoclorito',g:'oxo',poly:1,sys:'oxidoclorato',ac:'hipocloroso'},
  ClO2:{f:'ClO2',q:1,n:'clorito',g:'oxo',poly:1,sys:'dioxidoclorato',ac:'cloroso'},
  ClO3:{f:'ClO3',q:1,n:'clorato',g:'oxo',poly:1,sys:'trioxidoclorato',ac:'clórico'},
  ClO4:{f:'ClO4',q:1,n:'perclorato',g:'oxo',poly:1,sys:'tetraoxidoclorato',ac:'perclórico'},
  BrO:{f:'BrO',q:1,n:'hipobromito',g:'oxo',poly:1,sys:'oxidobromato',ac:'hipobromoso'},
  BrO3:{f:'BrO3',q:1,n:'bromato',g:'oxo',poly:1,sys:'trioxidobromato',ac:'brómico'},
  IO3:{f:'IO3',q:1,n:'yodato',g:'oxo',poly:1,sys:'trioxidoyodato',ac:'yódico'},
  IO4:{f:'IO4',q:1,n:'peryodato',g:'oxo',poly:1,sys:'tetraoxidoyodato',ac:'peryódico'},
  NO2:{f:'NO2',q:1,n:'nitrito',g:'oxo',poly:1,sys:'dioxidonitrato',ac:'nitroso'},
  NO3:{f:'NO3',q:1,n:'nitrato',g:'oxo',poly:1,sys:'trioxidonitrato',ac:'nítrico'},
  MnO4:{f:'MnO4',q:1,n:'permanganato',g:'oxo',poly:1,sys:'tetraoxidomanganato',ac:'permangánico'},
  SO3:{f:'SO3',q:2,n:'sulfito',g:'oxo',poly:1,sys:'trioxidosulfato',ac:'sulfuroso'},
  SO4:{f:'SO4',q:2,n:'sulfato',g:'oxo',poly:1,sys:'tetraoxidosulfato',ac:'sulfúrico'},
  CO3:{f:'CO3',q:2,n:'carbonato',g:'oxo',poly:1,sys:'trioxidocarbonato',ac:'carbónico'},
  SiO3:{f:'SiO3',q:2,n:'metasilicato',g:'oxo',poly:1,sys:'trioxidosilicato',ac:'metasilícico',alt:['silicato']},
  CrO4:{f:'CrO4',q:2,n:'cromato',g:'oxo',poly:1,sys:'tetraoxidocromato',ac:'crómico'},
  Cr2O7:{f:'Cr2O7',q:2,n:'dicromato',g:'oxo',poly:1,sys:'heptaoxidodicromato',ac:'dicrómico'},
  MnO42:{f:'MnO4',q:2,n:'manganato',g:'oxo',poly:1,sys:'tetraoxidomanganato',ac:'mangánico'},
  PO4:{f:'PO4',q:3,n:'fosfato',g:'oxo',poly:1,sys:'tetraoxidofosfato',ac:'fosfórico',alt:['ortofosfato']},
  AsO4:{f:'AsO4',q:3,n:'arseniato',g:'oxo',poly:1,sys:'tetraoxidoarsenato',ac:'arsénico',alt:['arsenato']},
  BO3:{f:'BO3',q:3,n:'borato',g:'oxo',poly:1,sys:'trioxidoborato',ac:'bórico',alt:['ortoborato']},
  HCO3:{f:'HCO3',q:1,n:'hidrogenocarbonato',g:'hid',poly:1,trad:['bicarbonato','carbonato ácido']},
  HSO4:{f:'HSO4',q:1,n:'hidrogenosulfato',g:'hid',poly:1,trad:['bisulfato','sulfato ácido']},
  HSO3:{f:'HSO3',q:1,n:'hidrogenosulfito',g:'hid',poly:1,trad:['bisulfito','sulfito ácido']},
  HS:{f:'HS',q:1,n:'hidrogenosulfuro',g:'hid',poly:1,trad:['bisulfuro','sulfuro ácido']},
  HPO4:{f:'HPO4',q:2,n:'hidrogenofosfato',g:'hid',poly:1,trad:['fosfato ácido','fosfato monoácido']},
  H2PO4:{f:'H2PO4',q:1,n:'dihidrogenofosfato',g:'hid',poly:1,trad:['fosfato diácido']}
};
const GRUPOS_ANION = {
  mono:['Monoatómicos','Raíz del no metal + -uro. Excepción: el oxígeno forma óxido.'],
  oxo:['Oxoaniones','No metal (o metal) unido a oxígeno. Terminan en -ito o -ato.'],
  hid:['Con hidrógeno','Quedan cuando un ácido con varios H no los pierde todos.'],
  otros:['Otros muy usados','Nombres propios que conviene memorizar.']
};

const FAMILIAS = [
  {id:'oxmet', n:'Óxidos metálicos', c:'#a8391a', ej:'Fe2O3', gen:'Metal + O²⁻'},
  {id:'oxnomet', n:'Óxidos no metálicos', c:'#46505c', ej:'CO2', gen:'No metal + O'},
  {id:'perox', n:'Peróxidos', c:'#0a7392', ej:'H2O2', gen:'Metal + O₂²⁻'},
  {id:'hidruros', n:'Hidruros', c:'#5b4a9e', ej:'NaH', gen:'Elemento + H'},
  {id:'hidrox', n:'Hidróxidos', c:'#1779a8', ej:'Ca(OH)2', gen:'Metal + OH⁻'},
  {id:'hidrac', n:'Hidrácidos', c:'#c41f4b', ej:'HCl(ac)', gen:'H + no metal, en agua'},
  {id:'oxac', n:'Oxácidos', c:'#8a1455', ej:'H2SO4', gen:'H + no metal + O'},
  {id:'salbin', n:'Sales binarias', c:'#ffd21f', tx:'#1b1b1b', ej:'NaCl', gen:'Metal + no metal'},
  {id:'binnm', n:'Binarios entre no metales', c:'#2c333b', ej:'PCl5', gen:'No metal + no metal'},
  {id:'oxisal', n:'Oxisales', c:'#0b5ad0', ej:'CuSO4', gen:'Metal + oxoanión'},
  {id:'salac', n:'Sales ácidas', c:'#00705f', ej:'NaHCO3', gen:'Metal + anión con H'},
  {id:'hiddob', n:'Hidratadas y dobles', c:'#c93a70', ej:'CuSO4·5H2O', gen:'Sal · agua / dos metales'}
];

/* --- COMPUESTOS: "catión anión", separados por coma --- */
const PARES = {
  oxmet:'Li O,Na O,K O,Ag O,Be O,Mg O,Ca O,Sr O,Ba O,Zn O,Cd O,Al O,Cu1 O,Cu2 O,Fe2 O,Fe3 O,Co2 O,Co3 O,Ni2 O,Cr2 O,Cr3 O,Cr6 O,Mn2 O,Mn3 O,Mn4 O,Mn7 O,Sn2 O,Sn4 O,Pb2 O,Pb4 O,Hg2 O,Au3 O,Pt4 O,Ti4 O',
  perox:'Li O2,Na O2,K O2,Mg O2,Ca O2,Sr O2,Ba O2,Zn O2,Cu2 O2',
  hidruros:'Li H,Na H,K H,Rb H,Cs H,Mg H,Ca H,Sr H,Ba H,Al H,Zn H,Cu1 H,Ti2 H',
  hidrox:'Li OH,Na OH,K OH,Rb OH,Cs OH,NH4 OH,Mg OH,Ca OH,Sr OH,Ba OH,Zn OH,Cd OH,Al OH,Fe2 OH,Fe3 OH,Cu2 OH,Co2 OH,Ni2 OH,Cr3 OH,Mn2 OH,Sn2 OH,Pb2 OH',
  salbin:'Na Cl,K Cl,Li F,Na F,Ca F,K Br,Ag Br,K I,Na I,Ag Cl,NH4 Cl,Mg Cl,Ca Cl,Ba Cl,Zn Cl,Al Cl,Al F,Fe2 Cl,Fe3 Cl,Fe3 Br,Cu1 Cl,Cu2 Cl,Cu1 I,Cu2 Br,Co2 Cl,Ni2 Cl,Cr3 Cl,Mn2 Cl,Sn2 Cl,Sn4 Cl,Sn2 F,Pb2 I,Pb2 Cl,Hg1 Cl,Hg2 Cl,Au3 Cl,Pt4 Cl,Na S,K S,Ag S,Zn S,Cd S,Ca S,Fe2 S,Cu1 S,Cu2 S,Pb2 S,Hg2 S,Ni2 S,Al S,Fe3 S,Sn4 S,Li N,Mg N,Ca N,Al N,Ca P,Al P,Zn P,Al C,Na Se,Na CN,K CN',
  oxisal:'Na ClO,Ca ClO,Na ClO2,K ClO3,Na ClO3,K ClO4,NH4 ClO4,K BrO3,K IO3,Na IO4,Na NO2,K NO2,Na NO3,K NO3,Ag NO3,NH4 NO3,Ca NO3,Ba NO3,Al NO3,Pb2 NO3,Cu2 NO3,Fe3 NO3,Co2 NO3,Zn NO3,Na SO3,Ca SO3,Na SO4,K SO4,NH4 SO4,Mg SO4,Ca SO4,Ba SO4,Zn SO4,Al SO4,Cu2 SO4,Fe2 SO4,Fe3 SO4,Ni2 SO4,Mn2 SO4,Cr3 SO4,Pb2 SO4,Li CO3,Na CO3,K CO3,NH4 CO3,Mg CO3,Ca CO3,Ba CO3,Zn CO3,Fe2 CO3,Cu2 CO3,Pb2 CO3,Na SiO3,Ca SiO3,K CrO4,Pb2 CrO4,Ag CrO4,K Cr2O7,NH4 Cr2O7,K MnO4,K MnO42,Na PO4,Ca PO4,Al PO4,Ag PO4,Mg PO4,Zn PO4,NH4 PO4,Fe3 PO4,Na AsO4,Na S2O3,K SCN,Na AcO,Pb2 AcO',
  salac:'Na HCO3,K HCO3,NH4 HCO3,Ca HCO3,Mg HCO3,Fe2 HCO3,Na HSO4,K HSO4,Cs HSO4,Na HSO3,Ca HSO3,K HSO3,Na HS,K HS,Na HPO4,K HPO4,Ca HPO4,NH4 HPO4,Na H2PO4,K H2PO4,Ca H2PO4,NH4 H2PO4,Ba HCO3'
};
/* no metal, n, otro, m, nombre tradicional, [otros aceptados] */
const COVALENTES = {
  oxnomet:[['C',1,'O',1],['C',1,'O',2,'anhídrido carbónico'],['S',1,'O',2,'anhídrido sulfuroso'],['S',1,'O',3,'anhídrido sulfúrico'],
    ['N',2,'O',1,'óxido nitroso'],['N',1,'O',1,'óxido nítrico'],['N',2,'O',3,'anhídrido nitroso'],['N',1,'O',2],['N',2,'O',4],['N',2,'O',5,'anhídrido nítrico'],
    ['P',2,'O',3,'anhídrido fosforoso'],['P',2,'O',5,'anhídrido fosfórico'],['Si',1,'O',2,'anhídrido silícico',['sílice']],['B',2,'O',3,'anhídrido bórico'],
    ['As',2,'O',3,'anhídrido arsenioso'],['As',2,'O',5,'anhídrido arsénico'],['Se',1,'O',2,'anhídrido selenioso'],['Se',1,'O',3,'anhídrido selénico'],['Te',1,'O',2,'anhídrido teluroso'],
    ['O',1,'F',2],['O',1,'Cl',2,'anhídrido hipocloroso',['monóxido de dicloro','óxido de dicloro','óxido de cloro(I)']],
    ['O',7,'Cl',2,'anhídrido perclórico',['heptaóxido de dicloro','óxido de cloro(VII)']]],
  binnm:[['C',1,'Cl',4],['C',1,'F',4],['C',1,'S',2],['Si',1,'Cl',4],['Si',1,'F',4],['Si',1,'C',1],['P',1,'Cl',3],['P',1,'Cl',5],['P',1,'Br',3],['P',1,'I',3],['P',1,'F',5],
    ['S',1,'F',4],['S',1,'F',6],['S',1,'Cl',2],['B',1,'F',3],['B',1,'Cl',3],['B',1,'N',1],['N',1,'F',3],['N',1,'Cl',3],['As',1,'Cl',3],['Br',1,'F',5],['I',1,'F',7],['Xe',1,'F',4]]
};
const HIDRUROS_NM = [
  ['NH3','trihidruro de nitrógeno','azano','amoníaco',['amoniaco']], ['PH3','trihidruro de fósforo','fosfano','',['fosfina']],
  ['AsH3','trihidruro de arsénico','arsano','',['arsina']], ['SbH3','trihidruro de antimonio','estibano','',['estibina']],
  ['BH3','trihidruro de boro','borano',''], ['CH4','tetrahidruro de carbono','metano','',['carbano']],
  ['SiH4','tetrahidruro de silicio','silano',''], ['GeH4','tetrahidruro de germanio','germano',''], ['H2O','óxido de dihidrógeno','oxidano','agua',['monóxido de dihidrógeno']]
];
const HIDRACIDOS = [['HF','F'],['HCl','Cl'],['HBr','Br'],['HI','I'],['H2S','S'],['H2Se','Se'],['H2Te','Te'],['HCN','CN']];
/* fórmula, nombre del ácido, elemento central, nombre de hidrógeno (IUPAC), [otros] */
const OXACIDOS = [
  ['HClO','hipocloroso','Cl','oxidoclorato'],['HClO2','cloroso','Cl','dioxidoclorato'],['HClO3','clórico','Cl','trioxidoclorato'],['HClO4','perclórico','Cl','tetraoxidoclorato'],
  ['HBrO','hipobromoso','Br','oxidobromato'],['HBrO3','brómico','Br','trioxidobromato'],['HBrO4','perbrómico','Br','tetraoxidobromato'],
  ['HIO','hipoyodoso','I','oxidoyodato'],['HIO3','yódico','I','trioxidoyodato'],['HIO4','peryódico','I','tetraoxidoyodato'],
  ['H2SO3','sulfuroso','S','trioxidosulfato'],['H2SO4','sulfúrico','S','tetraoxidosulfato'],['H2S2O7','disulfúrico','S','',['ácido pirosulfúrico']],
  ['H2SeO3','selenioso','Se','trioxidoselenato'],['H2SeO4','selénico','Se','tetraoxidoselenato'],
  ['HNO2','nitroso','N','dioxidonitrato'],['HNO3','nítrico','N','trioxidonitrato'],
  ['H3PO3','fosforoso','P','trioxidofosfato',['ácido ortofosforoso','ácido fosfónico']],['H3PO4','fosfórico','P','tetraoxidofosfato',['ácido ortofosfórico']],
  ['HPO3','metafosfórico','P','trioxidofosfato'],['H4P2O7','difosfórico','P','',['ácido pirofosfórico']],
  ['H3AsO3','arsenioso','As','trioxidoarsenato'],['H3AsO4','arsénico','As','tetraoxidoarsenato'],
  ['H2CO3','carbónico','C','trioxidocarbonato'],['H4SiO4','silícico','Si','tetraoxidosilicato',['ácido ortosilícico']],['H2SiO3','metasilícico','Si','trioxidosilicato'],
  ['H3BO3','bórico','B','trioxidoborato',['ácido ortobórico']],
  ['H2CrO4','crómico','Cr','tetraoxidocromato'],['H2Cr2O7','dicrómico','Cr','heptaoxidodicromato'],['HMnO4','permangánico','Mn','tetraoxidomanganato'],['H2MnO4','mangánico','Mn','tetraoxidomanganato']
];
const HIDRATOS = [['Cu2 SO4',5],['Ca SO4',2],['Mg SO4',7],['Fe2 SO4',7],['Zn SO4',7],['Na CO3',10],['Co2 Cl',6],['Ba Cl',2],['Mg Cl',6],['Na SO4',10]];
/* fórmula, anión, catión 1, catión 2 (orden alfabético), [fórmulas equivalentes] */
const DOBLES = [
  ['KAl(SO4)2','SO4','aluminio','potasio',['AlK(SO4)2']],['CaMg(CO3)2','CO3','calcio','magnesio',['MgCa(CO3)2']],
  ['KNaCO3','CO3','potasio','sodio',['NaKCO3']],['KNaSO4','SO4','potasio','sodio',['NaKSO4']],
  ['MgNH4PO4','PO4','amonio','magnesio',['NH4MgPO4']],['LiNaCO3','CO3','litio','sodio',['NaLiCO3']],['KMgF3','F','magnesio','potasio',['MgKF3']]
];
