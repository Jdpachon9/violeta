/* La página de Violeta: el teléfono con conversaciones reales, la colcha de coberturas, el deducible, la letra menuda y las fechas */
(() => {
  'use strict';
  const {$, $$, crea, junto} = window.Pagina, F = window.Fechas, X = window.Texto, AHORA = Date.now();
  window.Pagina.contacto();

  /* ---------- La portada ---------- */
  window.Pagina.montar({
    casos: [['carro', 'Un carro', [9, 73.3, 16.7, 17.6]], ['moto', 'Una moto robada', [29.5, 67.6, 15.7, 27]], ['casa', 'Un arriendo', [8, 45.5, 17.6, 31.9]], ['tienda', 'Un negocio', [27, 53.9, 15.8, 22.4]], ['mecedora', 'La familia', [40.6, 54.9, 18, 34]], ['carta', 'No quieren pagar', [57.7, 57.7, 10.8, 21.5]]],
    recortes: {casa: [3.917, 40.889, 27.167, 41.481], tienda: [23.083, 49.407, 26.333, 31.926], carro: [5.083, 68.37, 26.125, 27.63], moto: [26.292, 64.074, 24.417, 35.481], mecedora: [37.417, 51.407, 26.667, 42.519], carta: [54.5, 54.222, 19.5, 30.074]},
    charlas: window.MUESTRAS, primero: 'carro', asistente: 'violeta',
    objeto: st => st.tema === 'siniestro' && st.d.caso ? (/robo_carro|choque|atropello|rayon/.test(st.d.caso) ? (st.hist || []).some(x => x.q === 'p' && /\bmoto/i.test(x.x)) ? 'moto' : 'carro' : /robo_casa|agua|incendio|natural/.test(st.d.caso) ? 'casa' : /muerte|viaje|mordio/.test(st.d.caso) ? 'mecedora' : 'carta') : ({auto: 'carro', soat: 'carro', moto: 'moto', hogar: 'casa', arriendo: 'casa', empresa: 'tienda', cumplimiento: 'tienda', vida: 'mecedora', salud: 'mecedora', exequias: 'mecedora', viaje: 'mecedora', mascota: 'mecedora', siniestro: 'carta', negado: 'carta'})[st.tema], sizes: w => `(max-width:999px) ${Math.round(9.4 * w)}px, ${Math.round(w)}vw`
  });

  /* ---------- La colcha: [cobertura, lo que puede pasar, qué tanto duele de 1 a 3, por qué] ---------- */
  const flor = c => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><g fill='${c}'><circle cx='15' cy='9' r='3.6'/><circle cx='21' cy='14' r='3.6'/><circle cx='18.5' cy='21' r='3.6'/><circle cx='11.5' cy='21' r='3.6'/><circle cx='9' cy='14' r='3.6'/></g></svg>`).replace(/'/g, '%27')}")`;
  const B = 'rgba(255,255,255,', TELA = [
    ['#f0492f', `radial-gradient(${B}.95) 24%,transparent 26%)`, '20px 20px'], ['#8fd6bd', `repeating-linear-gradient(90deg,${B}.62) 0 7px,transparent 7px 19px)`], ['#ffd84f', `linear-gradient(90deg,${B}.55) 50%,transparent 50%),linear-gradient(${B}.55) 50%,transparent 50%)`, '24px 24px'],
    ['#a5d0f7', `conic-gradient(from 45deg,${B}.7) 25%,transparent 0)`, '22px 22px'], ['#8c1f4b', flor('#f8a9ba'), '30px 30px'], ['#f8a9ba', `repeating-linear-gradient(45deg,${B}.6) 0 6px,transparent 6px 16px)`],
    ['#8fd6bd', `radial-gradient(#176b4b 20%,transparent 22%)`, '16px 16px'], ['#f0492f', `linear-gradient(90deg,${B}.38) 50%,transparent 50%),linear-gradient(${B}.38) 50%,transparent 50%)`, '20px 20px'], ['#ffd84f', flor('#e23d23'), '30px 30px']
  ], viste = i => { const [c, p, s] = TELA[i % TELA.length]; return `--c:${c};--p:${p.replace(/"/g, "'")};${s ? `--s:${s}` : ''}`; };
  const COLCHA = {
    carro: ['Un carro', [['Daños a otros', 'Chocas y hay heridos en el otro carro', 3, 'Es el único golpe que no tiene tope.'], ['Robo del carro', 'Sales a la calle y ya no está', 3, 'Es perder el carro entero de un día para otro.'], ['Pérdida total', 'Un choque lo deja inservible', 3, 'Es perder el carro entero de un día para otro.'], ['Temblor y granizo', 'Una granizada le abolla el techo', 2], ['Abogado', 'Te citan a una audiencia', 2], ['Golpes pequeños', 'Te raspan media puerta', 1, 0, 0], ['Grúa', 'Te quedas varado en carretera', 1], ['Espejos y vidrios', 'Se roban los espejos', 1, 0, 0], ['Carro de reemplazo', 'Pasa dos semanas en el taller', 1, 0, 0]]],
    casa: ['Una casa', [['Terremoto', 'Un temblor raja las paredes', 3, 'Es lo que más caro sale arreglar.'], ['Incendio', 'Un corto quema la cocina', 3, 'Se lleva la casa y lo que hay adentro.'], ['Daños a vecinos', 'Tu tubo le moja el techo al de abajo', 3, 'Cuesta poco y es de lo que más se usa.'], ['Inundación', 'Un aguacero se mete a la sala', 2], ['Robo', 'Fuerzan la puerta y se llevan el televisor', 2], ['Daños por agua', 'Se revienta la manguera de la lavadora', 2], ['Equipos eléctricos', 'Un bajón de luz daña la nevera', 1, 0, 0], ['Vidrios', 'Un balón rompe la ventana', 1, 0, 0], ['Cerrajero', 'Se te quedan las llaves adentro', 1]]],
    negocio: ['Un negocio', [['Daños a clientes', 'Alguien se cae en el local', 3, 'Una sola demanda puede costar más que el negocio.'], ['Incendio', 'Se quema la bodega', 3, 'Se lleva la mercancía y los equipos el mismo día.'], ['Días sin vender', 'Cierras un mes por el arreglo', 3, 'Muchos aguantan el incendio, pero no los meses cerrados.'], ['Terremoto', 'Un temblor tumba parte del techo', 3, 'No avisa, y sin esa cobertura no paga nadie.'], ['Robo', 'Entran de noche y vacían el local', 2], ['Equipos', 'Se funde el horno', 2], ['Manejo de la caja', 'Un empleado se lleva lo del día', 2, 0, 0], ['Mercancía en camino', 'El pedido se pierde en la carretera', 2, 0, 0], ['Vitrina y avisos', 'Rompen el vidrio de la entrada', 1, 0, 0]]]
  };
  const tela = $('.tela'), sustos = $('.sustos ul'), suma = $('.suma'), cual = crea('div', {class: 'cual', role: 'group', 'aria-label': 'Qué quieres asegurar'}); $('.colcha .abre').append(cual);
  let cose = 'carro'; const puesta = Object.fromEntries(Object.entries(COLCHA).map(([k, [, l]]) => [k, l.map(x => x[4] !== 0)]));
  function pinta(toco) {
    const [, l] = COLCHA[cose], p = puesta[cose]; $$('button', tela).forEach((b, i) => b.setAttribute('aria-pressed', p[i]));
    $$('li', sustos).forEach((li, i) => { li.className = (p[i] ? '' : 'no') + (toco === i ? ' toca' : ''); $('b', li).textContent = p[i] ? 'Lo paga la póliza' : 'Lo pagas tú'; });
    const n = p.filter(Boolean).length, sin = l.filter((x, i) => !p[i]).sort((a, b) => b[2] - a[2])[0];
    suma.textContent = !n ? 'Sin póliza, todo sale de tu bolsillo.' : !sin ? 'Cubre todo, y también es la más cara. Quita lo que podrías pagar sin endeudarte.' : sin[2] === 3 ? `Vuelve a coser «${sin[0]}». ${sin[3]}` : sin[2] === 2 ? `Está bien si «${sin[0]}» lo podrías pagar con tus ahorros. Si no, vuelve a ponerlo.` : 'Así está bien cosida: lo que dejaste afuera se puede pagar del bolsillo, y la póliza sale más barata.';
  }
  function arma(k) {
    cose = k; const [, l] = COLCHA[k]; $$('button', cual).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    tela.replaceChildren(...l.map((x, i) => crea('button', {type: 'button', style: viste(i), 'aria-pressed': 'true', onclick: () => { puesta[k][i] = !puesta[k][i]; pinta(i); }}, crea('span', {}, x[0]))));
    sustos.replaceChildren(...l.map((x, i) => crea('li', {style: viste(i)}, crea('i'), crea('span', {}, x[1]), crea('b')))); pinta();
  }
  Object.entries(COLCHA).forEach(([k, [n]]) => cual.append(crea('button', {type: 'button', 'data-k': k, onclick: () => arma(k)}, n))); arma('carro');

  /* ---------- El deducible ---------- */
  const minimo = window.CifrasSeguros.de(AHORA), sm = minimo.smmlv, arreglo = $('#arreglo'), ops = $('.opciones'), dice = $('.dicho p'), tira = $('.tira'), pesos = X.pesos, dicho = X.dicho;
  const TIPOS = [['10 %, mínimo 1 salario', .1, sm], ['10 %, mínimo 2 salarios', .1, 2 * sm], ['20 %, mínimo 2 salarios', .2, 2 * sm], ['Fijo de 900 mil', 0, 9e5]]; let tipo = 0;
  function corta() {
    const c = +arreglo.value, [, pc, mi] = TIPOS[tipo], tuyo = Math.min(c, Math.max(pc * c, mi)), suyo = c - tuyo; $('#cuesta').textContent = pesos(c);
    tira.classList.toggle('toda', !suyo); $('.tuya').style.flexBasis = `${tuyo / c * 100}%`; $('.tuya b').textContent = pesos(tuyo); $('.suya b').textContent = suyo ? pesos(suyo) : '';
    dice.textContent = junto(!suyo ? `Este golpe lo pagas completo: el arreglo cuesta menos que el mínimo de tu póliza, que es ${dicho(mi)}. No lo reclames, porque solo perderías el descuento de la renovación.` : suyo / c < .35 ? `La aseguradora pondría apenas ${dicho(X.redondo(suyo))}. Antes de reclamar, pregunta cuánto te subiría la renovación: muchas veces sale mejor pagarlo.` : tuyo > mi ? `Aquí ya manda el porcentaje: por cada millón de más, tú pones ${dicho(pc * 1e6)}. Este sí vale la pena reclamarlo.` : `Este sí vale la pena reclamarlo: pones ${dicho(X.redondo(tuyo))} y ellos el resto. Si esa cifra te descuadra el mes, busca un mínimo más bajo aunque la póliza cueste un poco más.`);
  }
  TIPOS.forEach(([n], i) => ops.append(crea('button', {type: 'button', 'aria-pressed': i === 0, onclick: () => { tipo = i; $$('button', ops).forEach((b, j) => b.setAttribute('aria-pressed', j === i)); corta(); }}, n)));
  arreglo.oninput = corta; corta();

  /* ---------- La letra menuda ---------- */
  const CLAUSULA = ['La compañía indemnizará los daños parciales que sufra el vehículo, ', ['con sujeción al deducible pactado', 'De cada arreglo pones una parte. Pregunta el porcentaje y, sobre todo, el mínimo en pesos.'], ', siempre que el asegurado ', ['dé aviso dentro de los tres (3) días hábiles siguientes', 'Avisa antes de tres días hábiles. Si se te pasa, no pierdes el pago: solo pueden descontarte lo que esa demora les costó.'], ' a la fecha en que haya conocido el siniestro. En caso de ', ['infraseguro', 'Si aseguras algo por la mitad de lo que vale, te pagan la mitad del daño.'], ', la indemnización se reducirá en la misma proporción. Quedan excluidos los daños ocurridos cuando el vehículo se destine a ', ['un uso distinto del declarado en la carátula', 'Si lo aseguraste como particular y haces viajes por una aplicación, pueden no pagarte. Que el uso quede escrito.'], ', y los causados por ', ['desgaste o deficiencia de mantenimiento', 'Lo que se acaba por el uso lo pagas tú. El seguro es para lo que pasa de repente.'], '. El asegurado se obliga a cumplir ', ['las garantías señaladas en la póliza', 'Aquí «garantía» no es algo que te dan, es algo que prometes cumplir. Búscalas: fallar en una puede dejarte sin pago.'], '. Pagada la indemnización, la compañía ', ['se subrogará en los derechos del asegurado', 'Después de pagarte, le cobran al culpable. Por eso no firmes arreglos con él sin avisarles.'], '.'];
  const clausula = $('.clausula'), traduce = $('.traduce');
  const lee = (b, t) => { $$('span', clausula).forEach(x => x.setAttribute('aria-pressed', x === b)); traduce.replaceChildren(crea('p', {}, junto(t))); };
  CLAUSULA.forEach(x => clausula.append(typeof x === 'string' ? x : crea('span', {role: 'button', tabindex: '0', 'aria-pressed': 'false', onclick: e => lee(e.currentTarget, x[1]), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lee(e.currentTarget, x[1]); } }}, x[0]))); lee($$('span', clausula)[1], CLAUSULA[3][1]);

  /* ---------- Las fechas y la carta ---------- */
  const hoy = F.dia(AHORA), mayus = X.mayus, tres = F.di(F.masHabiles(hoy, 3)), mes = F.di(F.masMeses(hoy, 1)), fin = F.larga(F.masMeses(hoy, 24)), COLOR = ['#ffd84f', '#f0492f', '#8fd6bd', '#a5d0f7'];
  const plazos = t => [[`Hoy, ${F.di(hoy)}`, t], [`A más tardar el ${tres}`, 'Avisas por escrito. Son tres días hábiles. Si se te pasa no pierdes el pago, pero pueden descontarte lo que esa demora les costó.'], ['Un mes después de entregar los papeles', `Si los entregas hoy, es el ${mes}. Para ese día tienen que haberte pagado o haberse negado por escrito. Después corren intereses a tu favor.`], [mayus(fin), 'Último día para reclamar: dos años desde que supiste lo que pasó.']];
  const PASA = {
    choque: ['Un choque', plazos('Si no hay heridos, toman fotos y video, se dan los datos y despejan la vía. No firmes que aceptas la culpa. Con heridos, llamas al 123 y nadie mueve los carros.')],
    robo: ['Un robo', plazos('Llamas al 123 con la placa y pones la denuncia. En las primeras horas es cuando más se recuperan.')],
    agua: ['Agua en la casa', plazos('Cierras la llave, cortas la luz de esa zona y tomas fotos antes de secar. El tubo dañado se guarda: es la prueba.')],
    negado: ['Dijeron que no', [[`Hoy, ${F.di(hoy)}`, 'Pides la razón por escrito y el número de la cláusula. Un «no» por teléfono no sirve.'], ['Esta semana', 'Envías la carta de al lado, con el artículo que te respalda y tus pruebas.'], ['Si insisten', 'El Defensor del Consumidor Financiero revisa tu caso gratis. La aseguradora está obligada a decirte cómo encontrarlo.'], ['Antes de cumplir dos años', 'Si no hay arreglo, sigue la Superintendencia Financiera, que tiene jueces para esto. Los dos años se cuentan desde que supiste lo que pasó.']]]
  };
  const fechas = $('.fechas'), papel = $('.papel p'), botones = $('.pasa .cual');
  const cuenta = k => { $$('button', botones).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); fechas.replaceChildren(...PASA[k][1].map(([t, p], i) => crea('li', {style: `--c:${COLOR[i]}`}, crea('b', {}, junto(t)), crea('p', {}, junto(p))))); papel.replaceChildren(...window.CARTAS[k].split(/(\{hoy\}|\[[^\]]+\])/).map(x => x === '{hoy}' ? crea('mark', {}, F.larga(hoy)) : x)); };
  Object.entries(PASA).forEach(([k, [n]]) => botones.append(crea('button', {type: 'button', 'data-k': k, onclick: () => cuenta(k)}, n))); cuenta('choque');

  $$('.retazo').forEach((r, i) => r.setAttribute('style', viste([0, 2, 5, 1][i])));
})();
