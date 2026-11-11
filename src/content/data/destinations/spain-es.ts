import { type DestinationSchema } from "@/content/schema";
import { SOURCES } from "@/content/data/sources";
import { type z } from "zod";

type DestinationInput = z.input<typeof DestinationSchema>;

/**
 * Spanish editions of the Spain destination guides, served under /es/destinos.
 * Each one translates the English page named in translationOf, with the
 * same structure, and links only to Spanish pages.
 */
export const espana: DestinationInput = {
  kind: "country",
  locale: "es",
  translationOf: "spain",
  slug: "espana",
  name: "España",
  status: "published",
  lastReviewed: "2026-11-11",
  title: "Guía para viajar a España: regiones, cuándo ir y rutas",
  description:
    "Planifica tu viaje a España: cuándo ir, cuántos días necesitas, una ruta Madrid–Barcelona, Andalucía y el norte, trenes de alta velocidad y consejos.",
  headline: "Planificar un viaje a España",
  intro:
    "España es un país grande y variado, donde las regiones se diferencian tanto como las lenguas que se hablan en ellas. La mayoría de los primeros viajes unen Madrid y Barcelona o se dirigen al sur, a Andalucía, y la red ferroviaria de alta velocidad facilita ambos planes. Esta guía explica cuándo ir, cuánto tiempo quedarse y cómo combinar las principales regiones sin ir con prisas.",
  overview: [
    "Madrid, la capital, está en el centro del país y funciona tanto como destino en sí mismo como centro ferroviario para el resto de España. Sus museos de arte, sus barrios y su cultura gastronómica nocturna merecen al menos dos o tres días, y las históricas Toledo y Segovia están lo bastante cerca para visitarlas en un día. Barcelona, en la costa mediterránea de Cataluña, es famosa por la arquitectura modernista de Gaudí, el Barrio Gótico y sus playas, y combina de forma natural con Madrid en un primer viaje.",
    "Andalucía, en el sur, es la otra región clásica de un primer viaje: la catedral y el casco antiguo de Sevilla, la Mezquita de Córdoba y la Alhambra de Granada reflejan siglos de historia entrelazada, y las ciudades se unen cómodamente en tren. La costa mediterránea continúa hacia el sur y el este por Málaga y Valencia, mientras que las islas Baleares y Canarias son viajes aparte para la mayoría de los visitantes.",
    "El norte de España es más verde y fresco: el País Vasco, centrado en Bilbao y San Sebastián, es conocido por su gastronomía, y Galicia, Asturias y Cantabria ofrecen paisajes costeros, rutas de peregrinación a Santiago de Compostela y menos aglomeraciones que el sur. Como el país es grande, un buen primer viaje elige una o dos regiones en lugar de intentar verlo todo.",
  ],
  bestTime: {
    summary:
      "La primavera y el otoño suelen ser las estaciones más cómodas para visitar las ciudades de España. El verano es caluroso en el interior y en Andalucía y es la época de mayor afluencia en la costa y las islas, mientras que el invierno es suave en el sur y en Canarias, pero frío en la meseta central y en el norte.",
    seasons: [
      {
        name: "Primavera",
        months: "De marzo a mayo",
        notes:
          "Temperaturas agradables en la mayoría de las regiones y grandes fiestas, como las procesiones de Semana Santa y la Feria de Abril de Sevilla. Una buena época para combinar ciudades y campo.",
      },
      {
        name: "Verano",
        months: "De junio a agosto",
        notes:
          "Mucho calor en Madrid y Andalucía, donde es mejor visitar los monumentos a primera y última hora del día. Las zonas costeras y las islas están en su momento de mayor afluencia, y muchos negocios de las ciudades cierran o acortan su horario en agosto.",
      },
      {
        name: "Otoño",
        months: "De septiembre a octubre",
        notes:
          "Mar cálido, ciudades más frescas y la vendimia en regiones vinícolas como La Rioja. A menudo, la estación más fácil para una ruta Madrid–Barcelona o por Andalucía.",
      },
      {
        name: "Invierno",
        months: "De noviembre a febrero",
        notes:
          "Suave en Andalucía y las Islas Canarias, frío en Madrid y en el norte. Esquí en los Pirineos y Sierra Nevada, y museos y ciudades más tranquilos fuera del periodo navideño.",
      },
    ],
  },
  tripLength: {
    summary:
      "Una semana cubre Madrid y Barcelona o un circuito compacto por Andalucía. De diez días a dos semanas permiten combinar dos regiones a un ritmo cómodo.",
    options: [
      {
        days: "4–5 días",
        description:
          "Una ciudad en profundidad: Madrid con una excursión de un día a Toledo, o Barcelona con Montserrat, en lugar de dividir un viaje corto entre dos bases.",
      },
      {
        days: "7 días",
        description:
          "Madrid y Barcelona con un tren de alta velocidad entre ambas, o Madrid más Sevilla, Córdoba y Granada en Andalucía.",
      },
      {
        days: "10–14 días",
        description:
          "Madrid, Andalucía y Barcelona en un solo viaje, o añadir la costa norte, Valencia o varios días en una de las islas.",
      },
    ],
  },
  highlights: [
    {
      name: "Madrid",
      description:
        "Los grandes museos de arte de la capital, el Retiro, el centro histórico y los bares de tapas, con Toledo y Segovia como excursiones fáciles de un día.",
    },
    {
      name: "Barcelona",
      description:
        "La Sagrada Família de Gaudí, el Park Güell y la Casa Batlló, el Barrio Gótico y una playa urbana, todo en una ciudad compacta.",
    },
    {
      name: "Sevilla",
      description:
        "La ciudad más grande de Andalucía: una enorme catedral gótica, el palacio del Alcázar, la Plaza de España y una fuerte tradición flamenca.",
    },
    {
      name: "Granada y la Alhambra",
      description:
        "Los palacios nazaríes de la Alhambra sobre el Albaicín. Las entradas con hora se agotan con mucha antelación, así que reserva pronto.",
    },
    {
      name: "Córdoba",
      description:
        "La Mezquita, una mezquita-catedral única en Europa, además de restos romanos y patios llenos de flores, fácil en tren entre Madrid y Sevilla.",
    },
    {
      name: "San Sebastián y el norte",
      description:
        "Una ciudad costera centrada en la gastronomía, en el País Vasco, puerta de entrada al verde norte de España y al Guggenheim de Bilbao.",
    },
  ],
  gettingAround: [
    "Los trenes AVE de alta velocidad unen Madrid con Barcelona, Sevilla, Córdoba, Málaga, Valencia y Granada, entre otras ciudades. Varias compañías operan ya algunas rutas; consulta los horarios y reserva con Renfe o con la compañía de tu ruta, ya que las mejores tarifas se agotan pronto.",
    "Los trenes regionales y locales sirven a los suburbios y a localidades de excursión, como la conexión de Toledo vía Madrid, Montserrat desde Barcelona y salidas costeras similares. Los autobuses de larga distancia llegan a localidades a las que no llega el tren.",
    "El coche es más útil en zonas rurales, la costa norte, las regiones vinícolas y los pueblos blancos de Andalucía. No lo necesitas en Madrid, Barcelona ni en las ciudades andaluzas, donde las calles del casco antiguo son estrechas y el aparcamiento es limitado.",
    "Los vuelos nacionales son prácticos para las islas Baleares y Canarias y para saltos largos de norte a sur, pero para Madrid–Barcelona y la mayoría de las rutas andaluzas el tren suele ser más sencillo, de centro a centro.",
  ],
  planning: [
    {
      topic: "Requisitos de entrada",
      detail:
        "España forma parte del espacio Schengen. Los requisitos de visado y los sistemas fronterizos más recientes de la UE dependen de tu nacionalidad, así que consulta las fuentes oficiales de la UE y de tu gobierno que se enumeran más abajo antes de reservar.",
    },
    {
      topic: "Dinero e idioma",
      detail:
        "España usa el euro. El español se habla en todas partes; el catalán, el euskera y el gallego son cooficiales en sus regiones y aparecen en los carteles, aunque el español se entiende en todas ellas.",
    },
    {
      topic: "Horarios de comida y siesta",
      detail:
        "La comida suele ser alrededor de las 2 de la tarde y la cena a partir de las 9 de la noche, más tarde de lo que esperan muchos visitantes. Las tiendas y negocios más pequeños pueden cerrar unas horas por la tarde, sobre todo en localidades pequeñas y en verano.",
    },
    {
      topic: "Calor y temporada alta",
      detail:
        "Las ciudades del interior y del sur pueden ser extremadamente calurosas en julio y agosto, así que planifica las visitas a primera hora, descansa a mediodía y reserva alojamiento con aire acondicionado. El alojamiento costero y en las islas se llena en verano, así que reserva pronto.",
    },
  ],
  tips: [
    "Reserva la Alhambra y la Sagrada Família en cuanto tengas las fechas fijadas; las entradas con hora de ambas se agotan días o semanas antes en temporada alta.",
    "Usa el tren de alta velocidad entre bases en lugar de volar cuando exista la ruta; las estaciones son céntricas y no hay traslados al aeropuerto en ninguno de los dos extremos.",
    "Organiza tus días en torno a los horarios de comida españoles en lugar de luchar contra ellos: una comida larga y tardía y una noche ligera de tapas encajan con el clima y con la cultura.",
    "Mantén una misma base varias noches siempre que puedas. Las regiones de España se diferencian lo suficiente como para que profundizar en dos lugares valga más que una noche en cada uno de cinco.",
  ],
  faqs: [
    {
      question: "¿Cuántos días se necesitan en España?",
      answer:
        "Una semana basta para una combinación: Madrid y Barcelona, o Madrid más dos o tres paradas en Andalucía, como Sevilla, Córdoba y Granada. Con diez días o dos semanas puedes combinar dos regiones, o añadir la costa norte, Valencia o las islas, sin pasar cada dos días en tránsito.",
    },
    {
      question: "¿Cuál es la mejor época para visitar España?",
      answer:
        "La primavera (de marzo a mayo) y el otoño (de septiembre a octubre) suelen ser lo mejor para viajes urbanos, con temperaturas cómodas en Madrid, Barcelona y Andalucía. El verano va bien para la costa y las islas, pero es muy caluroso en el interior, mientras que el invierno es suave en el sur y las Islas Canarias y más tranquilo en todas partes fuera de Navidad y Año Nuevo.",
    },
    {
      question: "¿Visitar Madrid o Barcelona primero?",
      answer:
        "Cualquiera de los dos órdenes funciona, ya que ambas ciudades están unidas por trenes frecuentes de alta velocidad. Muchos viajeros empiezan donde sus vuelos son más sencillos o baratos y terminan en la otra ciudad, volando a casa desde allí para evitar retroceder. Si tu viaje incluye Andalucía, empezar en Madrid suele hacer más sencillos los trenes siguientes.",
    },
    {
      question: "¿Necesito visado para visitar España?",
      answer:
        "Depende de tu nacionalidad y de la duración y el motivo de tu estancia. España sigue las normas del espacio Schengen y la UE está introduciendo nuevos sistemas fronterizos, así que consulta la web oficial de entrada de la UE y las recomendaciones de viaje de tu gobierno antes de reservar.",
    },
  ],
  airports: ["MAD", "BCN"],
  related: {
    destinations: [
      "/es/destinos/espana/madrid",
      "/es/destinos/espana/barcelona",
      "/es/destinos/portugal",
    ],
    itineraries: ["espana-en-7-dias"],
    guides: [
      "como-planificar-un-viaje",
      "cuantos-dias-de-viaje",
      "documentos-para-viajar",
      "como-encontrar-vuelos-baratos",
      "trucos-para-encontrar-vuelos-baratos",
    ],
  },
  sources: [
    SOURCES.spain,
    SOURCES.renfe,
    SOURCES.euEntry,
    SOURCES.esTravelAdvice,
  ],
};

