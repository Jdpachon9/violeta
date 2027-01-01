/* El riesgo de un conductor, con el modelo explicable del proyecto siniestralidad-seguros: los siniestros que se esperan en un año son
   los del perfil de referencia, multiplicados por lo que pesa cada una de seis características. El modelo se entrenó con 677.991 pólizas
   de autos de Francia, así que muestra qué mueve el riesgo y no lo que cuesta un seguro en Colombia. */
(function (raiz) {
  'use strict';
  const nodo = typeof require !== 'undefined', X = raiz.Texto || (nodo ? require('../motor/texto.js') : null), B = raiz.TemasSeguros1 || (nodo ? require('./temas.js') : null);
  const {TEMAS} = B, {numeros, dec} = X;

  /* resultados/factores_explicables.json. En las tablas, cada fila trae el límite superior del rango y lo que multiplica */
  const M = {
    base: .053465, promedio: .073736,
    edad: [[20, 1.271], [25, .7594], [30, .5872], [40, .6988], [50, 1], [60, .9733], [70, .9274], [200, .977]],
    anos: [[0, .8496], [2, .9168], [5, .958], [10, 1], [15, .8946], [200, .7136]],
    cc: [[1300, .9475], [1800, 1], [2500, 1.0616], [99999, 1.1578]],
    zona: {rural: .8335, municipio: 1, intermedia: 1.1557, grande: 1.2661},
    limpio: [[0, 4.4936], [7, 2.59], [13, 1.9642], [200, 1]], reciente: 7.6795, diesel: 1.1843
  };
  const en = (tabla, v) => tabla.find(([tope]) => v <= tope)[1], prob = f => 1 - Math.exp(-f);
  function calcula({edad, limpio, circula, modelo, cc, combustible}, ano) {
    const partes = [
      {id: 'limpio', x: limpio === 'reciente' ? M.reciente : en(M.limpio, limpio)}, {id: 'edad', x: en(M.edad, edad)}, {id: 'circula', x: M.zona[circula]},
      {id: 'modelo', x: en(M.anos, Math.max(0, ano - modelo))}, {id: 'cc', x: en(M.cc, cc)}, {id: 'combustible', x: combustible === 'diesel' ? M.diesel : 1}
    ], f = partes.reduce((a, p) => a * p.x, M.base);
    return {f, de100: Math.round(prob(f) * 100), promedio: Math.round(prob(M.promedio) * 100), relativo: f / M.promedio, partes: partes.filter(p => Math.abs(Math.log(p.x)) > .05).sort((a, b) => Math.abs(Math.log(b.x)) - Math.abs(Math.log(a.x)))};
  }

  const ZONA = {rural: 'zona rural', municipio: 'un municipio', intermedia: 'una ciudad intermedia', grande: 'una gran ciudad'};
  const circula = t => /\b(rural|campo|vereda|finca|corregimiento)\b/.test(t) ? 'rural' : /\b(gran ciudad|ciudad grande|capital|bogota|medellin|cali|barranquilla|cartagena|bucaramanga|cucuta|soledad|soacha|area metropolitana)\b/.test(t) ? 'grande' : /\b(intermedia|mediana|ibague|neiva|pereira|manizales|armenia|villavicencio|santa marta|pasto|monteria|popayan|tunja|valledupar|sincelejo|riohacha|palmira|yopal|florencia|quibdo|ciudad)\b/.test(t) ? 'intermedia' : /\b(municipio|pueblo|pueblito)\b/.test(t) ? 'municipio' : undefined;
  const HACE_POCO = /\b(hace (poco|(un|unos|una|unas|1|2|3|4|5|6|7|8|9|10|11|dos|tres|cuatro|cinco|seis|pocos|algunos) (mes(es)?|semanas?|dias?)|(un|1) ano|(dos|2) anos)|reciente(mente)?|este ano|el (ano|mes) pasado|ayer|anoche|la semana pasada)\b/, TUVO = /\b(tuve|tuvimos|choque|chocaron|chocado|me chocaron|estrell\w+|siniestro|accidente|reclam\w+|si,? uno|uno)\b/;
  const AJENA = /\b(me|nos) (choc|estrell|peg|golpe|di)(aron|ieron|o)\b|\b(culpa|responsabilidad) (fue |era |es )?(de|del) (el |la |un |una )?otr[oa]\b|\bno (fue|tuve) (mi |la )?culpa\b/;
  const limpio = (t, sola, c, d) => {
    if (AJENA.test(t)) return undefined;
    const s = numeros(t), n = (s.match(/\b(\d{1,2})\b(?! ?(?:mes|semana|dia))/) || [])[1];
    if (/\b(nunca|jamas|ningun[oa]?|cero siniestros|cero choques|no he (tenido|chocado|reclamado))\b/.test(t) && !n) { const n = Math.min(20, Math.max(1, (d.edad || 30) - 18)); return sola || /\b(choc\w+|siniestr\w+|accident\w+|reclam\w+)\b/.test(t) ? {set: {limpio: n, desde18: true}} : undefined; }
    if (HACE_POCO.test(t) && (sola || TUVO.test(t))) return 'reciente';
    if (/\b(primer (carro|seguro)|recien (empiezo|empece|saque|asegurad[oa])|apenas empiezo|no tengo seguro|nunca he tenido seguro|estoy empezando)\b/.test(t)) return 0;
    if (n !== undefined && (sola || /\b(sin (chocar|siniestros?|accidentes?|reclamar|reclamos?)|asegurad[oa])\b/.test(t)) && +n <= 70) return /\bmas de\b/.test(t) ? +n + 1 : +n;
    return undefined;
  };
  const cilindros = (t, sola) => { const s = numeros(t).replace(/(\d)\.(\d{3})\b/g, '$1$2'), n = [...s.matchAll(/\b(\d{3,4})\b/g)].map(m => +m[1]).find(v => v >= 600 && v <= 8000 && !(v >= 1970 && v <= 2035 && !/\bcc\b|cilindr/.test(s))), l = s.match(/\b(\d)[.,](\d)\b/); return n && (sola || /\bcc\b|cilindr/.test(s)) ? n : l && sola ? +l[1] * 1000 + +l[2] * 100 : undefined; };

  const baja = x => `lo baja un ${Math.round((1 - x) * 100)} %`, sube = x => x >= 1.95 ? `lo multiplica por ${dec(Math.round(x * 10) / 10)}` : `lo sube un ${Math.round((x - 1) * 100)} %`, mueve = x => x < 1 ? baja(x) : sube(x);
  const DICE = {
    limpio: (x, d) => d.limpio === 'reciente' ? `Haber tenido un siniestro hace poco ${sube(x)}, frente a quien lleva más de 13 años sin ninguno.` : `Llevar ${d.limpio ? `${d.limpio} ${d.limpio === 1 ? 'año' : 'años'} sin siniestros` : 'poco tiempo con seguro'} ${sube(x)}, frente a quien lleva más de 13.`,
    edad: (x, d) => `Tener ${d.edad} años ${mueve(x)}, frente a una persona de 41 a 50.`,
    circula: (x, d) => `Circular en ${ZONA[d.circula]} ${mueve(x)}, frente a un municipio pequeño.`,
    modelo: x => `La antigüedad del carro ${mueve(x)}, frente a uno de 6 a 10 años.`,
    cc: x => `El cilindraje ${mueve(x)}, frente a uno de 1.300 a 1.800 cc.`,
    combustible: x => `Usar diésel ${mueve(x)}, frente a la gasolina.`
  };

  const PIDE = ['edad', 'limpio', 'circula', 'modelo', 'cc', 'combustible'];
  TEMAS.riesgo = {
    nombre: 'tu riesgo como conductor', corto: 'Mi riesgo al conducir', describe: 'estimar la probabilidad de que un conductor tenga un siniestro en un año', cruza: ['auto'],
    abre: 'Con gusto. Son seis preguntas cortas, y el cálculo lo hace un modelo entrenado con 677.991 pólizas de autos de Francia.', ofrece: '¿Calculamos qué tan probable es que tengas un siniestro?',
    chips: ['Seguro para el carro', '¿Me bajan el precio si no reclamo?', 'Otro seguro'],
    preguntas: [
      {id: 'edad', rotulo: 'Edad', di: v => `${v} años`, texto: '¿Cuántos años tienes?', otra: 'Dime tu edad en años, desde los 18.', chips: ['22', '35', '48', '65'], porque: 'En el modelo, la edad cambia bastante el resultado.', lee: (t, sola) => { const n = X.edad(t, sola); return n >= 18 && n < 100 ? n : undefined; }, nose: {valor: 40, texto: 'Sigo con 40 años, y me corriges cuando quieras.'}},
      {id: 'limpio', rotulo: 'Historial', di: v => v === 'reciente' ? 'un siniestro en los últimos dos años' : `${v} ${v === 1 ? 'año' : 'años'} con seguro y sin siniestros`, texto: '¿Cuántos años llevas con seguro sin un siniestro por culpa tuya? Si tuviste uno en los últimos dos años, dímelo.', otra: 'Dime cuántos años llevas sin un choque por culpa tuya, o si tuviste uno hace poco.', chips: ['Tuve uno hace poco', '2 años', '5 años', '10 años', 'Más de 13 años'], porque: 'Es lo que más pesa: el historial dice más del riesgo que la edad.', lee: limpio, eco: (v, d) => d.desde18 ? `Lo tomo como ${v} ${v === 1 ? 'año' : 'años'} con seguro. Si son menos, me corriges.` : '', nose: {valor: 5, texto: 'Sigo con cinco años.'}},
      {id: 'circula', rotulo: 'Circula en', di: v => ZONA[v], texto: '¿Dónde usas más el carro: en zona rural, en un municipio, en una ciudad intermedia o en una gran ciudad?', chips: ['Zona rural', 'Un municipio', 'Ciudad intermedia', 'Gran ciudad'], porque: 'En el modelo, una gran ciudad sube el riesgo un 27 % frente a un municipio pequeño.', lee: circula, nose: {valor: 'intermedia', texto: 'Sigo con una ciudad intermedia.'}},
      {id: 'modelo', rotulo: 'Modelo del carro', di: v => String(v), texto: '¿De qué año es el carro?', chips: ['2025', '2020', '2016', '2009'], porque: 'En el modelo, los carros nuevos y los de más de 15 años tienen menos siniestros que los de 6 a 10.', lee: (t, sola, c, d, st, ctx) => { const a = X.anio(numeros(t), (ctx && ctx.ahora) || Date.now()); return a && (sola || /\b(modelo|carro|del|ano)\b/.test(t)) ? a : undefined; }, nose: {valor: 2019, texto: 'Sigo con uno del 2019.'}},
      {id: 'cc', rotulo: 'Cilindraje', di: v => `${X.miles(v)} cc`, texto: '¿Qué cilindraje tiene? Está en la tarjeta de propiedad.', chips: ['1.200 cc', '1.600 cc', '2.000 cc', 'No sé'], porque: 'En el modelo, los motores más grandes tienen un poco más de siniestros.', lee: cilindros, nose: {valor: 1600, texto: 'Sigo con 1.600 cc, que es lo más común.'}},
      {id: 'combustible', rotulo: 'Combustible', di: v => v === 'diesel' ? 'diésel' : 'gasolina', texto: 'Y la última: ¿usa gasolina o diésel?', chips: ['Gasolina', 'Diésel'], porque: 'En el modelo, los carros diésel tienen un 18 % más de siniestros que los de gasolina.', lee: t => /\b(diesel|acpm)\b/.test(t) ? 'diesel' : /\b(gasolina|corriente|extra|gas|hibrido|electrico)\b/.test(t) ? 'gasolina' : undefined, nose: {valor: 'gasolina', texto: 'Sigo con gasolina.'}}
    ],
    consejo(d, st, ctx) {
      const r = calcula(d, X.enBogota((ctx && ctx.ahora) || Date.now()).getUTCFullYear()), va = PIDE.map(k => d[k]), fue = st.x.riesgo, cambio = fue && va.filter((v, i) => v !== fue.va[i]).length; st.x.riesgo = {va, de100: r.de100}; st.ofrece = 'auto'; st.ofrecio = '';
      const g = st.x.guardado || {}; if (!g.auto) st.x.guardado = {...g, auto: {tema: 'auto', d: {anio: d.modelo}, omite: [], listo: false}}; // el modelo del carro ya no se vuelve a preguntar
      const cierre = {cierre: '¿Miramos qué seguro le conviene a tu carro?', chips: ['Sí, miremos', 'No, gracias']};
      if (cambio === 1) return {titulo: r.de100 === fue.de100 ? `Casi no se mueve: siguen siendo ${r.de100} de cada 100.` : `Serían ${r.de100} de cada 100. Antes eran ${fue.de100}.`, porque: (p => p ? DICE[p.id](p.x, d) : '')(r.partes.find(p => va[PIDE.indexOf(p.id)] !== fue.va[PIDE.indexOf(p.id)])), ...cierre};
      return {titulo: `De cada 100 conductores con tu perfil, ${r.de100} tendría${r.de100 === 1 ? '' : 'n'} un siniestro en un año.`, porque: `El promedio del modelo es ${r.promedio}${r.relativo > 1.25 ? ', así que tu riesgo es más alto' : r.relativo < .8 ? ', así que tu riesgo es más bajo' : ', así que estás cerca de él'}.`,
        lista: 'Lo que más influye:', puntos: r.partes.slice(0, 3).map(p => DICE[p.id](p.x, d)), evita: 'Lo que está en tus manos es el historial. Muchas aseguradoras descuentan por cada año sin reclamar: ^pregunta cuánto te corresponde.',
        olvido: 'El modelo aprendió con pólizas de Francia. Sirve para ver qué mueve el riesgo, no para saber cuánto cuesta un seguro en Colombia.', ...cierre};
    },
    sigue: () => ['¿Cambiamos algún dato, o miramos qué seguro le conviene a tu carro?', ['Seguro para el carro', 'Otro seguro']]
  };

  const R = {calcula, M, AJENA};
  raiz.RiesgoConductor = R;
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})(typeof globalThis !== 'undefined' ? globalThis : this);
