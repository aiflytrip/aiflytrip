import { type GuideSchema } from "@/content/schema";
import { SOURCES } from "@/content/data/sources";
import { type z } from "zod";

type PostInput = z.input<typeof GuideSchema>;

/**
 * Spanish edition of the blog, served under /es/blog. Each post is written
 * for Spanish-speaking readers rather than translated line by line, and
 * names the English post it corresponds to (translationOf) so both pages
 * carry hreflang alternates. Related guides must be Spanish posts.
 */
export const spanishPosts: PostInput[] = [
  {
    slug: "como-fijan-las-aerolineas-el-precio-de-los-vuelos",
    locale: "es",
    translationOf: "how-airline-pricing-works",
    photo: "cheap-flights",
    category: "flights",
    status: "published",
    lastReviewed: "2026-10-21",
    title: "Cómo fijan las aerolíneas el precio de los vuelos",
    description:
      "Cómo ponen precio las aerolíneas a los billetes: clases tarifarias, demanda, competencia y antelación, y por qué el mismo asiento cuesta distinto.",
    headline:
      "Cómo funcionan los precios de los vuelos y por qué cambian tanto",
    intro:
      "Las aerolíneas ponen precio a sus billetes dividiendo cada cabina en clases tarifarias, cada una con su propio precio, sus propias condiciones y un número limitado de asientos. Después, un sistema de gestión de ingresos abre y cierra esas clases según la demanda, la competencia, el tiempo que falta para el vuelo y los asientos que quedan. Por eso dos personas en el mismo avión suelen pagar cantidades muy distintas, y una tarifa que viste por la mañana puede haber desaparecido por la tarde. Esta guía explica la estructura de precios de las aerolíneas con palabras sencillas y cómo aprovecharla al reservar.",
    sections: [
      {
        heading: "La estructura de tarifas: una cabina, muchos precios",
        paragraphs: [
          "Una aerolínea no fija un único precio para la clase turista de un vuelo. Reparte los asientos en grupos, llamados clases tarifarias o «buckets», y cada grupo tiene su precio y sus reglas. El grupo más barato puede no permitir cambios ni incluir maleta facturada, mientras que otro más caro en la misma cabina se puede cambiar o reembolsar.",
          "Cada grupo tiene un número limitado de asientos a la venta. Cuando se agota el más barato, el siguiente pasa a ser el precio más bajo disponible, así que la tarifa sube de golpe aunque el vuelo no haya cambiado en nada. Esa es la razón principal de que los precios salten en lugar de subir poco a poco.",
          "Cada clase tarifaria tiene un código de una letra que a menudo aparece en la reserva o en el billete electrónico. Las letras no son iguales en todas las aerolíneas, pero muchas siguen un patrón parecido:",
        ],
        bullets: [
          "Primera clase: a menudo F o A",
          "Business: a menudo J, C, D o I, con las tarifas flexibles en lo más alto",
          "Turista premium: a menudo W o P",
          "Turista con tarifa completa: normalmente Y, la más flexible y la más cara de la cabina turista",
          "Turista con descuento: letras como B, M, H, K, L, Q, V o T, con menos derechos de cambio o reembolso cuanto más barata es",
          "Tarifa básica o ligera: los asientos más baratos, a menudo sin maleta facturada, sin elegir asiento y sin cambios",
        ],
      },
      {
        heading:
          "Cómo fijan los precios las aerolíneas: demanda y gestión de ingresos",
        paragraphs: [
          "Las aerolíneas calculan cuánto se llenará cada vuelo a partir de cómo se vendieron vuelos anteriores en esa ruta y de cómo van las reservas esta vez. Este proceso se llama gestión de ingresos (revenue management) y lo actualiza un software constantemente. Si un vuelo se llena más rápido de lo previsto, se ofrecen menos asientos a precios bajos. Si se vende despacio, pueden volver a abrirse plazas más baratas, y por eso las tarifas a veces también bajan.",
          "La demanda sigue patrones que se pueden prever. Las vacaciones escolares, los puentes, los grandes eventos y los días más populares de la semana encarecen los vuelos. Los vuelos a primera hora, a última hora y entre semana suelen tener menos demanda y, por tanto, suelen ser más baratos.",
        ],
        bullets: [],
      },
      {
        heading: "La competencia y la propia ruta",
        paragraphs: [
          "La misma distancia puede costar cantidades muy distintas en rutas diferentes. Donde compiten varias aerolíneas, sobre todo si una es de bajo coste, las tarifas tienden a ser más bajas. Donde una sola aerolínea opera la ruta, tiene menos motivos para hacer descuentos.",
          "Por eso un viaje con escala a veces es más barato que el vuelo directo, aunque use dos aviones. La aerolínea con escala compite por tu reserva con el vuelo directo, y el precio es su forma de ganar. Comparar aeropuertos cercanos funciona por la misma razón.",
        ],
        bullets: [],
      },
      {
        heading: "La antelación: reservar pronto o reservar tarde",
        paragraphs: [
          "Como norma general, los grupos de asientos más baratos se venden primero, y quien reserva cerca de la salida suele viajar por trabajo o por una urgencia y está dispuesto a pagar más. Por eso las tarifas suelen subir en las últimas semanas antes del vuelo.",
          "Reservar con muchísima antelación tampoco garantiza el mejor precio, porque las aerolíneas pueden no abrir sus tarifas más bajas hasta ver cómo se vende el vuelo. No existe un día ni un número de semanas que funcione para todas las rutas, y cualquier cifra que leas es, como mucho, una media. Es más fiable empezar a mirar precios pronto, activar una alerta y reservar cuando la tarifa sea buena para tus fechas en lugar de esperar una perfecta.",
        ],
        bullets: [],
      },
      {
        heading: "De qué se compone el precio final",
        paragraphs: [
          "Lo que pagas es la tarifa de la aerolínea más los impuestos, las tasas aeroportuarias y los recargos que añada la compañía. Los impuestos y las tasas dependen de los aeropuertos y países del viaje, así que dos billetes que parecen similares pueden estar construidos de forma muy distinta.",
          "En la Unión Europea, el Reglamento 1008/2008 obliga a mostrar desde el principio el precio final con todos los impuestos, tasas y cargos inevitables, y los suplementos opcionales solo se añaden si tú los eliges. Aun así, las maletas y los asientos van aparte, así que compara siempre el total con lo que realmente vas a llevar.",
        ],
        bullets: [],
      },
      {
        heading: "Por qué cambia el precio mientras buscas",
        paragraphs: [
          "Si una tarifa cambia entre dos búsquedas, o entre la página de resultados y la de pago, casi siempre hay una explicación sencilla.",
          "Mucha gente cree que las aerolíneas suben el precio porque ya has buscado antes. Hay pocas pruebas de ello, y los motivos de abajo explican la mayoría de los casos. Si quieres descartarlo, compara en una ventana privada del navegador, que no cuesta nada.",
        ],
        bullets: [
          "Se vendió a otra persona el último asiento de un grupo barato",
          "Un comparador mostraba un precio guardado que ya estaba desactualizado",
          "Buscaste para varios pasajeros: si solo queda un asiento barato, a todos se les cotiza el precio más alto, así que prueba a buscar para una sola persona y compara",
          "El precio se mostraba en otra moneda y cambió el tipo de cambio",
          "Una web de reservas añadió su propio cargo en el paso de pago",
        ],
      },
      {
        heading: "Qué significa todo esto al reservar",
        paragraphs: [
          "Como el precio depende de la demanda y de las reglas de cada tarifa, lo que más puedes cambiar son las fechas, los aeropuertos y el tipo de tarifa. Mira varios días antes y después de tus fechas preferidas, compara el total con las maletas que necesitas y lee las condiciones de cambio y reembolso antes de pagar la opción más barata.",
          "Cuando tengas una tarifa en mente, añádela a nuestra [calculadora de presupuesto de viaje](/es/herramientas/calculadora-presupuesto-viaje) junto con el alojamiento y el gasto diario para ver el coste total, o deja que el [planificador de viajes con IA](/es/planificar) prepare un plan con opciones de vuelo y una estimación de presupuesto para tus fechas.",
        ],
        bullets: [
          "Sé flexible con fechas y horarios antes que con cualquier otra cosa",
          "Compara el precio total, con maletas y asientos incluidos",
          "Lee las condiciones de la tarifa, no solo el precio",
          "Activa una alerta de precio en lugar de buscar una y otra vez",
          "Reserva cuando el precio sea bueno para tus fechas",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo fijan las aerolíneas el precio de los billetes?",
        answer:
          "Dividen cada cabina en clases tarifarias con precios y reglas distintas y usan un software de gestión de ingresos para decidir cuántos asientos vender en cada una. La demanda, la competencia en la ruta, los días que faltan para el vuelo y los asientos libres mueven el precio que ves.",
      },
      {
        question: "¿Qué es la estructura de tarifas de una aerolínea?",
        answer:
          "Es el conjunto de clases tarifarias que una aerolínea vende en un vuelo, cada una identificada con una letra. Las clases altas cuestan más y permiten cambios o reembolsos, mientras que las más baratas tienen las condiciones más estrictas y menos asientos.",
      },
      {
        question:
          "¿Por qué ha subido el precio de mi vuelo de un día para otro?",
        answer:
          "Lo más habitual es que se agotara el grupo de asientos más barato y el siguiente, más caro, pasara a ser el precio más bajo a la venta. Las previsiones de demanda también se actualizan a menudo y pueden reducir los asientos que se ofrecen a precios bajos.",
      },
      {
        question: "¿Suben los precios de los vuelos cuanto más buscas?",
        answer:
          "Hay pocas pruebas de que las aerolíneas suban las tarifas porque hayas buscado antes. Los cambios suelen deberse a que se venden los asientos baratos o a que un comparador mostraba un precio antiguo. Comparar en una ventana privada es una forma sencilla de comprobarlo.",
      },
    ],
    related: {
      destinations: [],
      itineraries: [],
      guides: [
        "ejemplo-de-itinerario-de-viaje",
        "ejemplo-de-itinerario-de-vuelo",
      ],
    },
    sources: [SOURCES.eu1008Es, SOURCES.euAirRightsEs, SOURCES.aesaPassengers],
  },
  {
    slug: "ejemplo-de-itinerario-de-viaje",
    locale: "es",
    translationOf: "how-to-build-a-travel-itinerary",
    photo: "itinerary",
    category: "itineraries",
    status: "published",
    lastReviewed: "2026-10-21",
    title: "Ejemplo de itinerario de viaje y plantilla gratis",
    description:
      "Mira un ejemplo completo de itinerario de viaje de 3 días, copia nuestra plantilla gratis día a día y aprende a hacer el tuyo paso a paso.",
    headline: "Ejemplo de itinerario de viaje y plantilla: cómo hacer el tuyo",
    intro:
      "Aquí tienes un ejemplo completo de itinerario de viaje de tres días, seguido de una plantilla gratis que puedes copiar y de los pasos que usamos para crearlo. Un buen itinerario no consiste en meterlo todo, sino en que cada día funcione: tiempos de desplazamiento realistas, un orden lógico y margen para respirar.",
    sections: [
      {
        heading: "Ejemplo de itinerario de viaje: 3 días en Lisboa",
        paragraphs: [
          "Este ejemplo de itinerario es para una escapada de tres días con llegada por la mañana y salida por la tarde. Tiene dos «anclas», el castillo y una excursión a Sintra, y cada día se queda en una o dos zonas. Copia su estructura, no sus horas exactas, y comprueba los días de apertura y las condiciones de las entradas en las webs oficiales antes de cerrar el tuyo.",
        ],
        bullets: [
          "Día 1, llegada: aterrizas por la mañana y dejas las maletas en un hotel de la Baixa. Tarde: paseo tranquilo por las calles llanas de la Baixa hasta la plaza junto al río y subida al Chiado. Noche: cena en el Chiado o en el Bairro Alto. Desplazamientos: a pie",
          "Día 2, castillo y Alfama: mañana en el castillo, llegando a la hora de apertura con la entrada comprada. Tarde: callejuelas y miradores de Alfama, con una comida tardía cerca. Noche: cena en Alfama con mesa reservada. Desplazamientos: tranvía o autobús cuesta arriba y bajada a pie. Plan B: un museo cubierto si llueve",
          "Día 3, excursión a Sintra: tren por la mañana desde la estación del Rossio y visita a un palacio con entrada de horario fijo. Tarde: un segundo palacio o los jardines y tren de vuelta. Noche: cena tranquila cerca del hotel. Plan B: deja Sintra para un día seco e intercámbialo con el día dos",
          "Salida: si el vuelo es lo bastante tarde, pasa la mañana en Belém, al oeste junto al río, y luego recoge las maletas con tiempo de sobra para ir al aeropuerto",
        ],
      },
      {
        heading: "Plantilla de itinerario de viaje gratis",
        paragraphs: [
          "No necesitas ningún programa especial para hacer un itinerario. Sirve una aplicación de notas, una hoja de cálculo o un papel, siempre que cada día siga el mismo esquema sencillo. Copia el esquema de abajo una vez por cada día del viaje y rellénalo siguiendo los pasos de más abajo.",
          "Rellena primero lo que es fijo, como los vuelos, la hora de entrada al alojamiento y las entradas con horario, y después añade los planes flexibles alrededor. Sé breve: una o dos líneas por cada parte del día bastan para seguirlo sobre la marcha.",
        ],
        bullets: [
          "Día y fecha, y dónde duermes esa noche",
          "Zona del día: el barrio o los dos barrios en los que vas a estar",
          "Mañana: actividad principal, con horario de apertura y localizador si lo hay",
          "Tarde: segunda actividad o un bloque libre",
          "Noche: zona para cenar y lo que tengas reservado",
          "Desplazamientos: cómo te moverás entre sitios y cuánto tardarás más o menos",
          "Plan B para mal tiempo o un cierre inesperado",
          "Notas: entradas que mostrar, días de cierre, cosas que comprobar",
        ],
      },
      {
        heading: "Muestra de itinerario: un día rellenado",
        paragraphs: [
          "Así queda la plantilla rellenada con el día dos del ejemplo de Lisboa, para que veas cuánto detalle es suficiente. Las horas son orientativas, no un horario que seguir.",
        ],
        bullets: [
          "Día 2, sábado: duermo en la Baixa, en el mismo hotel que anoche",
          "Zona del día: la colina del castillo y Alfama",
          "Mañana: el castillo, llegando pronto antes de que se llene; entrada guardada en el móvil",
          "Tarde: callejuelas y miradores de Alfama, con comida tardía cerca; nada reservado",
          "Noche: cena en Alfama, mesa reservada a las 20:00; vuelta a pie cuesta abajo",
          "Desplazamientos: a pie desde el hotel, contando media hora de subida, o tranvía o autobús",
          "Plan B: cambiar los miradores por un museo cubierto si llueve",
          "Notas: comprobar los días de apertura del castillo; llevar calzado cómodo para calles empinadas y empedradas",
        ],
      },
      {
        heading: "Cómo hacer un itinerario de viaje paso a paso",
        paragraphs: [
          "El ejemplo de arriba sale de un método sencillo que puedes usar en cualquier viaje. El castillo está sobre Alfama, así que el día dos se convirtió en un día de Alfama. Sintra necesita casi una jornada entera, así que se quedó el día tres para ella sola. Las calles llanas de la Baixa y el Chiado encajan con una tarde de llegada en la que estás cansado, y Belém cabe en una última mañana. Estos son los pasos.",
        ],
        bullets: [],
      },
      {
        heading: "1. Empieza por unas pocas anclas",
        paragraphs: [
          "Elige las pocas cosas que harían que el viaje mereciera la pena: un museo que siempre has querido ver, un barrio concreto, una excursión, una comida especial. Son tus anclas, y todo lo demás se organiza a su alrededor.",
          "Mantén la lista corta: dos o tres anclas para una escapada corta, y como mucho una al día en un viaje largo. Si aún no sabes cuántos días dedicar a cada sitio, nuestra herramienta gratuita [¿cuántos días necesito?](/es/herramientas/cuantos-dias) te sugiere una duración y los días de cada parada.",
        ],
        bullets: [],
      },
      {
        heading: "2. Agrupa cada día por zonas",
        paragraphs: [
          "El error más común es cruzar la ciudad de un lado a otro varias veces al día. Pon en el mismo día los sitios que están cerca entre sí y dedica cada jornada a uno o dos barrios. Pasarás más tiempo viendo cosas y menos en el transporte.",
          "Marca tus anclas y lo imprescindible en un mapa y dibuja círculos alrededor de los grupos. Cada círculo será un día o medio día.",
        ],
        bullets: [],
      },
      {
        heading: "3. Calcula los desplazamientos con sinceridad",
        paragraphs: [
          "Los trayectos casi siempre duran más de lo que dice el mapa cuando sumas el camino hasta la estación, las esperas, encontrar la entrada y algún giro equivocado. Añade margen a cada desplazamiento, sobre todo en una ciudad que no conoces.",
          "Para excursiones y cambios de ciudad, consulta horarios reales y cuenta el tiempo para llegar y salir de las estaciones. Un tren de dos horas puede convertirse fácilmente en media jornada de puerta a puerta, así que deja los grandes traslados para la mañana.",
        ],
        bullets: [],
      },
      {
        heading: "4. Deja márgenes, reservas y días de llegada tranquilos",
        paragraphs: [
          "Deja huecos a propósito. Una tarde libre te da sitio para lo que descubras por el camino, absorbe retrasos y evita que el viaje parezca una lista de tareas. Una buena regla es una actividad principal por la mañana y otra por la tarde, con la noche más ligera.",
          "Antes de fijar el orden de los días, comprueba los días y horarios de apertura de tus anclas en sus webs oficiales y reserva primero lo que se agota. Tus horarios de vuelo marcan el primer y el último día: con una llegada temprana, planea algo fácil cerca del alojamiento. Nuestro [ejemplo de itinerario de vuelo](/es/blog/ejemplo-de-itinerario-de-vuelo) explica cómo leer bien esas horas. Si prefieres partir de un borrador, el [planificador de viajes con IA](/es/planificar) crea un itinerario día a día en este formato que luego puedes ajustar.",
        ],
        bullets: [
          "Dos o tres anclas, no una lista larga",
          "Una o dos zonas por día",
          "Desplazamientos realistas y con margen",
          "Un bloque libre cada día o cada dos días",
          "Primero las reservas, después los planes flexibles",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo es un buen ejemplo de itinerario de viaje?",
        answer:
          "Un buen ejemplo da a cada día una zona o un tema, un plan para la mañana, la tarde y la noche, cómo te moverás y un plan B. Tiene una o dos actividades principales al día y deja tiempo para los trayectos, como el ejemplo de tres días en Lisboa de esta guía.",
      },
      {
        question: "¿Qué debe incluir un itinerario de viaje?",
        answer:
          "Como mínimo, las fechas, dónde duermes cada noche, el plan de cada mañana, tarde y noche, cómo te desplazarás entre sitios y las reservas con sus horarios. Un plan B para el mal tiempo y una lista corta de cosas que comprobar lo hacen más fácil de ajustar sobre la marcha.",
      },
      {
        question: "¿Cuántas cosas debo planear por día?",
        answer:
          "Para la mayoría de viajeros, una actividad principal por la mañana y otra por la tarde, con una noche tranquila, es un ritmo cómodo. Si viajas a un ritmo rápido puedes añadir más, pero deja algo de tiempo libre cada uno o dos días.",
      },
      {
        question: "¿Qué formato es mejor para un itinerario de viaje?",
        answer:
          "Una lista día a día es el formato más fácil de seguir. Da a cada día el mismo esquema corto: la zona, el plan de mañana, tarde y noche, los desplazamientos y las reservas con su hora. Una aplicación de notas o una hoja de cálculo funcionan muy bien.",
      },
    ],
    related: {
      destinations: [],
      itineraries: [],
      guides: [
        "ejemplo-de-itinerario-de-vuelo",
        "como-fijan-las-aerolineas-el-precio-de-los-vuelos",
      ],
    },
    sources: [
      SOURCES.esTravelAdvice,
      SOURCES.euAirRightsEs,
      SOURCES.iataTravelers,
    ],
  },
  {
    slug: "ejemplo-de-itinerario-de-vuelo",
    locale: "es",
    translationOf: "what-is-a-flight-itinerary",
    photo: "itinerary",
    category: "flights",
    status: "published",
    lastReviewed: "2026-11-27",
    title: "Qué es un itinerario de vuelo y para qué sirve",
    description:
      "Qué es un itinerario de vuelo y para qué sirve: la definición, ejemplos de ida y vuelta y con escala, y cómo leer cada línea de tu reserva.",
    headline: "Qué es un itinerario de vuelo, para qué sirve y cómo leerlo",
    intro:
      "Un itinerario de vuelo es la lista de los vuelos que forman un viaje: desde dónde y hacia dónde vuelas, en qué fechas y a qué horas y, si ya está reservado, con qué localizador. Sirve para comprobar tu reserva antes de volar, para facturar y, cuando viajas solo con billete de ida, para demostrar tu viaje en un control de fronteras o en una solicitud de visado. La palabra se usa para dos cosas distintas: el plan que haces tú antes de reservar y el documento que te envía la aerolínea al reservar, y confundirlas causa problemas reales en el mostrador de facturación y en las solicitudes de visado. Abajo tienes dos ejemplos de itinerario de vuelo, uno de ida y vuelta y otro con escala, seguidos de lo que significa cada línea.",
    sections: [
      {
        heading: "Ejemplo de itinerario de vuelo de ida y vuelta",
        paragraphs: [
          "Así son las líneas principales de un itinerario de ida y vuelta ya reservado. Todos los datos son inventados, incluido el código de la aerolínea, los números de vuelo y las horas, así que úsalo solo para reconocer la estructura del tuyo.",
        ],
        bullets: [
          "Pasajero: VIAJERA / EJEMPLO SRA",
          "Localizador: ABC123. Número de billete: trece dígitos",
          "Ida, 14 de mayo: vuelo XX 101, Madrid-Barajas (MAD) Terminal 4 a Lisboa (LIS) Terminal 1",
          "Sale a las 09:40 y llega a las 10:05, horas locales. Turista, clase K, estado confirmado",
          "Vuelta, 18 de mayo: vuelo XX 102, Lisboa (LIS) Terminal 1 a Madrid-Barajas (MAD) Terminal 4",
          "Sale a las 18:10 y llega a las 20:35, horas locales. Turista, clase K, estado confirmado",
          "Equipaje: un bulto de mano y una maleta facturada por pasajero",
          "Tarifa pagada, impuestos y tasas, y fecha de emisión",
        ],
      },
      {
        heading: "Ejemplo de itinerario de vuelo con escala",
        paragraphs: [
          "Un viaje con escala muestra cada vuelo en su propia línea, y el tiempo de conexión es el hueco entre ambos. Este ejemplo también es inventado. Fíjate en la llegada al día siguiente, en la otra aerolínea que opera el segundo vuelo y en la maleta facturada hasta el destino final.",
        ],
        bullets: [
          "Pasajero: VIAJERO / EJEMPLO SR",
          "Localizador: XYZ789. Número de billete: trece dígitos",
          "Vuelo 1, 3 de junio: vuelo XX 210, Madrid-Barajas (MAD) a Dubái (DXB). Sale a las 15:20 y llega a las 00:05 del 4 de junio, horas locales",
          "Escala en Dubái: 2 horas y 35 minutos, con un único billete",
          "Vuelo 2, 4 de junio: vuelo XX 5432, operado por YY Airways, Dubái (DXB) a Bangkok (BKK). Sale a las 02:40 y llega a las 12:05, horas locales",
          "Cabina y clase: turista, clase Q, estado confirmado en ambos vuelos",
          "Equipaje: una maleta facturada hasta Bangkok",
        ],
      },
      {
        heading: "Cómo leer cada línea",
        paragraphs: [
          "El localizador es un código corto, normalmente de seis letras y números, que encuentra tu reserva en el sistema de la aerolínea. También puede aparecer como código de reserva, número de confirmación o PNR. El número de billete es otro dato, más largo, normalmente de trece dígitos, y demuestra que el billete se ha emitido. Una reserva sin número de billete puede no estar pagada todavía.",
          "Los aeropuertos aparecen con códigos de tres letras. Revísalos bien, porque muchas ciudades grandes tienen más de un aeropuerto, y fíjate en la terminal si se indica. Las horas de salida y llegada son locales de cada aeropuerto, así que un vuelo que cruza husos horarios puede parecer más corto o más largo de lo que es.",
          "Busca la expresión «operado por». Si reservaste con una aerolínea y vuela el avión otra, normalmente facturas con la que opera el vuelo. La letra de la clase y el nombre de la tarifa indican las reglas de cambios, reembolsos y equipaje; nuestra guía sobre [cómo fijan las aerolíneas el precio de los vuelos](/es/blog/como-fijan-las-aerolineas-el-precio-de-los-vuelos) explica qué significan esas letras.",
        ],
        bullets: [],
      },
      {
        heading: "Dos significados: un plan y una reserva",
        paragraphs: [
          "Antes de reservar, un itinerario de vuelo es solo un plan. Enumera los vuelos que piensas tomar, quizá copiados de un buscador, y no hay nada reservado. Cualquiera puede escribirlo y no tiene localizador, porque no hay ninguna reserva detrás.",
          "Después de reservar, la aerolínea o la agencia te envía el itinerario de esa reserva, a menudo llamado recibo del billete electrónico. Este sí es el registro de algo real: plazas a tu nombre, un localizador y normalmente un número de billete. Cuando en el mostrador o un funcionario te piden el itinerario, se refieren casi siempre a este.",
        ],
        bullets: [],
      },
      {
        heading: "Itinerario, billete electrónico y tarjeta de embarque",
        paragraphs: [
          "Estos tres documentos se confunden con facilidad porque repiten buena parte de la información. Pero cumplen funciones distintas y los recibes en momentos diferentes.",
        ],
        bullets: [
          "Itinerario de vuelo: la lista de tus vuelos con fechas y horas. Como plan, puede existir antes de reservar nada.",
          "Billete electrónico o recibo del itinerario: llega después de pagar. Añade el localizador y el número de billete, y demuestra que la tarifa está pagada.",
          "Tarjeta de embarque: se emite al facturar, normalmente uno o dos días antes de la salida. Muestra tu asiento y la hora de embarque y es lo que te deja pasar por la puerta.",
        ],
      },
      {
        heading: "Cómo conseguir tu itinerario de vuelo",
        paragraphs: [
          "Si ya has reservado, el itinerario se envió al correo que diste, así que busca en la bandeja de entrada y en el correo no deseado el nombre de la aerolínea o de la agencia. También puedes entrar en la sección «gestionar reserva» de la web de la aerolínea con tu localizador y tu apellido y descargarlo o imprimirlo desde allí.",
          "Si aún no has reservado y solo quieres planificar, apunta los vuelos de un buscador o deja que lo haga una herramienta. Nuestro [planificador de viajes con IA](/es/planificar) prepara gratis un plan día a día con un vuelo sugerido y un itinerario de vuelo para planificar. Está claramente marcado como que no es un billete ni una reserva: no se guarda ningún asiento y no hay localizador.",
        ],
        bullets: [],
      },
      {
        heading: "Comprobaciones nada más recibirlo",
        paragraphs: [
          "Los errores son más fáciles y baratos de corregir justo después de reservar, así que lee el itinerario el mismo día que lo recibes y no la noche antes de volar. Si una aerolínea, un control de fronteras o un consulado te pide el itinerario, lee siempre las instrucciones oficiales de tu caso y nunca modifiques un documento para mostrar una reserva que no existe.",
        ],
        bullets: [
          "Tu nombre está escrito exactamente como en el pasaporte",
          "Las fechas son correctas, incluida la llegada al día siguiente en vuelos nocturnos",
          "Los aeropuertos y las terminales son los que esperabas",
          "Las escalas dejan tiempo suficiente; nuestro [comprobador de tiempo de escala](/es/herramientas/tiempo-de-escala) te ayuda a valorarlo",
          "La franquicia de equipaje coincide con lo que piensas llevar",
          "Aparece un número de billete, no solo un localizador",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es un itinerario de vuelo?",
        answer:
          "Es la lista de los vuelos que forman un viaje, con los aeropuertos de salida y llegada, las fechas y las horas de cada vuelo. Si ya has reservado, el itinerario que envía la aerolínea incluye además tu nombre, el localizador y normalmente el número de billete; antes de reservar, es solo el plan de los vuelos previstos.",
      },
      {
        question: "¿Para qué sirve un itinerario de vuelo?",
        answer:
          "Sirve para comprobar que los datos de tu reserva son correctos, para facturar y, en algunos casos, como prueba de tu viaje: las aerolíneas, los controles de fronteras y los consulados pueden pedirlo, sobre todo si viajas solo con billete de ida o solicitas un visado.",
      },
      {
        question: "¿Es lo mismo un itinerario de vuelo que un billete?",
        answer:
          "No siempre. Un itinerario escrito antes de reservar es solo un plan. El recibo que envía la aerolínea después de pagar incluye un localizador y un número de billete, y esa versión sí sirve como prueba de tu billete.",
      },
      {
        question:
          "¿Puedo conseguir un itinerario de vuelo gratis sin pagar un vuelo?",
        answer:
          "Sí, como plan. Puedes anotar tú mismo los vuelos previstos o usar una herramienta de planificación, siempre que lo presentes con honestidad como un plan y no como una reserva. Algunas aerolíneas y agencias también ofrecen mantener una reserva real durante un tiempo corto.",
      },
      {
        question: "¿Dónde encuentro mi localizador?",
        answer:
          "Está en el correo de confirmación y en el recibo del itinerario, normalmente en la parte de arriba, como un código de unas seis letras y números. Puede aparecer como localizador, código de reserva, número de confirmación o PNR.",
      },
      {
        question: "¿Tengo que imprimir el itinerario de vuelo?",
        answer:
          "Normalmente basta con una copia en el móvil, pero conviene guardarla sin conexión o llevarla impresa por si te quedas sin cobertura o sin batería. Algunos agentes de facturación y de fronteras piden verla, sobre todo si viajas solo con billete de ida.",
      },
    ],
    related: {
      destinations: [],
      itineraries: [],
      guides: [
        "ejemplo-de-itinerario-de-viaje",
        "como-fijan-las-aerolineas-el-precio-de-los-vuelos",
      ],
    },
    sources: [
      SOURCES.aesaPassengers,
      SOURCES.euAirRightsEs,
      SOURCES.iataTravelers,
    ],
  },
  {
    slug: "que-cabe-debajo-del-asiento-del-avion",
    locale: "es",
    translationOf: "what-fits-under-the-seat",
    photo: "flying-with-kids",
    category: "practical",
    status: "published",
    publishAt: "2026-11-08",
    lastReviewed: "2026-11-08",
    title: "¿Qué cabe debajo del asiento del avión? Guía práctica",
    description:
      "¿Cabe tu bolso o mochila debajo del asiento? Cómo funcionan los límites del artículo personal, qué bultos encajan mejor y cómo medir el tuyo.",
    headline: "¿Cabe mi bolso debajo del asiento? Guía del artículo personal",
    intro:
      "Cada vez más tarifas incluyen solo un bulto pequeño que va debajo del asiento de delante, así que saber si tu bolso o tu mochila cabe ahí importa más que antes. La respuesta depende de dos cosas: el límite de tu reserva y el propio bulto, medido como lo mide la aerolínea. Esta guía explica ambas y qué hacer cuando va justo.",
    sections: [
      {
        heading: "Empieza por el límite de tu reserva",
        paragraphs: [
          "No existe una medida única para el artículo personal que usen todas las aerolíneas. Cada una publica su propio límite, y algunas fijan límites distintos según la tarifa o la ruta. La única cifra que cuenta es la de tu reserva, que encontrarás en el apartado de equipaje de la confirmación, en la web de la aerolínea o en su aplicación.",
          "Estos límites suelen darse como tres medidas: largo, ancho y fondo. Medidas habituales son unos 40 × 30 × 20 cm o 45 × 36 × 20 cm, pero tómalas como ejemplos, no como normas: copia siempre las cifras de tu aerolínea. Algunas aerolíneas también fijan un peso máximo para el artículo personal, así que comprueba si lo hay.",
          "Con las cifras delante, nuestro [comprobador de medidas del equipaje de mano](/es/herramientas/medidas-equipaje-de-mano) responde directamente a la pregunta de si tu bolso cabe. Introduce el límite y las medidas de tu bulto, y verás si cabe, qué lado se pasa y por cuánto.",
        ],
        bullets: [],
      },
      {
        heading: "Cómo medir bien tu bolso o mochila",
        paragraphs: [
          "La mayoría de los bultos que se rechazan en la puerta de embarque se midieron vacíos o con la medida de la etiqueta. Una bolsa blanda crece bastante cuando está llena, así que prepárala tal y como vas a viajar y mídela después.",
          "Mide el punto más ancho de cada lado, incluido todo lo que sobresale: ruedas, patas, asas, cremalleras y bolsillos exteriores. Si un bolsillo exterior va lleno, cuenta.",
        ],
        bullets: [
          "Primero haz el equipaje, después mídelo",
          "Mide cada lado por su punto más ancho, no por el centro",
          "Incluye ruedas, asas, patas y bolsillos exteriores llenos",
          "Apunta las tres medidas para compararlas con el límite",
        ],
      },
      {
        heading: "Girar el bulto puede hacer que quepa",
        paragraphs: [
          "A las aerolíneas les suele importar que el bulto quepa en el hueco, no hacia qué lado va. Una mochila demasiado alta de pie puede caber tumbada. La prueba es sencilla: ordena los lados de tu bulto del más largo al más corto y haz lo mismo con el límite. Si cada lado del bulto no supera el lado correspondiente del límite, se puede girar para que quepa.",
          "El comprobador hace esa ordenación por ti y te avisa cuando un bulto solo cabe girado, para que sepas cómo meterlo en el medidor.",
        ],
        bullets: [],
      },
      {
        heading: "Qué bultos caben mejor debajo del asiento",
        paragraphs: [
          "Las bolsas blandas caben mejor porque ceden un poco al meterlas en el hueco. Una mochila, un bolso tipo shopper o una bolsa de viaje sin armazón rígido se desliza bajo el asiento con más facilidad que una maleta rígida pequeña, aunque las medidas sean las mismas.",
          "Busca un bulto pensado para la medida que necesitas en lugar de uno grande que pienses llevar medio vacío: un bulto a medio llenar sigue teniendo armazón, asas y bolsillos que ocupan sitio.",
        ],
        bullets: [
          "Mochilas blandas con correas de compresión",
          "Bolsos y bandoleras sin base rígida",
          "Bolsas de viaje pequeñas que se puedan apretar",
          "Fundas de portátil, si solo necesitas el portátil y lo básico",
        ],
      },
      {
        heading: "El hueco bajo el asiento no siempre es igual",
        paragraphs: [
          "Aunque tu bulto cumpla el límite de la aerolínea, el espacio bajo cada asiento cambia según el avión. En algunos aviones, las cajas de equipos de los asientos ocupan parte del hueco bajo ciertos asientos, así que el espacio depende de dónde te sientes.",
          "Algunas filas no tienen espacio bajo el asiento durante el despegue y el aterrizaje. Las filas de mampara no tienen asiento delante, y en las filas de salida de emergencia el suelo debe quedar despejado, así que los bultos de esas filas suelen ir en el compartimento superior. Si quieres tener tu bolso a los pies todo el vuelo, evita esas filas al elegir asiento.",
          "El bulto también debe dejarte sitio para los pies y no invadir el pasillo, así que uno que técnicamente cabe pero te obliga a sacar las piernas al pasillo puede acabar arriba por indicación de la tripulación.",
        ],
        bullets: [],
      },
      {
        heading: "Qué llevar en el bulto que va a tus pies",
        paragraphs: [
          "El artículo personal es el bulto que se queda contigo pase lo que pase. Si una maleta de cabina más grande tiene que ir a bodega en la puerta de embarque, el bolso de debajo del asiento sigue contigo, así que guarda en él lo imprescindible.",
          "Lleva en el artículo personal el pasaporte o el DNI y los documentos de viaje, el móvil, la cartera, las llaves, los medicamentos y los objetos de valor. Las baterías externas y las baterías de litio de repuesto suelen tener que viajar en cabina, así que guárdalas también en el bulto de debajo del asiento.",
        ],
        bullets: [],
      },
      {
        heading: "Si tu bulto va justo de medidas",
        paragraphs: [
          "Si el comprobador dice que tu bulto cabe muy justo o se pasa un poco, tienes varias opciones. Puedes cambiar a una bolsa más blanda o más pequeña, ponerte una prenda voluminosa, como la chaqueta, o sacar algunas cosas para que el bulto se comprima. Si aun así no cabe, añadir una maleta de cabina o facturada al reservar suele salir más barato que pagar en la puerta de embarque.",
          "Nuestra guía sobre [cómo fijan las aerolíneas el precio de los vuelos](/es/blog/como-fijan-las-aerolineas-el-precio-de-los-vuelos) explica por qué la tarifa más barata no siempre es la que menos cuesta al final, y si viajas con escala, el [comprobador de tiempo de escala](/es/herramientas/tiempo-de-escala) te ayuda a saber si el enlace es suficiente. Si prefieres partir de un plan completo, el [planificador de viajes con IA](/es/planificar) prepara gratis un itinerario día a día con lista de equipaje.",
        ],
        bullets: [],
      },
    ],
    faqs: [
      {
        question: "¿Cabe una mochila debajo del asiento del avión?",
        answer:
          "Muchas mochilas pequeñas sí, siempre que una vez llenas estén dentro del límite del artículo personal de tu reserva. Las mochilas blandas sin armazón rígido son las que mejor caben. Mídela llena y compárala con el límite en nuestro comprobador.",
      },
      {
        question: "¿Las ruedas y las asas cuentan en las medidas del bulto?",
        answer:
          "Normalmente sí. Las aerolíneas suelen medir el bulto completo, con ruedas, asas, patas y bolsillos exteriores. Mide hasta el punto más exterior de cada lado para que las cifras coincidan con lo que marcará el medidor de la puerta de embarque.",
      },
      {
        question: "¿El hueco bajo todos los asientos es igual de grande?",
        answer:
          "No. Depende del avión y del asiento. Algunos equipos ocupan parte del espacio bajo ciertos asientos, y las filas de mampara y de salida de emergencia no suelen tener espacio bajo el asiento durante el despegue y el aterrizaje.",
      },
      {
        question: "¿Qué pasa si mi artículo personal es demasiado grande?",
        answer:
          "Depende de la aerolínea, pero un artículo personal demasiado grande puede tener que pagarse como maleta de cabina o facturarse en bodega, a menudo con un recargo mayor en la puerta de embarque que al reservar. Compruébalo antes de viajar.",
      },
    ],
    related: {
      destinations: [],
      itineraries: [],
      guides: [
        "articulo-personal-o-equipaje-de-mano",
        "equipaje-de-mano-demasiado-grande",
        "como-fijan-las-aerolineas-el-precio-de-los-vuelos",
      ],
    },
    sources: [
      SOURCES.aesaPassengers,
      SOURCES.euAirRightsEs,
      SOURCES.iataTravelers,
    ],
  },
  {
    slug: "articulo-personal-o-equipaje-de-mano",
    locale: "es",
    translationOf: "personal-item-vs-carry-on",
    photo: "airline-fees",
    category: "practical",
    status: "published",
    publishAt: "2026-11-12",
    lastReviewed: "2026-11-08",
    title: "Artículo personal o equipaje de mano: diferencias",
    description:
      "¿Artículo personal o maleta de cabina? Qué es cada uno, dónde va en el avión, qué incluye tu tarifa y cómo elegir el bulto adecuado para tu viaje.",
    headline: "Artículo personal y equipaje de mano: en qué se diferencian",
    intro:
      "Las normas de equipaje de las aerolíneas suelen hablar de dos tipos de bulto en cabina: el artículo personal y el equipaje de mano, también llamado maleta de cabina. Suenan parecido, pero son franquicias distintas, con medidas distintas, y muchas tarifas solo incluyen una de ellas. Saber cuál es cuál te ayuda a elegir bien la tarifa y a evitar un recargo en la puerta de embarque.",
    sections: [
      {
        heading: "El artículo personal: el bulto de debajo del asiento",
        paragraphs: [
          "El artículo personal es un bulto pequeño que cabe debajo del asiento de delante. Ejemplos típicos son un bolso, una funda de portátil o una mochila pequeña. Como va debajo del asiento, su límite es menor que el de la maleta de cabina, y la medida exacta cambia según la aerolínea y a veces según la tarifa.",
          "La mayoría de las tarifas incluyen un artículo personal, también muchas tarifas básicas de las aerolíneas de bajo coste. Es el bulto que se queda contigo todo el vuelo, así que es el sitio para los documentos, los medicamentos, los objetos de valor y los aparatos electrónicos. Nuestra guía sobre [qué cabe debajo del asiento del avión](/es/blog/que-cabe-debajo-del-asiento-del-avion) explica cómo comprobar si tu bolso cumple.",
        ],
        bullets: [],
      },
      {
        heading: "El equipaje de mano: la maleta del compartimento superior",
        paragraphs: [
          "El equipaje de mano, o maleta de cabina, es el bulto más grande que va en el compartimento superior. Suele ser una maleta pequeña con ruedas o una mochila grande. Una medida habitual ronda los 55 × 40 × 20 cm, pero los límites cambian, así que toma las cifras de tu propia reserva.",
          "Que la maleta de cabina esté incluida depende de la aerolínea y de la tarifa. Algunas tarifas incluyen el artículo personal y la maleta de cabina, mientras que otras solo incluyen el artículo personal y cobran la maleta de cabina como extra. Algunas aerolíneas también fijan un peso máximo para la maleta de cabina.",
          "El espacio de los compartimentos superiores es limitado y compartido. En los vuelos llenos, los últimos pasajeros en embarcar pueden encontrarlos ocupados, y sus maletas de cabina pueden acabar en bodega en la puerta de embarque. Es un motivo más para llevar lo imprescindible en el artículo personal.",
        ],
        bullets: [],
      },
      {
        heading: "Las diferencias clave de un vistazo",
        paragraphs: [
          "Las dos franquicias se diferencian en tamaño, en dónde va el bulto y en la frecuencia con que se incluyen. Estos son los patrones generales; los detalles están en tu reserva.",
        ],
        bullets: [
          "Tamaño: el límite del artículo personal es menor que el de la maleta de cabina",
          "Ubicación: el artículo personal va bajo el asiento y la maleta de cabina en el compartimento superior",
          "Inclusión: la mayoría de las tarifas incluyen artículo personal; la maleta de cabina no siempre",
          "En vuelos llenos, la maleta de cabina puede ir a bodega en la puerta; el artículo personal se queda contigo",
          "Peso: algunas aerolíneas fijan un peso máximo para cualquiera de los dos, así que compruébalo",
        ],
      },
      {
        heading: "Cómo saber qué incluye tu tarifa",
        paragraphs: [
          "Mira el apartado de equipaje de la confirmación de tu reserva, o los detalles de la tarifa en la web de la aerolínea antes de pagar. Las tarifas suelen presentarse por niveles, y la diferencia entre la más barata y la siguiente muchas veces es precisamente la maleta de cabina.",
          "La terminología cambia, así que lee con atención: «equipaje de mano», «equipaje de cabina», «bulto de mano» y «artículo personal» pueden significar cosas distintas en cada aerolínea. Si la tarifa dice «un bulto pequeño», comprueba sus medidas; a menudo es solo el artículo personal. Nuestra guía sobre [cómo fijan las aerolíneas el precio de los vuelos](/es/blog/como-fijan-las-aerolineas-el-precio-de-los-vuelos) explica cómo se estructuran estas tarifas.",
        ],
        bullets: [],
      },
      {
        heading: "Cómo elegir entre uno y otro",
        paragraphs: [
          "Viajar solo con artículo personal funciona bien en viajes cortos, destinos cálidos y para quien viaja ligero. Con un armario pequeño de prendas combinables y productos de aseo sólidos, un fin de semana o incluso unos días caben en un bolso de debajo del asiento.",
          "La maleta de cabina tiene sentido en viajes largos, con frío, en viajes de trabajo con cambio de ropa o si quieres sitio para lo que compres por el camino. Las familias con niños suelen necesitarla.",
          "Antes de decidir, haz cuentas. Una tarifa que incluye maleta de cabina puede salir mejor que una más barata a la que añades la maleta después. Nuestra [calculadora de presupuesto de viaje](/es/herramientas/calculadora-presupuesto-viaje) suma el coste total del viaje para que compares con datos.",
        ],
        bullets: [],
      },
      {
        heading: "Cómo apañarte con un solo bulto",
        paragraphs: [
          "Si quieres viajar solo con artículo personal, elige una bolsa blanda que aproveche toda la medida permitida, prepárala tal y como vas a viajar y mídela. Nuestro [comprobador de medidas del equipaje de mano](/es/herramientas/medidas-equipaje-de-mano) te dice si cabe y si girarla ayudaría.",
          "Ponte la ropa y el calzado más voluminosos para volar, limita los líquidos a lo que permitan las normas de seguridad de tu aeropuerto y deja espacio para lo que tengas que sacar en el control. Si prefieres partir de un plan, el [planificador de viajes con IA](/es/planificar) prepara gratis un itinerario con lista de equipaje.",
        ],
        bullets: [],
      },
    ],
    faqs: [
      {
        question: "¿Una mochila es artículo personal o equipaje de mano?",
        answer:
          "Puede ser cualquiera de los dos. Una mochila pequeña que cumple el límite del artículo personal cuenta como tal y va debajo del asiento. Una mochila más grande que solo cumple el límite de la maleta de cabina cuenta como equipaje de mano y va arriba.",
      },
      {
        question:
          "¿Puedo llevar artículo personal y maleta de cabina a la vez?",
        answer:
          "Solo si tu tarifa incluye ambos. Algunas tarifas incluyen artículo personal y maleta de cabina, mientras que las tarifas básicas de muchas aerolíneas solo incluyen el artículo personal. Revisa el apartado de equipaje de tu reserva antes de viajar.",
      },
      {
        question:
          "¿El abrigo o una bolsa del duty free cuentan como artículo personal?",
        answer:
          "Depende de la aerolínea. Algunas permiten un abrigo, una bolsa pequeña del duty free o ciertas ayudas técnicas además de tu franquicia, mientras que otras cuentan todos los bultos. Revisa las normas de tu aerolínea antes de dar por hecho que un bulto extra está permitido.",
      },
    ],
    related: {
      destinations: [],
      itineraries: [],
      guides: [
        "que-cabe-debajo-del-asiento-del-avion",
        "equipaje-de-mano-demasiado-grande",
        "como-fijan-las-aerolineas-el-precio-de-los-vuelos",
      ],
    },
    sources: [
      SOURCES.aesaPassengers,
      SOURCES.euAirRightsEs,
      SOURCES.iataTravelers,
    ],
  },
  {
    slug: "equipaje-de-mano-demasiado-grande",
    locale: "es",
    translationOf: "carry-on-too-big-at-the-gate",
    photo: "carry-on",
    category: "practical",
    status: "published",
    publishAt: "2026-11-19",
    lastReviewed: "2026-11-08",
    title: "Equipaje de mano demasiado grande: qué pasa en la puerta",
    description:
      "Qué pasa si tu maleta de cabina o tu bolso no cabe en el medidor, qué sacar si va a bodega y cómo evitar el recargo en la puerta de embarque.",
    headline: "¿Tu equipaje de mano es demasiado grande? Qué pasa y qué hacer",
    intro:
      "Los controles de equipaje en la puerta de embarque pillan a muchos viajeros, sobre todo con las aerolíneas de bajo coste. Si tu bulto no entra en el medidor, normalmente tendrás que pagarlo o mandarlo a bodega, y los recargos en la puerta suelen ser más altos que si añades la maleta al reservar. Aquí tienes lo que suele pasar, qué hacer en ese momento y cómo evitar que se repita.",
    sections: [
      {
        heading: "Cómo funcionan los controles en la puerta de embarque",
        paragraphs: [
          "Muchas aerolíneas comprueban el equipaje de mano en la facturación, en la puerta o durante el embarque, con un cajón metálico llamado medidor que reproduce su límite. Si el bulto entra sin forzarlo, se acepta. Si no, el personal decide qué hacer según las normas de la aerolínea.",
          "Los controles suelen ser más estrictos con el artículo personal en tarifas que solo incluyen un bulto pequeño bajo el asiento, y en vuelos llenos con poco espacio en los compartimentos superiores. Que te dejaran pasar en un viaje no significa que el mismo bulto pase la próxima vez.",
          "Algunas aerolíneas también pesan el equipaje de mano, en la facturación o en la puerta. Un bulto que cumple las medidas puede rechazarse si supera el peso máximo, así que si tu aerolínea lo fija, pesa la maleta ya hecha antes de salir de casa.",
        ],
        bullets: [],
      },
      {
        heading: "Qué suele pasar si tu bulto es demasiado grande",
        paragraphs: [
          "Cada aerolínea tiene su política, pero lo habitual es que pagues para subir el bulto como maleta de cabina o que pagues para mandarlo a bodega. Un artículo personal demasiado grande puede cobrarse como maleta de cabina; una maleta de cabina demasiado grande o pesada puede tener que facturarse.",
          "Los recargos en la puerta suelen ser más altos que añadir la misma maleta al reservar o por internet antes del vuelo, porque buscan desincentivar los bultos grandes de última hora. Nuestra guía sobre [cómo fijan las aerolíneas el precio de los vuelos](/es/blog/como-fijan-las-aerolineas-el-precio-de-los-vuelos) explica cómo se reparten esos extras en las tarifas.",
          "Aparte, en vuelos llenos, las aerolíneas a veces piden llevar maletas de cabina a bodega aunque cumplan el límite. Es una cuestión de espacio, no de tamaño, y suele ser gratis, pero igualmente tienes que sacar lo que deba ir en cabina.",
        ],
        bullets: [],
      },
      {
        heading: "Qué hacer en ese momento",
        paragraphs: [
          "Primero, prueba a meter el bulto en el medidor en otra posición: uno que es demasiado alto de pie puede caber de lado. Si un bolsillo va demasiado lleno, pasa cosas a los bolsillos del abrigo o ponte una prenda, y comprime las bolsas blandas con sus correas. Sé rápido y amable: el personal está embarcando un vuelo entero.",
          "Si aun así no cabe, pregunta exactamente qué opciones hay y cuánto cuestan antes de pagar. En algunos casos se permite pasar algo voluminoso a la bolsa de un acompañante que tenga sitio; en otros, cada bulto se revisa por separado.",
        ],
        bullets: [],
      },
      {
        heading: "Qué sacar antes de que tu maleta vaya a bodega",
        paragraphs: [
          "Si tu bulto va a bodega, saca todo lo que necesites durante el vuelo o no puedas arriesgarte a perder. Las baterías externas y las baterías de litio de repuesto suelen tener que viajar en cabina y no en bodega, así que sácalas antes de entregar la maleta. Llevar una bolsa plegable dentro del equipaje viene muy bien en esta situación.",
        ],
        bullets: [
          "Pasaporte o DNI, visados y documentos de viaje",
          "Medicamentos y lo que necesites durante el vuelo",
          "Baterías externas, baterías de repuesto y cigarrillos electrónicos",
          "Portátil, tableta, cámaras y otros objetos de valor",
          "Llaves, tarjetas y dinero",
        ],
      },
      {
        heading: "Si tu escala va justa",
        paragraphs: [
          "Una maleta enviada a bodega en la puerta de embarque se devuelve normalmente en la puerta del avión o en la cinta de recogida, según la aerolínea y el aeropuerto. Pregunta cuál de las dos será. Si va a la cinta en una conexión con billetes separados, necesitarás tiempo para recogerla y volver a facturarla, lo que puede dejar el enlace muy justo. Nuestro [comprobador de tiempo de escala](/es/herramientas/tiempo-de-escala) te ayuda a valorar si la conexión sigue siendo viable.",
        ],
        bullets: [],
      },
      {
        heading: "Cómo evitarlo la próxima vez",
        paragraphs: [
          "La solución es sencilla: mide tu bulto ya hecho, con el límite de tu reserva, antes de salir de casa. Nuestro [comprobador de medidas del equipaje de mano](/es/herramientas/medidas-equipaje-de-mano) te dice si cabe, por cuánto y si girarlo ayuda. Nuestra guía sobre [qué cabe debajo del asiento del avión](/es/blog/que-cabe-debajo-del-asiento-del-avion) explica cómo medir bien, con ruedas y bolsillos incluidos.",
          "Asegúrate de saber qué franquicia tienes. Si tu tarifa solo incluye un bulto bajo el asiento, una maleta pequeña con ruedas no cumplirá por muy poco que lleves. Nuestra guía sobre [artículo personal y equipaje de mano](/es/blog/articulo-personal-o-equipaje-de-mano) explica la diferencia.",
          "Si necesitas más espacio, añade una maleta al reservar. Nuestra [calculadora de presupuesto de viaje](/es/herramientas/calculadora-presupuesto-viaje) te ayuda a ver el coste total del viaje con el equipaje incluido.",
        ],
        bullets: [],
      },
    ],
    faqs: [
      {
        question: "¿Las aerolíneas miden de verdad el equipaje de mano?",
        answer:
          "Muchas sí, sobre todo las de bajo coste y en tarifas que solo incluyen un artículo personal. Los controles pueden hacerse en la facturación, en la puerta o durante el embarque, así que lo más seguro es suponer que lo medirán y comprobarlo en casa.",
      },
      {
        question: "¿Es más barato pagar la maleta al reservar o en la puerta?",
        answer:
          "Añadir la maleta al reservar o por internet antes del vuelo suele ser más barato que pagarla en la puerta de embarque. Las políticas y los precios cambian entre aerolíneas, así que compara en la web de la tuya al reservar en lugar de esperar.",
      },
      {
        question:
          "¿Puedo sacar la batería externa si mi maleta va a bodega en la puerta?",
        answer:
          "Sí, y normalmente debes hacerlo. Las baterías externas y las baterías de litio de repuesto suelen tener que viajar en cabina y no en bodega, así que sácalas de cualquier bulto que vaya a facturarse y llévalas contigo.",
      },
    ],
    related: {
      destinations: [],
      itineraries: [],
      guides: [
        "que-cabe-debajo-del-asiento-del-avion",
        "articulo-personal-o-equipaje-de-mano",
        "como-fijan-las-aerolineas-el-precio-de-los-vuelos",
      ],
    },
    sources: [
      SOURCES.aesaPassengers,
      SOURCES.euAirRightsEs,
      SOURCES.iataTravelers,
    ],
  },
];
