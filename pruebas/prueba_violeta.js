/* node pruebas/prueba_violeta.js — conversaciones simuladas con Violeta */
const A = require('../violeta/violeta.js'), revisa = require('./calidad.js'), HOY = Date.UTC(2027, 0, 13, 15);
let bien = 0, mal = 0; const falla = (n, m) => { mal++; console.log(`✗ ${n}\n    ${m}`); };
const corre = (ms, ctx, trato = null) => { let st = A.nuevo(), a = HOY, r; st.yo.trato = trato; // las frases esperadas están escritas de tú; de usted se revisa que no quede ninguna mezcla
  const sale = []; for (const m of ms) { r = A.responder(st, m, {ahora: a, ...ctx}); st = r.estado; a += 6e4; sale.push(r); const e = revisa(r, st, m); if (e.length) falla(`«${m}» (en: ${ms.join(' › ')})`, e.join('\n    ')); } return {st, r, sale, texto: r.respuestas.map(x => x.texto).join('\n')}; };

/* 1. A qué tema va cada mensaje, con tilde, sin tilde y como habla la gente */
const RUTA = `auto|quiero asegurar mi carro
auto|cotizar seguro todo riesgo para una camioneta duster 2020
auto|necesito seguro pa mi carrito
auto|tengo un mazda 2 modelo 2015 y no tengo seguro
auto|tengo un taxi y quiero saber que seguro necesito
moto|quiero un seguro para la moto
moto|tengo una nkd 125 nueva, que seguro le pongo a la moto
moto|trabajo en rappi con mi moto y quiero asegurarla
soat|cuanto vale el soat de mi carro
soat|se me venció el soat de la moto
vida|quiero un seguro de vida
vida|si yo falto quiero que mis hijos queden protegidos
vida|quiero proteger a mi familia
hogar|quiero asegurar mi casa
hogar|necesito un seguro para el apartamento, tengo hipoteca
salud|quiero una medicina prepagada
salud|me interesa un plan complementario
exequias|quiero un plan exequial para la familia
exequias|cuanto cuesta un seguro funerario
viaje|voy a viajar a europa en marzo
viaje|necesito seguro de viaje para mexico
mascota|quiero asegurar a mi perro
mascota|tengo un pitbull, que me exigen
arriendo|me piden una poliza de arrendamiento
arriendo|quiero un seguro de arrendamiento porque mi inquilino no paga
empresa|tengo una panaderia y quiero asegurarla
empresa|que seguros necesita mi negocio
empresa|quiero asegurar la mercancia de mi tienda
cumplimiento|necesito una poliza de cumplimiento para un contrato
cumplimiento|gane una licitacion y me piden garantias
general|no se que seguro necesito
general|que seguros me recomienda
renueva|me subieron la poliza al renovar
cotiza|me puedes revisar una cotizacion
negado|la aseguradora no me quiere pagar
negado|me objetaron el siniestro
siniestro|me chocaron
siniestro|choqué el carro esta mañana
siniestro|me robaron la moto anoche
siniestro|se metieron a la casa y nos robaron
siniestro|se me rompió un tubo y se inundó la cocina
siniestro|hubo un incendio en el local
siniestro|atropellé a un señor en la moto
siniestro|falleció mi papá el jueves
siniestro|mi perro mordió a un vecino
siniestro|el temblor me agrietó la casa
siniestro|me pasó algo
riesgo|qué probabilidad tengo de chocar
riesgo|cuál es la probabilidad de tener un accidente
riesgo|qué tan probable es que me choquen
riesgo|calcular mi riesgo
riesgo|quiero calcular mi riesgo al conducir
riesgo|cuál es mi riesgo como conductor
riesgo|qué riesgo tengo de chocar
riesgo|qué tan riesgoso soy manejando
riesgo|calculadora de riesgo`.split('\n').map(l => l.split('|'));
for (const [k, m] of RUTA) { const {st} = corre([m]); if (st.tema === k || st.ofrece === k) bien++; else falla(m, `fue a ${st.tema || 'ninguno'} y debía ir a ${k}`); }

