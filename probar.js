/* La página para probar al asistente. Usa el mismo motor y las mismas respuestas que el servidor de WhatsApp.
   La voz con IA solo se puede encender aquí cuando la página se abre dentro de Claude; en WhatsApp la pone Gemini. */
(() => {
  'use strict';
  const {$, $$, crea, junto} = window.Pagina, P = window.PRUEBA, A = window[P.asistente], YO = A.nombre;
  let sample = null, conIA = false, fotos = false;
  const NOTAS = {
    sin: `Aquí no está disponible. ${YO} contesta con sus propios textos, que también son los que salen si la IA falla.`,
    apagada: `Apagada. ${YO} contesta con sus propios textos y nada sale de tu navegador.`,
    lista: 'La primera vez, Claude te pide permiso: usa tu cuenta y lee lo que escribas aquí. En WhatsApp la voz la pondrá Gemini, con las mismas instrucciones y el mismo filtro.',
    ia: 'Encendida: la última respuesta la redactó la IA.', reglas: 'Encendida. En la última respuesta hablaron las reglas',
    cupo: 'Claude pidió una pausa por el uso de tu cuenta. Mientras tanto contestan las reglas.', no: `Sin permiso para usar Claude, ${YO} contesta con sus propios textos.`
  };
  const decirVoz = (k, mas) => $$('.voz p').forEach(p => { p.textContent = NOTAS[k] + (k !== 'reglas' ? '' : mas ? `: ${mas}.` : '.'); });
  async function preguntar(texto, mas) { // una consulta a Claude; null si no se pudo
    try { return (await sample(texto, {cache: false, modelTier: 'default', ...mas})).text; }
    catch (e) { if (e && e.code === 'not_granted') { conIA = false; llaves(); decirVoz('no'); } else if (e && e.code === 'rate_limited') decirVoz('cupo'); return null; }
  }
  const chat = window.Chat({
    A, hilo: $('.hilo'), sugiere: $('.sugiere'), estado: x => { $('.tapa span').textContent = x; }, oficio: P.oficio, otro: P.otro,
    alHablar: (voz, motivo) => conIA && decirVoz(voz === 'ia' ? 'ia' : 'reglas', voz === 'ia' ? '' : motivo), alResponder: anota
  });
  function llaves() { $$('.llave').forEach(b => { b.setAttribute('aria-checked', String(conIA)); b.disabled = !sample; }); if (sample) preguntar.fotos = fotos; chat.voz(conIA && sample ? preguntar : null); }

  /* Lo que el asistente va entendiendo: es lo mismo que recibe la persona del equipo cuando alguien pide hablar con ella */
  function anota(estado) { const f = estado ? A.ficha(estado) : []; $$('.sabe ul').forEach(u => { u.replaceChildren(...(f.length ? f : ['Todavía nada. Aparece aquí a medida que conversan.']).map(x => { const i = x.indexOf(': '); return i > 0 ? crea('li', {}, crea('b', {}, x.slice(0, i)), ' ' + x.slice(i + 2)) : crea('li', {}, x); })); }); }

  const lado = () => [
    crea('div', {class: 'temas'}, crea('h2', {}, 'Casos para empezar'), crea('ul', {}, ...P.casos.map(t => crea('li', {}, crea('button', {type: 'button', onclick: () => { cerrar(); chat.empezar(t); }}, junto(t)))))),
    crea('div', {class: 'sabe'}, crea('h2', {}, 'Lo que le llega a tu equipo'), crea('ul', {})),
    crea('div', {class: 'voz'}, crea('button', {type: 'button', class: 'llave', role: 'switch', 'aria-checked': 'false', 'aria-label': 'Voz con IA', disabled: '', onclick: () => { conIA = !conIA; llaves(); decirVoz(conIA ? 'lista' : 'apagada'); }}), crea('b', {}, 'Voz con IA'), crea('p', {}, NOTAS.sin))
  ];
  const panel = $('.panel'), ver = $('.ver'), cerrar = () => { panel.hidden = true; ver.setAttribute('aria-expanded', 'false'); };
  $('.guia .lado').append(...lado()); panel.append(...lado()); anota(null);
  ver.onclick = () => { panel.hidden = !panel.hidden; ver.setAttribute('aria-expanded', String(!panel.hidden)); };
  const forma = $('form'), campo = $('form input[type=text]'), foto = $('form label');
  forma.onsubmit = e => { e.preventDefault(); const t = campo.value.trim(); campo.value = ''; cerrar(); chat.decir(t); };
  $('.nuevo').onclick = () => { cerrar(); chat.empezar(); campo.focus(); };
  $('input', foto).onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) chat.foto(f, A.D.foto.lee, A.D.foto.noLeo); };
  chat.empezar();
  if (window.claude && window.claude.use) window.claude.use('sample').then(async s => { if (!s) return; sample = s; conIA = true; try { fotos = !!(await s.limits()).images; } catch (_) { /* sin fotos */ } foto.hidden = !fotos; llaves(); decirVoz('lista'); }).catch(() => {});
})();
