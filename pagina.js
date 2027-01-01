/* La página de Violeta: qué asegurar primero, el comparador de cotizaciones, y los plazos con la carta de un reclamo */
(() => {
  'use strict';
  const {$, $$, crea, traza, junto, opciones, alAncho, copiar, consultas, contacto, menu} = window.Pagina, F = window.Fechas, X = window.Texto, {pesos} = X, AHORA = Date.now(), cifra = window.CifrasSeguros.de(AHORA), SM = cifra.smmlv;
  contacto(); consultas(); menu();

  /* ---------- La póliza de la portada ---------- */
  $('[data-deducible]').textContent = pesos(Math.max(4e5, SM)); $('[data-salario]').textContent = `Con el salario mínimo de ${cifra.ano}`;

  /* ---------- Qué asegurar: [cobertura, el hecho] en tres niveles ---------- */
  const NIVELES = [['Imprescindible', 'Una sola vez puede costarle años de ingresos.'], ['Conviene', 'Depende de los ahorros que tenga.'], ['Puede asumirlo usted', 'Se paga con el presupuesto, y la póliza baja de precio.']];
  const BIENES = {
    vehiculo: ['Vehículo', [
      [['Daños a terceros', 'Un choque deja heridos en el otro vehículo. Es la única pérdida que no tiene tope.'], ['Hurto', 'El vehículo no está donde lo dejó.'], ['Pérdida total', 'El arreglo cuesta más que el vehículo.']],
      [['Terremoto y granizo', 'Una granizada abolla el techo y el capó.'], ['Asistencia jurídica', 'Lo citan a una audiencia por un accidente.']],
      [['Golpes menores', 'El arreglo suele costar menos que el deducible.'], ['Espejos y vidrios', 'Se roban un espejo.'], ['Grúa', 'Revise si su tarjeta de crédito ya la incluye.']]]],
    vivienda: ['Vivienda', [
      [['Terremoto', 'Es la reparación más costosa que puede tener una casa.'], ['Incendio', 'Se pierde la construcción y lo que hay dentro.'], ['Daños a vecinos', 'Una fuga de su apartamento daña el de abajo.']],
      [['Inundación', 'Un aguacero entra a la sala.'], ['Hurto', 'Fuerzan la puerta y se llevan los equipos.'], ['Daños por agua', 'Se rompe la manguera de la lavadora.']],
      [['Equipos eléctricos', 'Una variación de voltaje daña la nevera.'], ['Vidrios', 'Se rompe una ventana.'], ['Cerrajería', 'Las llaves quedan adentro.']]]],
    familia: ['Familia', [
      [['Fallecimiento', 'Quienes dependen de usted pierden ese ingreso.'], ['Incapacidad total y permanente', 'No puede volver a trabajar, y los gastos aumentan.']],
      [['Enfermedades graves', 'Recibe una suma con el diagnóstico, para lo que necesite.'], ['Exequias', 'Evita un gasto inmediato cuando no hay un ahorro disponible.']],
      [['Muerte accidental', 'El seguro de vida ya paga en ese caso; este anexo solo aumenta el valor.'], ['Renta diaria por hospitalización', 'Compensa pocos días de ingreso.']]]],
    negocio: ['Negocio', [
      [['Daños a clientes', 'Una caída en el local termina en una demanda.'], ['Incendio y terremoto', 'La mercancía y los equipos se pierden el mismo día.'], ['Interrupción de ventas', 'La reparación tarda meses y los gastos fijos continúan.']],
      [['Hurto', 'Entran de noche y vacían el local.'], ['Equipos', 'Se daña el horno o el servidor.'], ['Manejo de dinero', 'Un empleado dispone de la caja.'], ['Transporte de mercancía', 'Un pedido se pierde en la carretera.']],
      [['Vitrinas y avisos', 'Se rompe el vidrio de la entrada.']]]]
  };
  const niveles = $('.niveles');
  opciones($('.asegurar .opciones'), Object.entries(BIENES).map(([k, [n]]) => [k, n]), k => {
    niveles.replaceChildren(...BIENES[k][1].map((l, i) => crea('div', {class: 'nivel'}, crea('h3', {}, NIVELES[i][0]), crea('p', {}, NIVELES[i][1]), crea('dl', {}, ...l.map(([c, h]) => crea('div', {}, crea('dt', {}, c), crea('dd', {}, h)))))));
  });

  /* ---------- El comparador. Costo del año = precio + deducible; un daño menor que el deducible lo paga usted ---------- */
  const campo = id => $('#' + id), num = id => +campo(id).value.replace(/[^\d]/g, '') || 0, lienzo = $('.grafica__lienzo'), dano = campo('dano'), MAX = +dano.max;
  const cot = q => { const precio = num('p' + q), pc = Math.min(100, num('d' + q)) / 100, min = num('m' + q) * SM; return {precio, tuyo: d => Math.min(d, Math.max(pc * d, min)), costo: d => precio + Math.min(d, Math.max(pc * d, min))}; };
  const millones = v => `${String(Math.round(v / 1e5) / 10).replace('.', ',')}`;
  $('#smmlv').textContent = `SMMLV: salario mínimo mensual legal vigente. En ${cifra.ano} es de ${pesos(SM)}.`;
  $('.cotizaciones').onsubmit = e => e.preventDefault(); // las cifras se calculan aquí mismo, al escribirlas
  function dibuja() {
    const A = cot('a'), B = cot('b'), d = +dano.value, W = lienzo.clientWidth || 640, H = Math.max(270, Math.min(380, W * .56)), ml = 46, mr = 12, mt = 34, mb = 38, techo = Math.max(A.costo(MAX), B.costo(MAX), 1e6) * 1.1, paso = [1e6, 2e6, 5e6, 1e7, 2e7, 5e7].find(p => techo / p <= 6) || 1e8;
    const x = v => ml + (W - ml - mr) * v / MAX, y = v => H - mb - (H - mt - mb) * v / techo, ruta = q => Array.from({length: 121}, (_, i) => `${i ? 'L' : 'M'}${x(MAX * i / 120).toFixed(1)} ${y(q.costo(MAX * i / 120)).toFixed(1)}`).join('');
    const guias = []; for (let v = 0; v <= techo; v += paso) guias.push(traza('line', {x1: ml, x2: W - mr, y1: y(v), y2: y(v), stroke: v ? '#e4dfe9' : '#8d8398'}), traza('text', {x: ml - 10, y: y(v) + 4.5, 'text-anchor': 'end', fill: '#5d5568'}, millones(v)));
    for (let v = 0; v <= MAX; v += W < 460 ? 4e6 : 2e6) guias.push(traza('text', {x: x(v), y: H - mb + 24, 'text-anchor': v === MAX ? 'end' : v ? 'middle' : 'start', fill: '#5d5568'}, v ? millones(v) + (v === MAX ? ' millones' : '') : 'sin daño'));
    const ca = A.costo(d), cb = B.costo(d), marca = (v, c, dy) => [traza('circle', {cx: x(d), cy: y(v), r: 6, fill: c, stroke: '#fff', 'stroke-width': 2}), traza('text', {x: x(d) + (d > MAX * .72 ? -12 : 12), y: y(v) + dy, 'text-anchor': d > MAX * .72 ? 'end' : 'start', fill: c, 'font-weight': 700, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke'}, pesos(v))];
    lienzo.replaceChildren(traza('svg', {viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Lo que le cuesta el año con cada cotización, según el valor del daño'}, traza('text', {x: 0, y: 10, fill: '#5d5568'}, 'Costo del año para usted, en millones de pesos'), ...guias, traza('line', {x1: x(d), x2: x(d), y1: mt, y2: H - mb, stroke: '#8d8398', 'stroke-dasharray': '3 4'}), traza('path', {d: ruta(B), fill: 'none', stroke: '#a3301d', 'stroke-width': 3, 'stroke-dasharray': '.1 6.4', 'stroke-linecap': 'round'}), traza('path', {d: ruta(A), fill: 'none', stroke: '#4b1d6b', 'stroke-width': 3}), ...marca(ca, '#4b1d6b', ca < cb ? 22 : -12), ...marca(cb, '#a3301d', ca < cb ? -12 : 22)));
    campo('valordano').textContent = d ? pesos(d) : 'Sin accidentes'; dano.setAttribute('aria-valuetext', d ? pesos(d) : 'sin accidentes');
    $('.conclusion').textContent = junto(concluye(A, B, d, ca, cb));
  }
  function concluye(A, B, d, ca, cb) { // en qué momento cambia la que menos cuesta
    if (!A.precio || !B.precio) return 'Escriba el precio de las dos cotizaciones para comparar.';
    const dice = Math.round(ca) === Math.round(cb) ? (d ? `Con un daño de ${pesos(d)}, las dos cuestan lo mismo en el año.` : 'Si no tiene accidentes, las dos cuestan lo mismo.') : `${d ? `Con un daño de ${pesos(d)}` : 'Si no tiene accidentes'}, la cotización ${ca < cb ? 'A' : 'B'} le cuesta ${pesos(Math.abs(ca - cb))} menos.`;
    const barata = A.precio <= B.precio ? ['A', A, 'B', B] : ['B', B, 'A', A], [nb, b, nc, c] = barata; let cruce = null; for (let v = 0; v <= 3e7; v += 2e4) if (c.costo(v) < b.costo(v)) { cruce = v; break; }
    return `${dice} ${A.precio === B.precio && cruce == null ? 'Compare entonces las coberturas, el valor asegurado y las asistencias.' : cruce == null ? `La ${nb} es más barata y su deducible no la encarece: la diferencia está en las coberturas. Verifique que sean las mismas.` : `La ${nb} es más barata al comprarla, pero deja de serlo cuando el daño pasa de ${pesos(Math.round(cruce / 1e5) * 1e5)}.`}`;
  }
  ['pa', 'pb'].forEach(id => { campo(id).oninput = () => { const v = campo(id).value.replace(/[^\d]/g, '').slice(0, 9); campo(id).value = v ? pesos(+v).replace(/\$\s?/, '') : ''; dibuja(); }; });
  ['da', 'db', 'ma', 'mb'].forEach(id => { campo(id).oninput = () => { campo(id).value = campo(id).value.replace(/[^\d]/g, '').slice(0, 2); dibuja(); }; }); dano.oninput = dibuja; alAncho(lienzo, dibuja); dibuja();

  /* ---------- Los plazos y la carta ---------- */
  const hoy = F.dia(AHORA), mayus = X.mayus, tres = F.di(F.masHabiles(hoy, 3)), mes = F.di(F.masMeses(hoy, 1)), fin = F.larga(F.masMeses(hoy, 24));
  const plazos = t => [[`Hoy, ${F.di(hoy)}`, t], [`A más tardar el ${tres}`, 'Avise por escrito. Son tres días hábiles. Si se retrasa, el pago no se pierde, pero pueden descontarle el perjuicio que causó la demora.'], ['Un mes después de entregar los documentos', `Si los entrega hoy, el plazo vence el ${mes}. Para entonces deben haberle pagado o haberse negado por escrito. Después corren intereses a su favor.`], [mayus(fin), 'Último día para reclamar: dos años desde que conoció el hecho.']];
  const CASOS = {
    choque: ['Un choque', plazos('Si no hay heridos, tomen fotos y video, intercambien los datos y despejen la vía. No firme que acepta la culpa. Si hay heridos, llame al 123 y no mueva los vehículos.')],
    robo: ['Un hurto', plazos('Llame al 123 con la placa y presente la denuncia de inmediato.')],
    agua: ['Un daño por agua', plazos('Cierre la llave, corte la energía de esa zona y tome fotos antes de secar. Conserve la pieza dañada: es la prueba.')],
    negado: ['Le negaron el pago', [[`Hoy, ${F.di(hoy)}`, 'Pida la razón por escrito y el número de la cláusula. Una negativa por teléfono no es suficiente.'], ['Esta semana', 'Envíe la carta, con el artículo que lo respalda y sus pruebas.'], ['Si insisten', 'El Defensor del Consumidor Financiero revisa el caso sin costo. La aseguradora debe informarle cómo encontrarlo.'], ['Antes de cumplir dos años', 'Si no hay acuerdo, sigue la Superintendencia Financiera, que tiene funciones de juez en estos casos. Los dos años se cuentan desde que conoció el hecho.']]]
  };
  const lista = $('.plazos'), carta = $('.carta__texto'); let texto = '';
  opciones($('.reclamar .opciones'), Object.entries(CASOS).map(([k, [n]]) => [k, n]), k => {
    lista.replaceChildren(...CASOS[k][1].map(([t, p]) => crea('li', {}, crea('b', {}, junto(t)), crea('p', {}, junto(p)))));
    texto = window.CARTAS[k].replaceAll('{hoy}', F.larga(hoy)); carta.replaceChildren(...texto.split(/(\[[^\]]+\])/).map(x => x[0] === '[' ? crea('i', {}, x) : x));
  });
  $('#copiar').onclick = e => copiar(e.currentTarget, texto, carta);
})();