/* 2. Preguntas de conocimiento */
const SABE = `deducible|que es el deducible
deducible|cómo funciona un deducible?
rc|que es responsabilidad civil
perdidatotal|que es perdida total
infraseguro|qué es infraseguro
exclusiones|que no cubre un seguro
soatfalso|me ofrecen un soat con descuento por whatsapp
soatcubre|que cubre el soat?
soatbasta|si tengo soat necesito otro seguro?
soatmulta|cuanto es la multa por no tener soat
alcohol|si estaba tomado me cubre el seguro?
otroconductor|si le presto el carro a mi hermano y se estrella me cubre?
culpa|y si yo tuve la culpa me pagan?
vidabanco|el seguro de vida del banco me sirve?
vidaimpuesto|los seguros de vida pagan impuestos?
vidaahorro|es mejor un seguro de vida con ahorro?
declararsalud|tengo que decir que fumo?
preexistencia|que es una preexistencia
dejareps|puedo cancelar la eps y quedarme con prepagada?
auxiliofunerario|que es el auxilio funerario
hipotecario|el banco me obliga a tomar el seguro de la hipoteca con ellos?
terremoto|el seguro de la casa cubre terremoto?
copropiedad|el edificio debe tener seguro?
arl|que es la arl
avisoplazo|cuanto tiempo tengo para avisar
pagoplazo|cuanto se demoran en pagar
prescripcion|hasta cuando puedo reclamar
defensor|que es el defensor del consumidor
cancelar|como cancelo mi seguro
nopedi|me cobran un seguro que no pedi
intermediarios|diferencia entre agente y corredor
confiable|cual es la mejor aseguradora
celular|vale la pena asegurar el celular?
historial|si reclamo me sube la prima?
precio|cuanto cuesta un seguro todo riesgo
bonificacion|me bajan el precio si no reclamo?
salariominimo|cual es el salario minimo
salariominimo|cuanto es la uvt`.split('\n').map(l => l.split('|'));
for (const [id, m] of SABE) { const {st, texto} = corre([m]); if (st.yo.saber === id) bien++; else falla(m, `respondió ${st.yo.saber || '(' + st.tema + ')'} y debía ser ${id}: ${texto.slice(0, 120)}`); }

