/* Las cifras oficiales que usa Violeta. Cambian cada enero: se actualizan aquí y en ningún otro lugar.

   · Salario mínimo 2027: Decreto 1985 de 2026. UVT 2027: Resolución DIAN 000045 de 2026.
   · SOAT 2027: Circular Externa 013 de 2026 de la Superintendencia Financiera (tarifa máxima con ADRES y RUNT incluidos).
   · Topes del SOAT: Decreto 780 de 2016 y Decreto 2497 de 2022 (701,68 UVT; 263,13 UVT en las categorías con tarifa rebajada). */
(function (raiz) {
  'use strict';
  const X = raiz.Texto || (typeof require !== 'undefined' ? require('../motor/texto.js') : null);
  const ANOS = {2026: {smmlv: 1750905, uvt: 52374}, 2027: {smmlv: 1927746, uvt: 55673}}, ULTIMO = 2027;
  function de(ahora) { const a = X.enBogota(ahora || Date.now()).getUTCFullYear(), ano = ANOS[a] ? a : a < 2026 ? 2026 : ULTIMO; return {ano, ...ANOS[ano]}; }

  /* [categoría, condición, hasta 9 años, 10 años o más] */
  const SOAT = {
    ano: 2027,
    ciclomotor: [[Infinity, 131700]],
    moto: [[99, 272200], [200, 364700], [Infinity, 787600]],
    motocarro: [[Infinity, 411100]],
    familiar: [[1499, 462600, 613200], [2500, 563400, 700600], [Infinity, 657900, 780100]],
    camioneta: [[1499, 820000, 985800], [2500, 979100, 1160000], [Infinity, 1148400, 1317800]],
    seis: [[2499, 824700, 1052700], [Infinity, 1103900, 1325700]],
    taxi: [[1499, 299400, 373800], [2500, 371900, 459400], [Infinity, 479600, 562500]],
    carga: [[4.99, 918900], [15, 1326900], [Infinity, 1677800]],
    bus: [[Infinity, 715500]]
  };
  const NOMBRE = {ciclomotor: 'un ciclomotor', moto: 'una moto', motocarro: 'un motocarro', familiar: 'un automóvil familiar', camioneta: 'una camioneta o campero', seis: 'un vehículo de seis pasajeros o más', taxi: 'un taxi o auto de negocios', carga: 'un vehículo de carga', bus: 'un bus o buseta urbana'};
  const RANGO = {moto: ['menos de 100 cc', 'de 100 a 200 cc', 'más de 200 cc'], familiar: ['menos de 1.500 cc', 'de 1.500 a 2.500 cc', 'más de 2.500 cc'], camioneta: ['menos de 1.500 cc', 'de 1.500 a 2.500 cc', 'más de 2.500 cc'], taxi: ['menos de 1.500 cc', 'de 1.500 a 2.500 cc', 'más de 2.500 cc'], seis: ['menos de 2.500 cc', '2.500 cc o más'], carga: ['menos de 5 toneladas', 'de 5 a 15 toneladas', 'más de 15 toneladas']};
  const usaEdad = tipo => /^(familiar|camioneta|seis|taxi)$/.test(tipo), usaMedida = tipo => SOAT[tipo].length > 1;
  function soat(tipo, medida, viejo) { const l = SOAT[tipo], i = Math.max(0, l.findIndex(x => medida == null || medida <= x[0])), x = l[i]; return {valor: viejo && x[2] ? x[2] : x[1], rango: (RANGO[tipo] || [])[i] || ''}; }
  /* Lo que paga el SOAT, en pesos del año. Motos hasta 200 cc, motocarros, taxis y buses tienen un tope médico menor */
  function topes(ahora, tipo, medida) { const c = de(ahora), menor = /^(ciclomotor|motocarro|taxi|bus)$/.test(tipo) || (tipo === 'moto' && (medida == null || medida <= 200)); return {ano: c.ano, menor, medico: (menor ? 263.13 : 701.68) * c.uvt, transporte: 8.77 * c.uvt, incapacidad: 180 * c.smmlv / 30, muerte: 750 * c.smmlv / 30}; }

  const Cifras = {ANOS, de, SOAT, NOMBRE, RANGO, soat, topes, usaEdad, usaMedida};
  raiz.CifrasSeguros = Cifras;
  if (typeof module !== 'undefined' && module.exports) module.exports = Cifras;
})(typeof globalThis !== 'undefined' ? globalThis : this);
