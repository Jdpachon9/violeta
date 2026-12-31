<p><a href="https://juandavidpachonmoya.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="marca/jd-linea-claro.svg"><img src="marca/jd-linea.svg" alt="Juan David Pachón Moya" height="32"></picture></a></p>

# Violeta

Violeta es una asesora virtual de seguros para Colombia. Orienta sobre cualquier ramo (vehículo, vida, hogar, salud, exequias, viaje, mascotas, arrendamiento, empresa y cumplimiento), compara cotizaciones y acompaña el reclamo cuando ocurre un siniestro.

- [Visitar la página](https://jdpachon9.github.io/violeta/)
- [Probar el chat](https://jdpachon9.github.io/violeta/probar/)
- [Política de datos](https://jdpachon9.github.io/violeta/privacidad.html)

[![Portada de Violeta: una póliza de automóviles con las notas de la asesora al margen](imagenes/compartir.jpg)](https://jdpachon9.github.io/violeta/)

## El problema

Solo el 9,3 % de las viviendas del país tiene un seguro de hogar ([Fasecolda, 2026](https://www.lafm.com.co/economia/colombia-viviendas-seguros-hogar-fasecolda-412690)) y apenas el 12 % de los vehículos cuenta con un seguro voluntario ([Fasecolda, 2026](https://www.fasecolda.com/wp-content/uploads/Comunicado-Ganadores-Premios-Via-2026.pdf)). Quien sí está asegurado suele descubrir qué cubre su póliza el día que la necesita: el terremoto del 10 de agosto de 2026 dejó 92.336 reclamaciones hasta el 25 de septiembre, según el mismo balance.

Violeta trabaja en los tres momentos en que se pierde dinero: al contratar, cuando no se sabe qué pedir; al comparar, cuando dos precios parecen iguales y no lo son; y al reclamar, cuando se vence un plazo o se acepta un «no» sin respuesta.

## Cómo funciona

```mermaid
flowchart TD
  A[Mensaje de la persona: texto, audio, foto o PDF] --> B[Las reglas identifican el caso y los datos]
  B --> C{¿Falta un dato?}
  C -- Sí --> D[Una sola pregunta]
  C -- No --> E[Recomendación, pasos o carta]
  D --> F[La IA redacta con naturalidad]
  E --> F
  F --> G{¿Agregó una cifra, una marca o una promesa?}
  G -- Sí --> H[Se envía el texto de las reglas]
  G -- No --> I[Se envía el texto de la IA]
```

- **Las reglas deciden.** Qué cobertura conviene, qué plazo corre y qué artículo aplica está escrito en código que se puede auditar. Sin conexión a la IA, Violeta sigue atendiendo.
- **La IA pone la voz.** Un filtro compara lo que redactó con lo que decidieron las reglas y descarta la respuesta si aparece algo nuevo.
- **Los plazos se calculan.** Los días hábiles descuentan los festivos de Colombia y las cartas salen con la fecha y el artículo que corresponden.
- **El riesgo se estima con un modelo.** Con seis datos calcula la probabilidad de que un conductor tenga un siniestro en un año y muestra qué la sube o la baja. Usa los factores del modelo explicable de [siniestralidad-seguros](https://github.com/Jdpachon9/siniestralidad-seguros), entrenado con 677.991 pólizas de autos de Francia, y aclara que no sirve para estimar un precio en Colombia.
- **Sigue el hilo.** Una frase corta se interpreta con lo que se venía hablando: después de «mi hijo va a manejar mi carro», «¿y si choca a otro?» no necesita más explicación.
- **Trata de usted.** Cambia al tuteo solo si la persona lo pide.
- **Reconoce cuándo no es momento de hablar de seguros.** Ante una crisis emocional, un herido o una muerte, primero atiende a la persona y le indica a dónde llamar.

Violeta no nombra aseguradoras ni inventa precios. El único valor que informa es el del SOAT, porque su tarifa máxima es oficial.

## Fuentes de las cifras

| Dato | Fuente |
|---|---|
| Salario mínimo 2027 | Decreto 1985 de 2026 |
| UVT 2027 | Resolución DIAN 000045 de 2026 |
| Tarifas del SOAT 2027 | Circular Externa 013 de 2026, Superintendencia Financiera |
| Topes de cobertura del SOAT | Decretos 780 de 2016 y 2497 de 2022 |
| Factores de riesgo de un conductor | Modelo de [siniestralidad-seguros](https://github.com/Jdpachon9/siniestralidad-seguros), con pólizas públicas de Francia |
| Avisos, pagos, objeciones y prescripción | Código de Comercio, artículos 1058, 1060, 1068, 1071, 1075, 1077, 1078, 1080, 1081 y 1133 |

Las cifras que cambian cada año están en un solo archivo: [`violeta/cifras.js`](violeta/cifras.js).

## Canales

La página funciona en GitHub Pages y no envía datos a ningún servidor: el asistente corre en el navegador. Para WhatsApp, Instagram y Messenger, el mismo asistente se publica con [`servidor/`](servidor/servidor.js), escrito en Node sin dependencias. Además de conversar, el servidor:

- espera a que la persona termine de escribir y responde una sola vez;
- transcribe audios y lee fotos y PDF de cotizaciones;
- entrega el caso resumido a una persona del equipo, que contesta desde su propio WhatsApp;
- guarda las conversaciones cifradas, sin el número de teléfono, y las borra cuando se lo piden.

Los números y enlaces de cada canal se escriben en [`contacto.js`](contacto.js). Mientras estén vacíos, la página invita a probar el chat y la asistente aclara que atiende sola, sin ofrecer un relevo que no existe.

## Ejecución

```bash
python3 -m http.server 8000     # la página, en http://localhost:8000
npm test                        # todas las pruebas
node pruebas/habla.js violeta "me chocaron" "no hay heridos"
npm start                       # el servidor; pide las variables descritas en servidor/servidor.js
```

En Cloud Run, con las claves en Secret Manager y Firestore como memoria:

```bash
gcloud run deploy violeta --source . --region us-central1 --allow-unauthenticated --max-instances 3 \
  --set-env-vars MEMORIA=firestore,WHATSAPP_PHONE_ID=…,URL_PRIVACIDAD=https://jdpachon9.github.io/violeta/privacidad.html \
  --set-secrets META_VERIFY_TOKEN=…,META_APP_SECRET=…,WHATSAPP_TOKEN=…,GEMINI_API_KEY=…,SECRETO=…
```

En Firestore conviene crear una política de TTL sobre el campo `vence` de las colecciones `charlas` y `vistos`, para que lo vencido se elimine solo.

## Pruebas

Las pruebas cubren 585 frases escritas como escribe la gente, 23 conversaciones largas revisadas de principio a fin, 512 respuestas de sí o no, 324 respuestas a preguntas de escoger, tres mil conversaciones al azar, el filtro de la IA y el servidor completo con Meta, Gemini y Firestore simulados. El servidor aún no está conectado a cuentas reales de Meta.

## Alcance

Violeta orienta: no expide pólizas, no recibe pagos y no es una aseguradora ni una intermediaria. Cobrar una comisión por cada seguro vendido exige formalizar esa relación con una agencia o un corredor y acreditar la idoneidad que pide la Superintendencia Financiera (Circular Externa 050 de 2015).

Las condiciones de cada seguro son las que dice su póliza.

## Estructura

| Carpeta | Contenido |
|---|---|
| `violeta/` | El oficio: temas, preguntas, respuestas, reclamos y cifras |
| `motor/` | La conversación, compartida con [Warren](https://github.com/Jdpachon9/warren), asesor de finanzas personales |
| `servidor/` | WhatsApp, Instagram y Messenger |
| `probar/` | El chat, con los casos frecuentes y las notas que toma la asesora |
| `index.html`, `estilo.css`, `pagina.js` | La página: qué asegurar, el comparador de cotizaciones y los plazos de un reclamo |
| `grabado.js` | El fondo de la portada: una flor dibujada con código, en líneas finas como la impresión de seguridad de una póliza |
| `pruebas/` | Las pruebas |

Las tipografías Besley y Libre Franklin se usan bajo la licencia SIL Open Font; los textos están en `fuentes/`.

La idea del producto es mía: una asesora de seguros por chat que acompaña al contratar, al comparar y al reclamar. Se desarrolló con asistencia de inteligencia artificial, que abarcó el código, las respuestas y el diseño de la página.

[LinkedIn](https://www.linkedin.com/in/juan-david-pachon-moya-00554417b/)