/* 3. Conversaciones completas: [mensajes, lo que debe aparecer al final, lo que no] */
/* Conversaciones enteras: se revisa todo lo que se dijo, de principio a fin */
const ENTERAS = [
  [['me robaron el celular en el bus', 'es un iphone 13', 'lo tenía asegurado con claro creo', 'ya puse la denuncia', 'ayer'], /Ya tienes la denuncia[\s\S]*viernes 15 de enero/, /no te entendí|quiero suponer|necesito esto otro/], [['nesecito un seguro barato pa la moto', 'es una boxer 2016', 'vale como 4 millones', 'la uso pa trabajar en didi', 'tengo el soat vencido', 'y si me coje el transito asi?', 'no podría', 'sí, mi mamá'], /Andar sin SOAT[\s\S]*Volviendo a lo tuyo: si te la robaran[\s\S]*cubriría primero a la persona/],
  [['quiero un seguro de vida, tengo 34 años y dos hijos', 'gastamos 2 millones y medio', 'tengo un crédito de 15 millones', 'no tengo ahorros', 'y si me muero por covid lo pagan?', 'listo ayúdame a cotizar'], /ese no lo sumo[\s\S]*casi cualquier causa[\s\S]*por \$450\.000\.000[\s\S]*supuse que tu hijo menor tiene 8 años/, /por \$0/],
  [['hola quiero asegurar a mi perro', 'es un pitbull de 4 años', 'no podría pagar una cirugía', 'me lo piden por ley?'], /no es opcional[\s\S]*Ley 1801/], [['quiero asegurar a mi perro', 'es un criollo de 4 años', 'no podría', 'cuánto cuesta?'], /precio lo pone cada aseguradora/, /No te cobro/], [['quiero asegurar a mi perro', 'es un criollo de 4 años', 'no podría', 'y si muerde a alguien?'], /Respondes tú por los gastos/],
  [['me gané un contrato con la alcaldía de ibagué y me piden una póliza', 'por 45 millones', '6 meses', 'y si no la entrego a tiempo?'], /entidad pública[\s\S]*\$4\.500\.000[\s\S]*prórroga/], [['tengo una eps y quiero algo mejor para mis papás de 63 y 66', 'tienen azúcar alta', 'lo que más nos molesta es la espera de los especialistas', 'podemos pagar unos 300 mil', 'y prepagada no los reciben?'], /A los 66 años[\s\S]*plan complementario de su propia EPS/, /no te entendí/],
  [['me quiero ir de viaje a españa en marzo', '20 días', 'voy con mi mamá de 71', 'nos piden visa?', 'y si a mi mamá le da algo del corazón?', 'listo, mándame el mensaje'], /no es obligatorio[\s\S]*71 años queden aceptados[\s\S]*sin visa[\s\S]*preexistencias[\s\S]*una persona de 71 años/, /no te lo quiero inventar/], [['tengo una panadería', 'es arrendada', 'tengo 3 empleados', 'el horno vale 25 millones', 'se me quema y qué?', 'también hago domicilios en moto', 'no tengo mucha plata para eso'], /tres pagos distintos[\s\S]*Los domicilios:/, /última:/],
  [['mi esposo murió y no sé si tenía seguro', 'él trabajaba en una empresa', 'tenía un crédito con bancolombia', 'cuánto tiempo tengo?'], /seguro de vida deudores[\s\S]*dos años desde que la familia supo/, /no te entendí|quiero suponer/], [['me rompieron un vidrio y me sacaron el computador'], /dos cosas distintas/],
  [['quiero asegurar una finca', 'tiene piscina', 'la alquilo los fines de semana', 'y si se ahoga alguien?', 'en cuánto sale eso?'], /Ley 1209[\s\S]*Registro Nacional de Turismo[\s\S]*Como te decía, la piscina[\s\S]*El precio lo pone/, /no te entendí|quiero suponer|quiero estar segura/], [['mi hijo va a manejar mi carro', 'tiene 18 años', 'todavía no tiene pase', 'y si choca a otro?', 'le puedo sacar un seguro a él?'], /menor de 25[\s\S]*que no lo maneje todavía[\s\S]*pagas tú[\s\S]*El seguro va con el carro/, /no te entendí|quiero suponer/],
  [['el banco me obliga a tomar el seguro de vida de ellos', 'no lo quiero', 'puedo sacarlo por fuera?', 'cuánto debería costar?'], /póliza de otra aseguradora[\s\S]*cotiza en dos aseguradoras[\s\S]*por cada millón asegurado/, /no te entendí|quiero suponer|quiero estar segura/], [['se me inundó la casa', 'por un aguacero', 'vivo en arriendo', 'anoche', 'se dañó la nevera y el televisor', 'el dueño no responde', 'no tengo'], /evento de la naturaleza[\s\S]*No los botes[\s\S]*la fecha del aviso[\s\S]*Corta la luz desde el tablero[\s\S]*Avísale hoy mismo al dueño/, /no te entendí|quiero suponer|llave de paso/], [['se me inundó la casa', 'por un tubo roto', 'ayer', 'no'], /llave de paso/],
  [['buenas, tengo una panadería y quiero saber qué seguro necesito', 'somos 4', 'el local es arrendado', 'tengo un horno a gas', 'cuanto me puede costar', 'y si me roban la caja?', 'unos 60 millones', 'un mes'], /extintores vigentes[\s\S]*según tu ciudad[\s\S]*dinero en caja[\s\S]*ARL para las 3 personas[\s\S]*60 millones/, /no te entendí|quiero suponer|vehículo/], [['me quitaron la moto a mano armada', 'hace una hora', 'todavía la estoy pagando', 'tenía solo soat', 'tengo que seguir pagando?'], /con un crédito encima[\s\S]*Avísale esta semana a la entidad del crédito[\s\S]*el crédito sigue/, /no te entendí|quiero suponer|no te lo quiero inventar/],
  [['tengo 62 años me aceptan en un seguro de vida?', 'tengo la tensión alta', 'es para dejarle algo a mis nietos', 'cuánto puedo dejarles'], /A los 62 todavía[\s\S]*contarlo desde el principio[\s\S]*sin sucesión[\s\S]*lo escoges tú/, /no te entendí|quiero estar segura/], [['me aumentaron el seguro del carro un 30%', 'no he tenido choques', 'vale 3 millones 200'], /tienes con qué negociar[\s\S]*267 mil al mes[\s\S]*cerca de 2,46 millones/, /no te entendí|quiero estar segura/],
  [['la aseguradora dice que mi carro es pérdida total pero me ofrecen muy poquito', 'me ofrecen 28 millones', 'en tucarro valen 35', 'sí'], /código Fasecolda[\s\S]*Son 7 millones de diferencia, un 20 %[\s\S]*Ustedes ofrecen \$28\.000\.000[\s\S]*\$35\.000\.000/, /no te entendí|quiero suponer|quiero estar segura/], [['necesito póliza de arrendamiento, soy el dueño', 'el canon es 1.500.000', 'la inquilina trabaja por prestación de servicios', 'y si me daña el apartamento?'], /4,5 millones[\s\S]*pasar el estudio[\s\S]*daños y faltantes/, /no te entendí|Me falta un dato|miremos la casa/],
  [['mi mamá se cayó en el supermercado', 'se partió la cadera', 'el supermercado dice que no fue culpa de ellos', 'qué puedo hacer'], /la vea un médico[\s\S]*sí vale la pena reclamar[\s\S]*video de las cámaras/, /no te entendí|quiero suponer|En un negocio/], [['quiero asegurar mi carro', 'soltero sin hijos'], /Lo tengo en cuenta/]
];
const CHARLAS = [
  /* La probabilidad de tener un siniestro: seis preguntas, el resultado y lo que cambia al mover un dato */
  [['qué probabilidad tengo de chocar', '22', 'tuve uno hace poco', 'bogotá', '2021', '1.600 cc', 'gasolina'], /33 tendrían un siniestro[\s\S]*promedio del modelo es 7[\s\S]*multiplica por 7,7[\s\S]*pólizas de Francia[\s\S]*conviene a tu carro/],
  [['calcular mi riesgo', '48', 'más de 13 años', 'un municipio', '2018', 'no sé', 'gasolina'], /De cada 100 conductores con tu perfil, 5 tendrían/, /undefined|NaN/], [['calcular mi riesgo', '35', 'nunca he chocado'], /Lo tomo como 17 años con seguro[\s\S]*usas más el carro/], [['calcular mi riesgo', '35', 'hace 3 meses me chocaron'], /no cuenta, porque la culpa fue de la otra persona[\s\S]*años llevas/, /herido/],
  [['calcular mi riesgo', '35', 'me acaban de chocar'], /herido/], [['calcular mi riesgo', '35', '5 años', 'ibagué', '2019', '1600', 'corriente', '¿y si viviera en bogotá?'], /Serían \d+ de cada 100\. Antes eran \d+\.[\s\S]*27 %/], [['calcular mi riesgo', '35', '5 años', 'ibagué', '2019', '1600', 'corriente', 'sí, miremos'], /En cuánto está hoy/, /de qué año/],
  [['hola', 'Ana', 'el carro', 'spark 2011', '18 millones', 'uso personal', 'sí podría'], /responsabilidad civil, sin todo riesgo/, /p[eé]rdida parcial y/],
  [['quiero todo riesgo', 'kia picanto 2022', '55 millones', 'hago uber', 'sí lo debo', 'no', 'un millón'], /por aplicación|transporte de pasajeros/],
  [['la moto', 'una boxer de 6 millones', 'solo para transportarme', 'si podria', 'no'], /no pagaría por cubrir la moto/],
  [['cuánto vale el soat', 'carro', '1600', 'no', ], /\$563\.400/], [['soat para una camioneta de 2.800 cc modelo 2010'], /\$1\.317\.800/], [['soat moto', '200'], /\$364\.700/], [['soat de una moto de 250 cc'], /\$787\.600/], [['soat taxi', '1.0', 'sí'], /\$373\.800/],
  [['seguro de vida', 'nadie'], /no pagaría todavía/], [['seguro de vida', 'mi esposa', '2 millones', 'nada', 'nada', '50'], /200 millones|150 millones/],
  [['quiero asegurar la casa', 'es mía', 'casa', 'no', '40 millones', 'sí'], /Inundación/], [['vivo en arriendo, que seguro me sirve para mis cosas', '20 millones', 'no'], /edificio lo asegura el dueño/],
  [['medicina prepagada', 'para mis papás', '67 y 70', 'los especialistas', 'sí', 'ajustado'], /A los 70 años[\s\S]*plan complementario/], [['prepagada para mi mamá de 52', 'los especialistas', 'no', 'medio'], /medicina prepagada[\s\S]*este es el momento/], [['seguro de vida para mi esposo', 'la de él', 'nuestros hijos y yo', '5', '3 millones', 'nada', 'nada', '38'], /los hijos y tú puedan vivir 18 años sin el ingreso de tu esposo[\s\S]*tu esposo tiene que firmar/], [['seguro de vida para mi esposa', 'la mía', 'mis hijos y ella', '4', '3 millones', 'nada', 'nada', '40'], /tus hijos y tu pareja puedan vivir 19 años sin tu ingreso/], [['seguro de vida para mi esposa', 'las dos', 'ella', '3 millones', 'nada', 'nada', '40', 'la de mi esposa', 'solo yo', '5 millones', 'no', '39'], /puedas vivir 7 años sin el ingreso de tu esposa/], [['mi esposo maneja un taxi y me da miedo que le pase algo', 'sí', 'nuestros dos hijos y yo'], /tu hijo menor/], [['mi esposo es el único que trabaja y tenemos tres hijos, qué hago si le pasa algo'], /tu hijo menor/], [['seguro de vida para mi hijo de 3 años', 'la de él'], /Para tu hijo no pagaría/], [['soy ama de casa, qué seguro necesito', 'mi esposo', 'arriendo', 'ninguno'], /Seguro de vida para tu esposo/], [['quiero asegurar a mi esposo', 'que falte su ingreso'], /lo que gana tu esposo/], [['quiero asegurar mi carro', 'un spark 2015', 'tenemos dos niños'], /Lo tengo en cuenta[\s\S]*en cuánto está hoy/], [['mi hija va a estudiar a España y necesita seguro', '10 meses', 'no'], /el consulado pide uno médico completo/], [['me chocaron la moto ayer y el man se fue', 'no, estoy bien', 'tengo soat'], /cámaras de la zona, los negocios[\s\S]*Sin placa no hay a quién cobrarle/], [['me chocaron ayer y el otro se fue', 'no', 'no anoté la placa'], /las cámaras son la clave[\s\S]*qué seguro tienes/], [['me ofrecen un seguro de carro en 2.300.000 con deducible del 10% mínimo 1 smmlv', 'está caro?', 'el carro vale 40'], /5,8 pesos por cada 100/], [['tengo una tienda de barrio y quiero asegurarla', 'vendo cerveza y mercado'], /Lo tengo en cuenta/], [['se me inundó la casa', 'ayer', 'el tv y el colchón'], /Lo anoto[\s\S]*seguro que lo cubra/], [['plan de salud', 'solo yo', 'cirugía', 'no', 'medio'], /póliza de salud/],
  [['plan exequial', 'no', '5', 'sí'], /5 y 10 salarios/], [['viajo a miami', '10 días', 'no'], /tope médico alto/], [['voy de viaje a cartagena'], /no pagaría un seguro médico/],
  [['tengo un rottweiler', '3 años', 'no'], /obligatoria/], [['mi gato', '10 años', 'sí'], /fondo/], [['soy el dueño del apartamento y quiero póliza de arrendamiento', '1 millón 200'], /3,6 millones/],
  [['tengo un taller de motos', '30 millones', 'arrendado', '3', 'unos días'], /Lucro cesante/], [['poliza de cumplimiento', 'alcaldía', '80 millones', '4 meses'], /\$8\.000\.000 \(10 %\)/],
  [['no sé qué seguro necesito', 'nadie', 'una moto', 'uno'], /SOAT de la moto/], [['me subieron el seguro del carro', 'no'], /tienes con qué negociar/],
  [['me chocaron ayer', 'no', 'todo riesgo', 'del otro', 'sí'], /12 de enero de 2027/], [['tuve un choque hace 10 días', 'no', 'terceros', 'mía'], /por la demora no pierdes el derecho/], [['me robaron el carro', 'hoy', 'sí'], /123 con la placa/],
  [['mi mamá murió', 'el 2 de enero', 'tenía seguro de vida', 'sí'], /2 de enero de 2027/], [['se me inundó el apartamento', 'hoy', 'no'], /administración/],
  [['no me pagan el siniestro', 'no responden', 'carro', 'hace 45 días', 'sí'], /artículo 1080/], [['me negaron el pago del seguro de la moto porque avisé tarde', 'sí'], /artículo 1078/], [['me ofrecen menos por el carro', 'sí'], /pago parcial/],
  [['revisar una cotización', '1.500.000 al año', 'deducible 10% minimo un salario, terceros 2.000 millones'], /en lo principal está bien armada/], [['me cotizaron 1.200.000 deducible 20% minimo 3 smmlv y terceros 500 millones'], /se queda corto/],
  [['el carro', 'qué es el deducible?'], /Volviendo|Y para seguir|Retomando/], [['el carro', 'por qué'], /año cambia/], [['el carro', 'no sé', 'no sé', 'no sé', 'no sé', 'no sé', 'no sé'], /buscaría/],
  [['hola', 'quiero hablar con una persona'], /persona del equipo/], [['mi tarjeta es 4111 1111 1111 1111'], /número de tarjeta/], [['borra mis datos'], /borré/], [['muy buenas', 'eres un robot?'], /No soy una persona/],
  [['qué mala atención, no me entiendes'], /disculpa/], [['quiero organizar mis gastos'], /Warren/], [['me quiero morir'], /106/], [['el seguro de vida cubre suicidio?'], /106/], [['está muy caro'], /recortar/], [['chao'], /vaya muy bien/],
  [['mi hermano se suicidó y tenía seguro de vida'], /106|Lo siento/], [['el carro', 'mejor la moto'], /moto/], [['el carro', 'renault logan', '2018'], /En cuánto está/], [['😀'], /Violeta/], [['el carro', 'mazda 2019', '50', 'gracias'], /Me quedó faltando/],
  /* Lo que se cuenta de paso se reconoce, se usa y no reemplaza la respuesta */
  [['quiero asegurar mi carro, un mazda 3 2019', 'vivo en ibagué', '70 millones', 'personal', 'no', 'no podría', '2 millones', 'sí, por favor'], /ciudad Ibagué/], [['quiero asegurar mi moto', 'es de mi esposa'], /tarjeta de propiedad[\s\S]*Qué moto/i], [['seguro para mi perro', 'mi mamá tiene 70 años'], /cuántos años tiene/i, /cirugía/],
  [['quiero asegurar mi carro', 'tengo una moto también', 'mazda 2 2020 de 58 millones', 'personal', 'no', 'sí podría', '2 millones', 'no'], /pendiente el seguro de la moto/], [['quiero asegurar mi casa', 'la estoy pagando al banco'], /casa o apartamento/i, /tuya, vives/], [['voy a poner en arriendo mi apartamento'], /De cuánto es el arriendo/], [['voy a arrendar mi casa'], /De cuánto es el arriendo/],
  [['quiero asegurar mi carro, un mazda 3 2019 de 70 millones', 'personal', 'no', 'no podría', 'hasta un millón'], /pesos fijos[\s\S]*compromete tu presupuesto/], [['quiero asegurar mi carro, un mazda 3 2019 de 70 millones', 'personal', 'no', 'no podría', 'hasta un millón y medio'], /un poco más de lo que me dijiste/], [['quiero asegurar mi carro, un mazda 3 2019 de 70 millones', 'personal', 'no', 'no podría', 'no sé'], /golpe corriente/, /de lo que me dijiste/],
  [['no entiendo el deducible'], /parte del daño que pagas tú/], [['no entiendo'], /Qué palabra o qué parte/], [['mi carro no aparece'], /Cuándo fue/], [['me negaron el pago', 'es del carro'], /en cuenta[\s\S]*Qué te dijeron/], [['me armas una póliza para mi carro'], /Qué carro/],
  /* Conversaciones largas, con datos sueltos y preguntas después del consejo */
  [['tengo una camioneta duster 2021 y quiero cambiar de seguro que me está saliendo carísimo'], /cambiarte cuando quieras[\s\S]*cuánto está/], [['tengo una camioneta duster 2021', 'como 75 millones', 'la uso para trabajar y también tengo una moto', 'la estoy pagando', 'no podría', 'unos 2 millones', 'sí', 'sí', 'una NKD de 4 millones'], /La usas solo para transportarte/],
  [['me chocaron anoche en la 5ta con 60', 'Andrea'], /Gracias, Andrea[\s\S]*herido/], [['me chocaron anoche', 'no hay heridos', 'él se pasó el semáforo pero dice que fui yo'], /mandan las pruebas/], [['me chocaron anoche', 'no hay heridos', 'todo riesgo', 'sí', 'y si él no tiene seguro?'], /su propio dinero/], [['me chocaron anoche', 'no hay heridos', 'todo riesgo', 'sí', 'cuánto se demoran'], /un mes para pagar/],
  [['mi papá murió el sábado y no sabemos si tenía seguro', 'Felipe'], /Gracias, Felipe[\s\S]*averiguar si tenía seguro/, /carro 2018/], [['mi papá murió el sábado y no sabemos si tenía seguro', 'trabajaba en una empresa de vigilancia'], /oficina de personal/, /negocio/], [['mi papá murió el sábado y no sabemos si tenía seguro', 'qué papeles necesito'], /registro civil de defunción/], [['mi papá murió el sábado y no sabemos si tenía seguro', 'y para el entierro?'], /plan exequial[\s\S]*Colpensiones/, /Ya pagas uno/], [['mi papá murió el sábado y no sabemos si tenía seguro', 'gracias'], /condolencias/i, /Antes de firmar/],
  [['tengo un restaurante en arriendo con 3 empleados', '35 millones', 'dos semanas', 'y si alguien se intoxica?'], /productos[\s\S]*mensaje/], [['tengo un restaurante en arriendo con 3 empleados', '35 millones', 'dos semanas', 'y si se me daña la nevera con toda la carne'], /bienes refrigerados/],
  [['quiero asegurar la vida de mi esposo que es el que trabaja', 'tenemos dos niñas de 4 y 9 años', '3 millones', 'debemos 80 millones', 'él tiene 38 y fuma', 'no tenemos ahorros', 'sí por favor'], /a 20 años[\s\S]*Fumador: sí/], [['quiero asegurar la vida de mi esposo que es el que trabaja', 'tenemos dos niñas de 4 y 9 años', '3 millones', 'no debemos', 'no tenemos ahorros', '38 años', 'y por cuánto sería?'], /valor asegurado, unos/],
  [['me llegó la renovación del seguro del carro y subió 30%', 'es un kia picanto 2020', 'no he reclamado nada'], /con qué negociar/], [['vamos a viajar a méxico 12 días con mis papás de 68 y 71', 'mi mamá es hipertensa', 'ellos tienen prepagada, no sirve esa?', 'listo mándame el mensaje'], /viaje a México, 12 días/], [['vamos a viajar a méxico 12 días con mis papás de 68 y 71', 'mi mamá es hipertensa', 'cuánto debería cubrir?'], /tope médico/],
  [['vivo en arriendo y quiero asegurar mis cosas', '20 millones', 'no', 'y si se entran a robar?'], /calificado[\s\S]*simple/], [['la aseguradora me negó la cirugía de mi mamá por preexistencia', 'ella no sabía que tenía eso', 'sí, la carta'], /no conocía esa condición cuando firmó/], [['la aseguradora me negó la cirugía de mi mamá por preexistencia', 'es medicina prepagada'], /a la de Salud/], [['cuánto se demora el defensor del consumidor'], /ocho días hábiles/]
];
const vale = (ok, que, por) => { if (ok) bien++; else falla(que, por); };
/* Una cifra que habla de otra cosa no se guarda como respuesta: [cómo empieza, lo que cuenta, dato que no debe cambiar] */
for (const [a, m, k] of [['voy a viajar a españa', 'mi hijo tiene 8 años', 'dias'], ['voy a viajar a españa', 'gano 3 millones', 'dias'], ['voy a viajar a españa', 'llevo 5 años con ese banco', 'dias'], ['seguro para mi perro', 'tengo 45 años', 'edad'], ['seguro para mi perro', 'mi hijo tiene 8 años', 'edad'], ['quiero asegurar mi carro', 'la casa vale 200 millones', 'valor'],
  ['quiero asegurar mi carro', 'gano 3 millones', 'valor'], ['quiero asegurar mi moto', 'debo 20 millones', 'valor'], ['quiero asegurar mi moto', 'el carro vale 40 millones', 'valor'], ['me piden una póliza de cumplimiento', 'gano 3 millones', 'valor'], ['me piden una póliza de cumplimiento', 'tengo 45 años', 'meses'], ['plan exequial', 'tengo 45 años', 'ya'],
  ['me chocaron el carro', 'tengo 45 años', 'heridos'], ['quiero comprar el soat', 'mi hijo tiene 8 años', 'viejo'], ['tengo una tienda y quiero asegurarla', 'gano 3 millones', 'valor'], ['tengo una tienda y quiero asegurarla', 'pago 800 mil de arriendo', 'valor'], ['voy a arrendar mi apartamento', 'debo 20 millones', 'canon'], ['me negaron el pago', 'mi hijo tiene 8 años', 'motivo']]) {
  const {st, texto} = corre(['hola', 'Ana', a, m]); vale(st.d[k] === undefined, `${a} › ${m}`, `guardó ${k}=${st.d[k]}`); vale(!/no te entendí|estar segura de entenderte|no quiero suponer/.test(texto), `${a} › ${m}`, `dijo que no entendió: ${texto.slice(0, 120)}`);
}
for (const [ms, si, no] of ENTERAS) { const todo = ms.map((_, i) => corre(ms.slice(0, i + 1)).texto).join('\n'); if (!si.test(todo)) falla(ms.join(' › '), `esperaba ${si} y dijo: ${todo.slice(-700).replace(/\n/g, ' ⏎ ')}`); else if (no && no.test(todo)) falla(ms.join(' › '), `no debía decir ${no}`); else bien++; }
/* En la página web no hay nadie más atendiendo: no se puede prometer un relevo */
for (const [ms] of ENTERAS.concat(CHARLAS, [[['no sirves para nada', 'inútil', 'eres un inútil']], [['quiero hablar con una persona']], [['asdf qwer', 'zxcv asdf', 'qwer zxcv', 'poiu lkjh']], [['me quiero morir', 'necesito hablar con alguien']]])) { let st = A.nuevo(), ahora = Date.UTC(2027, 0, 13, 15); for (const m of ms) { const r = A.responder(st, m, {ahora, equipo: false}); st = r.estado; ahora += 6e4; const todo = r.respuestas.filter(x => !x.literal).map(x => x.texto).concat(r.chips).join('\n'); if (/persona del equipo|te paso con|le aviso a una|ya le aviso|hablar con una persona/i.test(todo) || r.acciones.some(a => a.a === 'persona')) falla(ms.join(' › '), `ofrece una persona que no hay: ${todo.slice(0, 300)}`); else if (!todo.trim()) falla(ms.join(' › '), 'se quedó sin respuesta'); else bien++; } }
for (const [ms, si, no] of CHARLAS) { const {texto} = corre(ms); if (!si.test(texto)) falla(ms.join(' › '), `esperaba ${si} y dijo: ${texto.slice(0, 260).replace(/\n/g, ' ⏎ ')}`); else if (no && no.test(texto)) falla(ms.join(' › '), `no debía decir ${no}`); else bien++; }