export const madridEs: DestinationInput = {
  kind: "city",
  locale: "es",
  translationOf: "madrid",
  slug: "madrid",
  country: "espana",
  name: "Madrid",
  status: "published",
  lastReviewed: "2026-11-11",
  title: "Guía para viajar a Madrid: barrios, museos y excursiones",
  description:
    "Planifica tu viaje a Madrid: qué barrios recorrer, cuántos días dedicarle, cuándo ir, el Prado y el metro, y excursiones a Toledo y Segovia.",
  headline: "Planificar un viaje a Madrid",
  intro:
    "Madrid es una capital que recompensa el paseo: tres de los grandes museos de arte de Europa a poca distancia a pie entre sí, grandes avenidas y pequeñas calles del casco antiguo, y barrios que conservan cada uno sus propios horarios y costumbres. También es el mejor centro ferroviario de España, lo que la convierte en el inicio o el final natural de un viaje más amplio.",
  overview: [
    "El centro histórico se articula en torno a la Plaza Mayor y la Puerta del Sol, con el Palacio Real y la Catedral de la Almudena en su extremo occidental. Al este del centro, el Paseo del Prado pasa junto a los museos del Prado, Thyssen-Bornemisza y Reina Sofía —el llamado Paseo del Arte— hasta el Retiro, el salón verde de la ciudad, con sus avenidas, un estanque para barcas y el Palacio de Cristal.",
    "Alrededor del centro, cada barrio tiene un carácter propio: Malasaña y Chueca para las tiendas pequeñas, los cafés y la vida nocturna, Salamanca para las calles elegantes y las compras, Lavapiés y La Latina para las calles de tapas y el mercadillo dominical del Rastro, y Chamberí como base más tranquila y residencial. La Gran Vía cruza por el medio, bordeada de teatros y edificios de principios del siglo XX.",
    "Madrid también es una base excelente para excursiones de un día. Toledo, la antigua capital, con su catedral y su patrimonio judío, musulmán y cristiano entrelazado, y Segovia, con su acueducto romano y su castillo, son fáciles en tren o autobús, y el palacio y monasterio de El Escorial se encuentra en las estribaciones del noroeste.",
  ],
  bestTime: {
    summary:
      "La primavera y el otoño son las estaciones más cómodas, con días cálidos y noches frescas. El verano es caluroso y más tranquilo, porque muchos residentes se van de la ciudad, y el invierno es frío pero a menudo soleado, con luces y mercados navideños en diciembre.",
    seasons: [
      {
        name: "Primavera",
        months: "De marzo a mayo",
        notes:
          "Clima suave para caminar y para las terrazas, con las fiestas de San Isidro a mediados de mayo. Un buen momento para las excursiones antes de que llegue el calor.",
      },
      {
        name: "Verano",
        months: "De junio a agosto",
        notes:
          "Tardes calurosas y secas, mejor pasadas en los museos o descansando, con la vida trasladada a las noches. Algunos restaurantes y tiendas pequeños cierran en agosto.",
      },
      {
        name: "Otoño",
        months: "De septiembre a octubre",
        notes:
          "Días cálidos, luz dorada en el Retiro y la agenda cultural completa de vuelta tras el verano.",
      },
      {
        name: "Invierno",
        months: "De noviembre a febrero",
        notes:
          "Días fríos y luminosos y menos visitantes en los grandes museos. Abrígate para las noches; la altitud hace que refresque mucho.",
      },
    ],
  },
  tripLength: {
    summary:
      "Dos días cubren el centro y un gran museo; tres o cuatro días permiten añadir un segundo museo, barrios a un ritmo más pausado y una excursión de un día.",
    options: [
      {
        days: "2 días",
        description:
          "El centro histórico, la zona del Palacio Real y el Prado, con una noche de tapas en La Latina.",
      },
      {
        days: "3 días",
        description:
          "Añade el Reina Sofía o el Thyssen, el Retiro y Malasaña o Chueca, a un ritmo cómodo.",
      },
      {
        days: "4–5 días",
        description:
          "Añade una excursión de un día a Toledo o Segovia y tiempo más pausado en mercados y cafés de barrio.",
      },
    ],
  },
  highlights: [
    {
      name: "El Prado y el Paseo del Arte",
      description:
        "Uno de los grandes museos de arte del mundo, a poca distancia a pie del Thyssen-Bornemisza y del Reina Sofía, sede del Guernica. Elige uno o dos en lugar de correr por los tres.",
    },
    {
      name: "El Retiro",
      description:
        "El parque principal de Madrid: avenidas arboladas, un estanque para barcas, jardines de rosas y el Palacio de Cristal, mejor por la mañana o a primera hora de la noche.",
    },
    {
      name: "La Plaza Mayor y el centro antiguo",
      description:
        "La plaza mayor porticada y las calles del centro de los Austrias que la rodean, incluido el Mercado de San Miguel.",
    },
    {
      name: "El Palacio Real y la Catedral de la Almudena",
      description:
        "El gran palacio y la catedral en el extremo occidental de la ciudad, con jardines y vistas hacia la Casa de Campo.",
    },
    {
      name: "La Gran Vía y los barrios",
      description:
        "La Gran Vía, bordeada de teatros, y luego Malasaña, Chueca y La Latina, con sus calles pequeñas, bares y vida local más allá de los monumentos.",
    },
    {
      name: "Excursiones a Toledo y Segovia",
      description:
        "Dos de las grandes ciudades históricas de España al alcance de la mano: la catedral y el casco antiguo de Toledo, el acueducto romano y el castillo de Segovia.",
    },
  ],
  gettingAround: [
    "El centro de Madrid se recorre a pie, y la mayoría de los lugares de una primera visita se encuentran en una zona compacta entre el Palacio Real, el Retiro y la Gran Vía.",
    "El metro es amplio, rápido y suele ser la forma más rápida de cruzar la ciudad; los autobuses cubren el resto. Una tarjeta de transporte recargable cubre ambos; consulta las tarifas y abonos vigentes con la autoridad de transporte antes de contar con un producto concreto.",
    "Los trenes de alta velocidad desde Atocha y Chamartín llegan a Barcelona, Andalucía y el norte, y los trenes regionales y autobuses sirven Toledo, Segovia y El Escorial para las excursiones de un día.",
  ],
  planning: [
    {
      topic: "Dónde alojarse",
      detail:
        "El centro, en torno a Sol, la Gran Vía y el Paseo del Arte, es lo más cómodo para una primera visita. Malasaña y Chueca van bien para quien busca noches animadas, y Salamanca y Chamberí son más tranquilos y residenciales.",
    },
    {
      topic: "Estrategia para los museos",
      detail:
        "El Prado, el Thyssen y el Reina Sofía están juntos, pero cada uno merece horas, no minutos. Elige el que encaje con tus intereses, reserva entrada con hora donde se ofrezca y deja los demás como motivo para volver.",
    },
    {
      topic: "Altitud y calor",
      detail:
        "Madrid está a unos 650 metros sobre el nivel del mar, así que los días de verano son calurosos pero las noches refrescan, y las noches de invierno pueden acercarse a los cero grados. Descansa a mediodía en los días de calor, como hacen los madrileños.",
    },
    {
      topic: "Seguridad",
      detail:
        "Madrid es en general segura, pero hay carteristas en el metro y en las zonas céntricas concurridas. Consulta las recomendaciones de viaje de tu gobierno para información actualizada.",
    },
  ],
  tips: [
    "Haz el gran museo del día a primera hora y deja la tarde para los barrios y el parque, cuando la luz y la temperatura son más amables.",
    "Come en horario local al menos una vez: una comida larga alrededor de las 2 de la tarde y tapas desde las 9 de la noche es como funciona realmente la ciudad.",
    "Usa Toledo o Segovia como cambio de ritmo el tercer día, en lugar de añadir un tercer gran museo seguido.",
    "Reserva el Retiro para una mañana o para primera hora de la noche, y combínalo con los museos del Paseo del Arte, en el mismo lado de la ciudad.",
  ],
  faqs: [
    {
      question: "¿Cuántos días se necesitan en Madrid?",
      answer:
        "Tres días es una buena cantidad para una primera visita: un día para el centro histórico y la zona del Palacio Real, uno para los museos del Paseo del Arte y el Retiro, y uno para los barrios o una excursión de un día a Toledo o Segovia. Con solo dos días, elige un único gran museo y céntrate en el centro.",
    },
    {
      question: "¿Qué museo de Madrid elegir si solo tengo tiempo para uno?",
      answer:
        "Para pintura clásica europea, elige el Prado. Para arte moderno, incluido el Guernica de Picasso, elige el Reina Sofía. El Thyssen-Bornemisza se sitúa entre ambos y ofrece el recorrido más amplio de arte occidental en una sola visita, lo que lo convierte en un buen compromiso para una primera visita.",
    },
    {
      question:
        "¿Merece la pena una excursión de un día a Toledo desde Madrid?",
      answer:
        "Para la mayoría de los visitantes, sí. La catedral de Toledo, su casco antiguo y su mezcla de patrimonio cristiano, musulmán y judío la convierten en una de las ciudades pequeñas más gratificantes de España, y es fácil llegar en tren o autobús. Ve pronto para disfrutar de las calles antes de la parte más concurrida del día, y considera Segovia si te atraen más la ingeniería romana y un castillo de cuento.",
    },
    {
      question: "¿Cuál es la mejor zona para alojarse en Madrid?",
      answer:
        "Para una primera visita, el centro en torno a Sol, la Gran Vía y las calles cercanas al Paseo del Arte mantiene todo a distancia a pie. Malasaña y Chueca son más animados y buenos para salir por la noche, mientras que Salamanca y Chamberí son más tranquilos y residenciales, y aun así están a un corto trayecto en metro de los monumentos.",
    },
  ],
  airports: ["MAD"],
  related: {
    destinations: [
      "/es/destinos/espana",
      "/es/destinos/espana/barcelona",
      "/es/destinos/portugal/lisboa",
    ],
    itineraries: ["espana-en-7-dias"],
    guides: [
      "como-planificar-un-viaje",
      "cuantos-dias-de-viaje",
      "como-encontrar-vuelos-baratos",
      "ejemplo-de-itinerario-de-viaje",
    ],
  },
  sources: [
    SOURCES.madrid,
    SOURCES.spain,
    SOURCES.renfe,
    SOURCES.esTravelAdvice,
  ],
};