/* El cálculo del riesgo, contra sesenta perfiles resueltos con la calculadora en Python del modelo original, para 2027 */
const Ri = require('../violeta/riesgo.js'); for (const [edad, limpio, circula, modelo, cc, combustible, f] of [[59, 26, 'rural', 1999, 2500, 'gasolina', 0.032858], [64, 2, 'rural', 2027, 1000, 'gasolina', 0.086166], [26, 26, 'rural', 2005, 1300, 'diesel', 0.020954], [46, 'reciente', 'rural', 2027, 1000, 'diesel', 0.32626], [35, 18, 'rural', 2008, 2500, 'gasolina', 0.023591], [41, 17, 'rural', 1996, 1600, 'diesel', 0.037661], [90, 24, 'grande', 1993, 1600, 'diesel', 0.055892], [76, 22, 'municipio', 2013, 1800, 'gasolina', 0.04673], [28, 23, 'intermedia', 2026, 1800, 'diesel', 0.039395], [27, 4, 'intermedia', 1997, 2500, 'gasolina', 0.07119], [71, 22, 'intermedia', 1992, 1300, 'diesel', 0.04834], [81, 30, 'rural', 2027, 3000, 'gasolina', 0.042827], [26, 22, 'intermedia', 1993, 1800, 'diesel', 0.030663], [62, 'reciente', 'municipio', 1991, 3000, 'diesel', 0.37258], [25, 12, 'municipio', 2003, 1800, 'gasolina', 0.056909], [81, 17, 'grande', 1995, 1400, 'diesel', 0.055892], [35, 21, 'intermedia', 2017, 1800, 'diesel', 0.051136], [47, 7, 'municipio', 1999, 1300, 'gasolina', 0.093627], [19, 'reciente', 'intermedia', 2021, 1400, 'diesel', 0.714258], [86, 14, 'rural', 2013, 2000, 'gasolina', 0.041348], [89, 3, 'grande', 2015, 2500, 'diesel', 0.192656], [69, 'reciente', 'municipio', 1993, 1600, 'gasolina', 0.271722], [61, 'reciente', 'municipio', 1993, 1300, 'gasolina', 0.257456], [64, 4, 'grande', 1991, 1300, 'gasolina', 0.109936], [62, 27, 'rural', 2013, 3000, 'gasolina', 0.042806], [77, 'reciente', 'rural', 2020, 3000, 'diesel', 0.458456], [61, 6, 'rural', 2006, 3000, 'gasolina', 0.088436], [85, 20, 'intermedia', 2013, 1400, 'gasolina', 0.054006], [51, 24, 'intermedia', 2023, 2000, 'gasolina', 0.061163], [87, 25, 'municipio', 2022, 2000, 'gasolina', 0.053124], [69, 'reciente', 'intermedia', 2004, 1600, 'diesel', 0.371904], [21, 22, 'municipio', 2007, 3000, 'diesel', 0.039727], [62, 'reciente', 'rural', 2018, 2000, 'diesel', 0.399023], [78, 19, 'grande', 2002, 2000, 'gasolina', 0.050101], [18, 29, 'rural', 2020, 2000, 'gasolina', 0.060129], [43, 2, 'intermedia', 2020, 1400, 'diesel', 0.189529], [68, 5, 'municipio', 2019, 2500, 'gasolina', 0.136332], [21, 21, 'grande', 1999, 3000, 'gasolina', 0.042471], [37, 25, 'rural', 2025, 1400, 'gasolina', 0.02855], [31, 26, 'municipio', 2023, 1400, 'diesel', 0.042389], [21, 24, 'municipio', 2006, 1600, 'diesel', 0.034313], [51, 29, 'rural', 2024, 2500, 'gasolina', 0.044111], [76, 16, 'municipio', 2027, 2500, 'gasolina', 0.047113], [74, 4, 'municipio', 2001, 1000, 'gasolina', 0.091474], [33, 25, 'grande', 2025, 1000, 'diesel', 0.048664], [89, 1, 'intermedia', 1993, 1600, 'gasolina', 0.111574], [82, 10, 'grande', 2018, 1000, 'gasolina', 0.123083], [82, 16, 'grande', 2022, 1600, 'diesel', 0.075034], [79, 26, 'municipio', 2022, 1600, 'diesel', 0.059264], [71, 2, 'intermedia', 1997, 2500, 'diesel', 0.140277], [72, 28, 'rural', 1994, 1600, 'diesel', 0.036795], [64, 7, 'grande', 1999, 1800, 'gasolina', 0.116027], [30, 5, 'municipio', 2015, 3000, 'gasolina', 0.084221], [83, 11, 'municipio', 2015, 2000, 'diesel', 0.115399], [64, 'reciente', 'grande', 1991, 2000, 'diesel', 0.432529], [60, 29, 'rural', 2023, 1800, 'gasolina', 0.041552], [31, 28, 'rural', 1995, 1800, 'diesel', 0.026318], [52, 4, 'grande', 1998, 2500, 'diesel', 0.153095], [83, 'reciente', 'rural', 2026, 3000, 'diesel', 0.420313], [41, 'reciente', 'rural', 2017, 1300, 'diesel', 0.384016]]) vale(Math.abs(Ri.calcula({edad, limpio, circula, modelo, cc, combustible}, 2027).f - f) < 1e-5, `riesgo a los ${edad} años`, 'no coincide con el modelo original');

/* 4. Lo mismo, de usted */
for (const [ms] of CHARLAS.concat(RUTA.map(([, m]) => [[m]]), SABE.map(([, m]) => [[m]]))) { const u = ['Buenos días, ¿me puede ayudar por favor?', ...ms.filter(m => !/^(me quiero|el seguro de vida cubre su|borra)/.test(m)), 'gracias, muy amable']; const {st} = corre(u); if (st.yo.trato === 'usted') bien++; }

/* 5. Ruido: mensajes al azar de todas las conversaciones, revueltos */
const bolsa = [...new Set(CHARLAS.flatMap(c => c[0]).concat(RUTA.map(x => x[1]), SABE.map(x => x[1]), require('fs').readFileSync(`${__dirname}/frases_violeta.txt`, 'utf8').split('\n').filter(Boolean).map(l => l.split(' | ')[0]), ['sí', 'no', 'no sé', 'ok', 'por qué', 'por qué?', 'y ahora qué hago', 'no entiendo', 'eso no me sirve', '???', '10', '2 millones', 'jajaja', 'otra cosa', 'Pedir cotizaciones', 'pero mi primo dice que eso es mentira', 'uy no', 'cuánto', '1', 'mañana te digo', 'lo voy a pensar', 'explícame mejor', 'ya', 'nada', 'el de ella', 'x', 'usted qué me recomienda', 'más barato']))]; let s = 11; const azar = n => (s = (s * 16807) % 2147483647) % n;
for (let i = 0; i < 3000; i++) { const ms = Array.from({length: 7}, () => bolsa[azar(bolsa.length)]); if (i % 3 === 0) ms.unshift('Buenas, ¿usted me puede ayudar?'); try { corre(ms, undefined, i % 2 ? 'usted' : null); bien++; } catch (e) { falla(ms.join(' › '), e.stack.split('\n').slice(0, 3).join(' ')); } }
/* 6. Frases sueltas de la vida real, revisadas a ojo: a dónde va cada una, de tú y de usted */
const destino = require('./fija.js'); for (const l of require('fs').readFileSync(`${__dirname}/frases_violeta.txt`, 'utf8').split('\n').filter(Boolean)) { const [m, va] = l.split(' | '), d = destino(m, {q: 'violeta'}); d === va ? bien++ : falla(m, `fue a «${d}» y debía ir a «${va}»`); corre(['hola', 'Marcela', m]); corre(['Buenos días, ¿me puede ayudar por favor?', 'Marcela', m]); bien++; }
console.log(`${mal ? '✗' : '✓'} Violeta: ${bien} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