export const barcelonaEs: DestinationInput = {
  kind: "city",
  locale: "es",
  translationOf: "barcelona",
  slug: "barcelona",
  country: "espana",
  name: "Barcelona",
  status: "published",
  lastReviewed: "2026-11-11",
  title: "Guía para viajar a Barcelona: barrios y obras de Gaudí",
  description:
    "Planifica tu viaje a Barcelona: los monumentos de Gaudí, el Barrio Gótico y la playa, cuántos días dedicarle, cuándo ir, transporte y excursiones a Montserrat.",
  headline: "Planificar un viaje a Barcelona",
  intro:
    "Barcelona combina un casco antiguo medieval, la atrevida arquitectura modernista de Antoni Gaudí y una playa urbana en una ciudad compacta y fácil de recorrer a pie. El riesgo principal es intentar hacer demasiado: reserva con antelación los grandes monumentos de Gaudí, agrupa cada día por zonas y deja tiempo para los barrios intermedios.",
  overview: [
    "El casco antiguo se divide en el Barrio Gótico, con la catedral y las calles estrechas en torno a la Plaça de Sant Jaume, y El Born, con el Museo Picasso y Santa Maria del Mar. La Rambla va desde la Plaça de Catalunya hasta el puerto, concurrida a todas horas y mejor como paseo que como destino en sí misma. El frente marítimo continúa hasta las playas de la Barceloneta y el Puerto Olímpico.",
    "Por encima del casco antiguo, la retícula de amplias avenidas del Eixample alberga las famosas casas de Gaudí en el Passeig de Gràcia —la Casa Batlló y La Pedrera (Casa Milà)— mientras la Sagrada Família se eleva a poca distancia hacia el este. El Park Güell, el parque de mosaicos de Gaudí, domina la ciudad desde las colinas de Gràcia, un barrio de plazas y cafés que se siente como un pueblo propio.",
    "Barcelona también es una buena base. Montserrat, con su monasterio entre picos montañosos dentados, es la excursión clásica de un día, y Girona y el museo Dalí de Figueres se alcanzan en tren. La ciudad es la capital de Cataluña, así que espera encontrar catalán junto al español en carteles y menús.",
  ],
  bestTime: {
    summary:
      "El final de la primavera y el principio del otoño son ideales, con calor suficiente para la playa sin las aglomeraciones máximas. El verano es concurrido y húmedo, y el invierno es suave y mucho más tranquilo, con los mercados navideños de la ciudad en diciembre.",
    seasons: [
      {
        name: "Primavera",
        months: "De marzo a mayo",
        notes:
          "Clima suave y agradable para visitar la ciudad, con la fiesta de Sant Jordi, de libros y rosas, el 23 de abril. El mar aún está frío para bañarse.",
      },
      {
        name: "Verano",
        months: "De junio a agosto",
        notes:
          "Caluroso, húmedo y en su momento de mayor afluencia; las celebraciones de Sant Joan en junio y las fiestas de barrio en agosto. Reserva los monumentos de Gaudí con mucha antelación y planifica la playa a primera o última hora del día.",
      },
      {
        name: "Otoño",
        months: "De septiembre a octubre",
        notes:
          "Mar cálido, menos aglomeraciones y La Mercè, la fiesta mayor de la ciudad, a finales de septiembre. A menudo, el mejor equilibrio entre clima y disponibilidad.",
      },
      {
        name: "Invierno",
        months: "De noviembre a febrero",
        notes:
          "Fresco pero suave para los estándares del norte de Europa, y la estación más tranquila en los grandes monumentos. El Carnaval cae en febrero en la cercana Sitges.",
      },
    ],
  },
  tripLength: {
    summary:
      "Tres días cubren el casco antiguo, los principales monumentos de Gaudí y el frente marítimo; cuatro o cinco días añaden el Park Güell a un ritmo relajado, Montserrat y tiempo más pausado en los barrios.",
    options: [
      {
        days: "2 días",
        description:
          "El Barrio Gótico y El Born el primer día, la Sagrada Família y las casas de Gaudí del Passeig de Gràcia el segundo.",
      },
      {
        days: "3 días",
        description:
          "Añade el Park Güell y Gràcia, además del frente marítimo y la playa, sin ir con prisas por el casco antiguo.",
      },
      {
        days: "4–5 días",
        description:
          "Añade una excursión de un día a Montserrat o Girona y tiempo más pausado en barrios como Sant Antoni y Poblenou.",
      },
    ],
  },
  highlights: [
    {
      name: "La Sagrada Família",
      description:
        "La basílica inacabada de Gaudí, el monumento definitorio de la ciudad. Las entradas con hora se agotan, así que reserva en cuanto tengas las fechas fijadas y deja tiempo para los controles de seguridad.",
    },
    {
      name: "El Park Güell",
      description:
        "La salamandra de mosaico de Gaudí, los bancos de trencadís y los viaductos en un parque sobre la ciudad. La zona monumental necesita entrada con hora; el resto del parque es abierto.",
    },
    {
      name: "La Casa Batlló y La Pedrera",
      description:
        "Dos edificios de viviendas de Gaudí en el Passeig de Gràcia, a pocos minutos el uno del otro. Elige uno para una visita interior completa si vas justo de tiempo; ambos impresionan desde la calle.",
    },
    {
      name: "El Barrio Gótico y El Born",
      description:
        "La catedral, los restos romanos y las calles medievales, además del Museo Picasso y la basílica de Santa Maria del Mar, al otro lado, en El Born.",
    },
    {
      name: "El frente marítimo y las playas",
      description:
        "El paseo desde la Barceloneta hasta el Puerto Olímpico, con playas para bañarse, restaurantes de marisco y el acuario y el teleférico en torno al puerto viejo.",
    },
    {
      name: "Excursión a Montserrat",
      description:
        "Un monasterio en una sierra de formas dentadas, al que se llega en tren y cremallera o teleférico, con senderos y amplias vistas sobre Cataluña.",
    },
  ],
  gettingAround: [
    "El centro se recorre muy bien a pie: el casco antiguo, el Eixample y la Sagrada Família forman un triángulo que la mayoría de los visitantes cubre en gran parte caminando, agrupando los monumentos por zonas cada día.",
    "El metro y los autobuses cubren toda la ciudad, incluido el Park Güell (con una subida a pie desde las estaciones más cercanas) y los enlaces en tren y autobús con el aeropuerto. Una tarjeta de transporte recargable cubre la mayoría de los servicios; consulta las tarifas y abonos vigentes con la autoridad de transporte.",
    "Los trenes de alta velocidad desde Barcelona Sants llegan a Madrid, Girona y Figueres, y los trenes regionales sirven las estaciones de conexión con Montserrat y las localidades costeras.",
  ],
  planning: [
    {
      topic: "Reserva Gaudí con antelación",
      detail:
        "La Sagrada Família, la zona monumental del Park Güell, la Casa Batlló y La Pedrera usan entrada con hora y pueden agotarse con días de antelación en temporada alta. Reserva a través de las webs oficiales que se enumeran más abajo o de la web de cada atracción, y organiza tus días en torno a las franjas que consigas.",
    },
    {
      topic: "Dónde alojarse",
      detail:
        "El Eixample es céntrico, está bien comunicado y es más tranquilo por la noche; el Barrio Gótico y El Born son atmosféricos, pero más concurridos y ruidosos. Gràcia y Sant Antoni ofrecen un ambiente más local, a un corto trayecto en metro del centro.",
    },
    {
      topic: "Carteristas",
      detail:
        "Barcelona tiene un conocido problema de carteristas en La Rambla, en el metro y en torno a los principales monumentos. Mantén los bolsos cerrados y delante de ti en las aglomeraciones, y consulta las recomendaciones de viaje de tu gobierno para orientarte.",
    },
    {
      topic: "Qué esperar de la playa",
      detail:
        "Las playas urbanas son cómodas y animadas, pero artificiales y concurridas en verano. Para arena más tranquila, las localidades costeras al norte y al sur de la ciudad están a un fácil trayecto en tren.",
    },
  ],
  tips: [
    "Reserva la Sagrada Família para la mañana, cuando la luz a través de las vidrieras está en su mejor momento y el día aún tiene margen.",
    "Recorre La Rambla una vez y luego usa las calles paralelas del casco antiguo, más tranquilas y con mejor relación calidad-precio en comida y café.",
    "Combina el Park Güell con las plazas de Gràcia en una misma subida, en lugar de cruzar la ciudad dos veces.",
    "Deja una tarde sin planificar para el frente marítimo; la playa y el paseo de Barcelona forman parte del atractivo de la ciudad, no son un extra.",
  ],
  faqs: [
    {
      question: "¿Cuántos días se necesitan en Barcelona?",
      answer:
        "Tres días es una buena cantidad para una primera visita: uno para el Barrio Gótico y El Born, uno para la Sagrada Família y las casas de Gaudí del Passeig de Gràcia, y uno para el Park Güell, Gràcia y el frente marítimo. Con cuatro o cinco días puedes añadir una excursión de un día a Montserrat o Girona y moverte a un ritmo más pausado.",
    },
    {
      question: "¿Hay que reservar la Sagrada Família con antelación?",
      answer:
        "Sí. La entrada es con hora y las franjas populares se agotan días o semanas antes, sobre todo de primavera a otoño. Reserva a través de la web oficial en cuanto tengas las fechas fijadas, llega pronto para los controles de seguridad y trata la hora de la entrada como el ancla del plan de ese día.",
    },
    {
      question:
        "¿Merece la pena una excursión de un día a Montserrat desde Barcelona?",
      answer:
        "Para la mayoría de los visitantes, sí. El monasterio y su entorno montañoso no se parecen a nada de la ciudad, y el viaje en tren más cremallera o teleférico forma parte de la experiencia. Ve pronto, reserva casi todo el día y consulta las webs oficiales de Montserrat y de transporte para ver los horarios vigentes antes de salir.",
    },
    {
      question: "¿Cuál es la mejor zona para alojarse en Barcelona?",
      answer:
        "El Eixample va bien para la mayoría de los visitantes primerizos: céntrico, elegante y bien comunicado, a poca distancia a pie tanto del casco antiguo como de la Sagrada Família. El Barrio Gótico y El Born son los más atmosféricos, pero pueden ser ruidosos por la noche, mientras que Gràcia y Sant Antoni son más tranquilos y locales.",
    },
  ],
  airports: ["BCN"],
  related: {
    destinations: [
      "/es/destinos/espana",
      "/es/destinos/espana/madrid",
      "/es/destinos/francia/paris",
    ],
    itineraries: ["espana-en-7-dias"],
    guides: [
      "como-planificar-un-viaje",
      "cuantos-dias-de-viaje",
      "como-encontrar-vuelos-baratos",
      "ejemplo-de-itinerario-de-viaje",
    ],
  },
  sources: [
    SOURCES.barcelona,
    SOURCES.spain,
    SOURCES.renfe,
    SOURCES.esTravelAdvice,
  ],
};
