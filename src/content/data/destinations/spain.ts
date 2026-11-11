import { type DestinationSchema } from "@/content/schema";
import { SOURCES } from "@/content/data/sources";
import { type z } from "zod";

type DestinationInput = z.input<typeof DestinationSchema>;

export const spain: DestinationInput = {
  kind: "country",
  slug: "spain",
  name: "Spain",
  status: "published",
  lastReviewed: "2026-11-11",
  title: "Spain travel planning guide: regions, timing, routes",
  description:
    "Plan a trip to Spain: when to visit, how many days you need, a Madrid–Barcelona route, Andalusia and the north, high-speed trains and practical tips.",
  headline: "Planning a trip to Spain",
  intro:
    "Spain is a large, varied country where the regions differ as much as the languages spoken in them. Most first trips link Madrid and Barcelona or head south to Andalusia, and the high-speed rail network makes both easy to plan. This guide covers when to go, how long to stay and how to combine the main regions without rushing.",
  overview: [
    "Madrid, the capital, sits in the centre of the country and works as both a destination in its own right and a rail hub for the rest of Spain. Its art museums, neighbourhoods and late-night food culture reward at least two or three days, and historic Toledo and Segovia are close enough for day trips. Barcelona, on the Mediterranean coast in Catalonia, is famous for Gaudí's modernist architecture, the Gothic Quarter and its beaches, and pairs naturally with Madrid on a first trip.",
    "Andalusia in the south is the other classic first-trip region: Seville's cathedral and old town, the Mezquita of Córdoba and the Alhambra in Granada reflect centuries of layered history, and the cities link neatly by train. The Mediterranean coast continues south and east through Málaga and Valencia, while the Balearic and Canary Islands are separate trips for most visitors.",
    "Northern Spain is greener and cooler: the Basque Country, centred on Bilbao and San Sebastián, is known for food, and Galicia, Asturias and Cantabria offer coastal scenery, pilgrim routes to Santiago de Compostela and fewer crowds than the south. Because the country is big, a good first trip picks one or two regions rather than trying to see everything.",
  ],
  bestTime: {
    summary:
      "Spring and autumn are usually the most comfortable seasons for city sightseeing across Spain. Summer is hot inland and in Andalusia and busiest on the coast and islands, while winter is mild in the south and on the Canaries but cold on the central plateau and in the north.",
    seasons: [
      {
        name: "Spring",
        months: "March to May",
        notes:
          "Pleasant temperatures in most regions and major festivals including Holy Week processions and Seville's April Fair. A good season for combining cities with countryside.",
      },
      {
        name: "Summer",
        months: "June to August",
        notes:
          "Very hot in Madrid and Andalusia, where sightseeing is best done early and late in the day. Coastal areas and the islands are at their busiest, and many city businesses close or shorten hours in August.",
      },
      {
        name: "Autumn",
        months: "September to October",
        notes:
          "Warm seas, cooler cities and the grape harvest in wine regions such as La Rioja. Often the easiest season for a Madrid–Barcelona or Andalusia route.",
      },
      {
        name: "Winter",
        months: "November to February",
        notes:
          "Mild in Andalusia and the Canary Islands, cold in Madrid and the north. Skiing in the Pyrenees and Sierra Nevada, and quieter museums and cities outside the Christmas period.",
      },
    ],
  },
  tripLength: {
    summary:
      "A week covers Madrid and Barcelona or a compact Andalusia loop. Ten days to two weeks lets you combine two regions at a comfortable pace.",
    options: [
      {
        days: "4–5 days",
        description:
          "One city in depth: Madrid with a Toledo day trip, or Barcelona with Montserrat, rather than splitting a short trip between two bases.",
      },
      {
        days: "7 days",
        description:
          "Madrid and Barcelona with a high-speed train between them, or Madrid plus Seville, Córdoba and Granada in Andalusia.",
      },
      {
        days: "10–14 days",
        description:
          "Madrid, Andalusia and Barcelona in one trip, or add the north coast, Valencia or several days on one of the islands.",
      },
    ],
  },
  highlights: [
    {
      name: "Madrid",
      description:
        "The capital's great art museums, Retiro Park, historic centre and tapas bars, with Toledo and Segovia as easy day trips.",
    },
    {
      name: "Barcelona",
      description:
        "Gaudí's Sagrada Família, Park Güell and Casa Batlló, the Gothic Quarter and a city beach, all in one compact city.",
    },
    {
      name: "Seville",
      description:
        "Andalusia's largest city: a vast Gothic cathedral, the Alcázar palace, the Plaza de España and a strong flamenco tradition.",
    },
    {
      name: "Granada and the Alhambra",
      description:
        "The Nasrid palaces of the Alhambra above the Albaicín old town. Timed tickets sell out well ahead, so book early.",
    },
    {
      name: "Córdoba",
      description:
        "The Mezquita, a mosque-cathedral unique in Europe, plus Roman remains and flower-filled courtyards, easy by train between Madrid and Seville.",
    },
    {
      name: "San Sebastián and the north",
      description:
        "A food-focused coastal city in the Basque Country, the gateway to green northern Spain and the Guggenheim in Bilbao.",
    },
  ],
  gettingAround: [
    "High-speed AVE trains link Madrid with Barcelona, Seville, Córdoba, Málaga, Valencia and Granada, among other cities. Several operators now run some routes; check times and book with Renfe or the operator for your route, as the best fares sell early.",
    "Regional and local trains serve suburbs and day-trip towns such as Toledo's connection via Madrid, Montserrat from Barcelona and Sintra-style coastal trips. Long-distance buses reach towns the trains miss.",
    "A car is most useful for rural areas, the north coast, wine regions and white villages in Andalusia. You do not need one in Madrid, Barcelona or the Andalusian cities, where old-town streets are narrow and parking is limited.",
    "Domestic flights are practical for the Balearic and Canary Islands and for long north–south jumps, but for Madrid–Barcelona and most Andalusia routes the train is usually simpler city-centre to city-centre.",
  ],
  planning: [
    {
      topic: "Entry requirements",
      detail:
        "Spain is part of the Schengen Area. Visa requirements and the EU's newer border systems depend on your nationality, so check the official EU and government sources listed below before booking.",
    },
    {
      topic: "Money and language",
      detail:
        "Spain uses the euro. Spanish is spoken everywhere; Catalan, Basque and Galician are co-official in their regions and appear on signs, though Spanish is understood in all of them.",
    },
    {
      topic: "Meal times and siesta",
      detail:
        "Lunch is often eaten around 2pm and dinner from 9pm onwards, later than many visitors expect. Smaller shops and businesses may close for a few hours in the afternoon, especially in smaller towns and in summer.",
    },
    {
      topic: "Heat and peak season",
      detail:
        "Inland and southern cities can be extremely hot in July and August, so plan sightseeing early, rest in the middle of the day and book accommodation with air conditioning. Coastal and island accommodation fills up for summer, so book early.",
    },
  ],
  tips: [
    "Book the Alhambra and the Sagrada Família as soon as your dates are fixed; timed tickets for both sell out days or weeks ahead in busy seasons.",
    "Use the high-speed train between bases instead of flying where a route exists; stations are central and there is no airport transfer at either end.",
    "Build your days around Spanish meal times rather than fighting them: a late, long lunch and a light evening of tapas suits both the climate and the culture.",
    "Keep one base for several nights where you can. Spain's regions differ enough that depth in two places beats a night each in five.",
  ],
  faqs: [
    {
      question: "How many days do you need in Spain?",
      answer:
        "A week is enough for one pairing: Madrid and Barcelona, or Madrid plus two or three stops in Andalusia such as Seville, Córdoba and Granada. With ten days to two weeks you can combine two regions, or add the north coast, Valencia or the islands, without spending every other day in transit.",
    },
    {
      question: "What is the best time to visit Spain?",
      answer:
        "Spring (March to May) and autumn (September to October) are usually best for city trips, with comfortable temperatures in Madrid, Barcelona and Andalusia. Summer suits the coast and islands but is very hot inland, while winter is mild in the south and the Canary Islands and quieter everywhere outside Christmas and New Year.",
    },
    {
      question: "Should I visit Madrid or Barcelona first?",
      answer:
        "Either order works, as the two cities are linked by frequent high-speed trains. Many travellers start where their flights are simplest or cheapest and finish in the other city, flying home from there to avoid backtracking. If your trip includes Andalusia, starting in Madrid usually makes the onward trains simplest.",
    },
    {
      question: "Do I need a visa to visit Spain?",
      answer:
        "It depends on your nationality and the length and purpose of your stay. Spain follows Schengen Area rules and the EU is introducing new border systems, so check the official EU entry website and your government's travel advice before booking.",
    },
  ],
  airports: ["MAD", "BCN"],
  related: {
    destinations: [
      "/destinations/spain/madrid",
      "/destinations/spain/barcelona",
      "/destinations/portugal",
    ],
    itineraries: ["spain-7-days"],
    guides: [
      "how-to-plan-a-trip",
      "how-many-days-for-a-trip",
      "travel-documents-checklist",
      "how-to-find-cheap-flights",
      "cheap-flight-tips",
    ],
  },
  sources: [
    SOURCES.spain,
    SOURCES.renfe,
    SOURCES.euEntry,
    SOURCES.ukAdvice("spain", "Spain"),
    SOURCES.usTravel,
  ],
};

export const madrid: DestinationInput = {
  kind: "city",
  slug: "madrid",
  country: "spain",
  name: "Madrid",
  status: "published",
  lastReviewed: "2026-11-11",
  title: "Madrid travel planning guide: areas, timing and day trips",
  description:
    "Plan your Madrid trip: which neighbourhoods to explore, how many days to spend, when to visit, the Prado and the metro, and day trips to Toledo and Segovia.",
  headline: "Planning a trip to Madrid",
  intro:
    "Madrid is a capital that rewards wandering: three of Europe's great art museums within a short walk of each other, grand avenues and small old-town lanes, and neighbourhoods that each keep their own hours and habits. It is also Spain's best-connected rail hub, which makes it the natural start or finish of a wider trip.",
  overview: [
    "The historic centre wraps around the Plaza Mayor and Puerta del Sol, with the Royal Palace and Almudena Cathedral at its western edge. East of the centre, the Paseo del Prado runs past the Prado, Thyssen-Bornemisza and Reina Sofía museums — the so-called Art Walk — to Retiro Park, the city's green living room of avenues, a boating lake and the Crystal Palace.",
    "Around the centre, each neighbourhood has a distinct character: Malasaña and Chueca for small shops, cafés and nightlife, Salamanca for elegant streets and shopping, Lavapiés and La Latina for tapas streets and the Sunday Rastro flea market, and Chamberí as a quieter, residential base. The Gran Vía cuts through the middle, lined with theatres and early twentieth-century buildings.",
    "Madrid also makes an excellent base for day trips. Toledo, the former capital with its cathedral and layered Jewish, Muslim and Christian heritage, and Segovia, with its Roman aqueduct and castle, are both easy by train or bus, and the palace and monastery of El Escorial sits in the foothills to the north-west.",
  ],
  bestTime: {
    summary:
      "Spring and autumn are the most comfortable seasons, with warm days and cool evenings. Summer is hot and quieter as residents leave the city, and winter is cold but often sunny, with Christmas lights and markets in December.",
    seasons: [
      {
        name: "Spring",
        months: "March to May",
        notes:
          "Mild weather for walking and café terraces, with the San Isidro festival in mid-May. A good time for day trips before the heat arrives.",
      },
      {
        name: "Summer",
        months: "June to August",
        notes:
          "Hot, dry afternoons best spent in museums or resting, with life moving to the evenings. Some smaller restaurants and shops close in August.",
      },
      {
        name: "Autumn",
        months: "September to October",
        notes:
          "Warm days, golden light in Retiro Park and the full cultural calendar back after summer.",
      },
      {
        name: "Winter",
        months: "November to February",
        notes:
          "Cold, bright days and fewer visitors at the big museums. Dress warmly for evenings; the altitude makes nights chilly.",
      },
    ],
  },
  tripLength: {
    summary:
      "Two days covers the centre and one big museum; three or four days lets you add a second museum, neighbourhoods at a slower pace and a day trip.",
    options: [
      {
        days: "2 days",
        description:
          "The historic centre, Royal Palace area and the Prado, with an evening of tapas in La Latina.",
      },
      {
        days: "3 days",
        description:
          "Add the Reina Sofía or Thyssen, Retiro Park and Malasaña or Chueca, at a comfortable pace.",
      },
      {
        days: "4–5 days",
        description:
          "Add a day trip to Toledo or Segovia and slower time in markets and neighbourhood cafés.",
      },
    ],
  },
  highlights: [
    {
      name: "The Prado and the Art Walk",
      description:
        "One of the world's great art museums, a short walk from the Thyssen-Bornemisza and the Reina Sofía, home of Guernica. Choose one or two rather than rushing all three.",
    },
    {
      name: "Retiro Park",
      description:
        "Madrid's main park: tree-lined avenues, a boating lake, rose gardens and the glass Crystal Palace, best in the morning or early evening.",
    },
    {
      name: "Plaza Mayor and the old centre",
      description:
        "The arcaded main square and the lanes of the Habsburg-era centre around it, including the San Miguel market hall.",
    },
    {
      name: "Royal Palace and Almudena Cathedral",
      description:
        "The grand palace and cathedral at the city's western edge, with gardens and views towards the Casa de Campo.",
    },
    {
      name: "Gran Vía and the neighbourhoods",
      description:
        "The theatre-lined Gran Vía, then Malasaña, Chueca and La Latina for the small streets, bars and local life beyond the sights.",
    },
    {
      name: "Toledo and Segovia day trips",
      description:
        "Two of Spain's great historic cities within easy reach: Toledo's cathedral and old town, Segovia's Roman aqueduct and castle.",
    },
  ],
  gettingAround: [
    "Central Madrid is walkable, and most first-time sights sit within a compact area between the Royal Palace, Retiro Park and the Gran Vía.",
    "The metro is extensive, fast and usually the quickest way to cross the city; buses fill the gaps. A rechargeable transport card covers both; check current fares and passes with the transport authority before relying on a specific product.",
    "High-speed trains from Atocha and Chamartín stations reach Barcelona, Andalusia and the north, and regional trains and buses serve Toledo, Segovia and El Escorial for day trips.",
  ],
  planning: [
    {
      topic: "Where to stay",
      detail:
        "The centre around Sol, Gran Vía and the Art Walk is most convenient for a first visit. Malasaña and Chueca suit travellers who want lively evenings, and Salamanca and Chamberí are quieter and more residential.",
    },
    {
      topic: "Museum strategy",
      detail:
        "The Prado, Thyssen and Reina Sofía are close together but each deserves hours, not minutes. Pick the one that matches your interests, book timed entry where offered, and treat the others as a reason to return.",
    },
    {
      topic: "Altitude and heat",
      detail:
        "Madrid sits around 650 metres above sea level, so summer days are hot but evenings cool down, and winter nights can be near freezing. Rest in the middle of hot days, as locals do.",
    },
    {
      topic: "Safety",
      detail:
        "Madrid is generally safe, but pickpocketing happens on the metro and in crowded central areas. Check your government's travel advice for current information.",
    },
  ],
  tips: [
    "Do the big museum of the day first thing, then give the afternoon to neighbourhoods and the park, when the light and temperature are kinder.",
    "Eat on local time at least once: a long lunch around 2pm and tapas from 9pm is how the city actually runs.",
    "Use Toledo or Segovia as a change of pace on day three rather than adding a third big museum in a row.",
    "Save Retiro Park for a morning or early evening, and combine it with the Art Walk museums on the same side of the city.",
  ],
  faqs: [
    {
      question: "How many days do you need in Madrid?",
      answer:
        "Three days is a good amount for a first visit: one day for the historic centre and Royal Palace area, one for the Art Walk museums and Retiro Park, and one for neighbourhoods or a day trip to Toledo or Segovia. With only two days, choose a single big museum and focus on the centre.",
    },
    {
      question:
        "Which Madrid museum should I choose if I only have time for one?",
      answer:
        "For classical European painting, choose the Prado. For modern art, including Picasso's Guernica, choose the Reina Sofía. The Thyssen-Bornemisza sits between the two and gives the broadest single sweep of Western art, which makes it a good compromise for a first visit.",
    },
    {
      question: "Is Toledo worth a day trip from Madrid?",
      answer:
        "For most visitors, yes. Toledo's cathedral, old town and mix of Christian, Muslim and Jewish heritage make it one of Spain's most rewarding small cities, and it is easy to reach by train or bus. Go early to enjoy the lanes before the busiest part of the day, and consider Segovia instead if Roman engineering and a fairytale castle appeal more.",
    },
    {
      question: "What is the best area to stay in Madrid?",
      answer:
        "For a first visit, the centre around Sol, the Gran Vía and the streets near the Art Walk keeps everything walkable. Malasaña and Chueca are livelier and good for evenings out, while Salamanca and Chamberí are calmer and more residential, still only a short metro ride from the sights.",
    },
  ],
  airports: ["MAD"],
  related: {
    destinations: [
      "/destinations/spain",
      "/destinations/spain/barcelona",
      "/destinations/portugal/lisbon",
    ],
    itineraries: ["spain-7-days"],
    guides: [
      "how-to-plan-a-trip",
      "how-many-days-for-a-trip",
      "how-to-find-cheap-flights",
      "how-to-build-a-travel-itinerary",
    ],
  },
  sources: [
    SOURCES.madrid,
    SOURCES.spain,
    SOURCES.renfe,
    SOURCES.ukAdvice("spain", "Spain"),
  ],
};

export const barcelona: DestinationInput = {
  kind: "city",
  slug: "barcelona",
  country: "spain",
  name: "Barcelona",
  status: "published",
  lastReviewed: "2026-11-11",
  title: "Barcelona travel planning guide: areas and Gaudí sights",
  description:
    "Plan your Barcelona trip: Gaudí's landmarks, the Gothic Quarter and the beach, how many days to spend, when to visit, transport and day trips to Montserrat.",
  headline: "Planning a trip to Barcelona",
  intro:
    "Barcelona combines a medieval old town, the bold modernist architecture of Antoni Gaudí and a working city beach in one compact, walkable city. The main risk is trying to do too much: book the big Gaudí sights ahead, group each day by area, and leave time for the neighbourhoods in between.",
  overview: [
    "The old town splits into the Gothic Quarter, with the cathedral and narrow lanes around Plaça de Sant Jaume, and El Born, with the Picasso Museum and Santa Maria del Mar. La Rambla runs from Plaça de Catalunya down to the port, busy at all hours and best treated as a walk-through rather than a destination in itself. The waterfront continues to the beaches of Barceloneta and the Olympic Port.",
    "Above the old town, the Eixample district's grid of wide avenues holds the famous Gaudí houses on Passeig de Gràcia — Casa Batlló and La Pedrera (Casa Milà) — while the Sagrada Família rises a short walk east. Park Güell, Gaudí's mosaic-tiled public park, overlooks the city from the hills of Gràcia, a neighbourhood of squares and cafés that feels like a small town of its own.",
    "Barcelona is also a good base. Montserrat's monastery, set among jagged mountain peaks, is the classic day trip, and Girona and the Dalí museum in Figueres are reachable by train. The city is the capital of Catalonia, so expect Catalan alongside Spanish on signs and menus.",
  ],
  bestTime: {
    summary:
      "Late spring and early autumn are ideal, warm enough for the beach without the peak crowds. Summer is busy and humid, and winter is mild and much quieter, with the city's Christmas markets in December.",
    seasons: [
      {
        name: "Spring",
        months: "March to May",
        notes:
          "Mild, pleasant weather for sightseeing, with Sant Jordi's book and rose festival on 23 April. The sea is still cool for swimming.",
      },
      {
        name: "Summer",
        months: "June to August",
        notes:
          "Hot, humid and at its busiest; the Sant Joan celebrations in June and neighbourhood festivals in August. Book Gaudí sights well ahead and plan beach time early or late in the day.",
      },
      {
        name: "Autumn",
        months: "September to October",
        notes:
          "Warm sea, softer crowds and La Mercè, the city's main festival, in late September. Often the best balance of weather and availability.",
      },
      {
        name: "Winter",
        months: "November to February",
        notes:
          "Cool but mild by northern European standards, and the quietest season at the big sights. Carnival falls in February in nearby Sitges.",
      },
    ],
  },
  tripLength: {
    summary:
      "Three days covers the old town, the main Gaudí sights and the waterfront; four or five days adds Park Güell at a relaxed pace, Montserrat and slower neighbourhood time.",
    options: [
      {
        days: "2 days",
        description:
          "The Gothic Quarter and El Born on day one, the Sagrada Família and Passeig de Gràcia's Gaudí houses on day two.",
      },
      {
        days: "3 days",
        description:
          "Add Park Güell and Gràcia, plus the waterfront and beach, without rushing the old town.",
      },
      {
        days: "4–5 days",
        description:
          "Add a day trip to Montserrat or Girona and slower time in neighbourhoods such as Sant Antoni and Poblenou.",
      },
    ],
  },
  highlights: [
    {
      name: "Sagrada Família",
      description:
        "Gaudí's unfinished basilica, the city's defining landmark. Timed tickets sell out, so book as soon as your dates are fixed and allow time for security checks.",
    },
    {
      name: "Park Güell",
      description:
        "Gaudí's mosaic salamander, tiled benches and viaducts in a park above the city. The monumental zone needs a timed ticket; the rest of the park is open.",
    },
    {
      name: "Casa Batlló and La Pedrera",
      description:
        "Two Gaudí apartment buildings on Passeig de Gràcia, a few minutes apart. Pick one for a full interior visit if time is short; both are striking from the street.",
    },
    {
      name: "Gothic Quarter and El Born",
      description:
        "The cathedral, Roman remains and medieval lanes, plus the Picasso Museum and the basilica of Santa Maria del Mar across in El Born.",
    },
    {
      name: "Waterfront and beaches",
      description:
        "The promenade from Barceloneta to the Olympic Port, with swimming beaches, seafood restaurants and the aquarium and cable car around the old port.",
    },
    {
      name: "Montserrat day trip",
      description:
        "A monastery set in a saw-toothed mountain range, reached by train and rack railway or cable car, with walking trails and wide views over Catalonia.",
    },
  ],
  gettingAround: [
    "The centre is very walkable: the old town, Eixample and the Sagrada Família form a triangle most visitors cover largely on foot, grouping sights by area each day.",
    "The metro and buses cover the whole city, including Park Güell (with an uphill walk from the nearest stations) and the airport train and bus links. A rechargeable transport card covers most services; check current fares and passes with the transport authority.",
    "High-speed trains from Barcelona Sants reach Madrid, Girona and Figueres, and regional trains serve Montserrat's connecting stations and the coast towns.",
  ],
  planning: [
    {
      topic: "Book Gaudí ahead",
      detail:
        "The Sagrada Família, Park Güell monumental zone, Casa Batlló and La Pedrera all use timed entry and can sell out days ahead in busy seasons. Book through the official sites listed below or each attraction's own site, and build your days around the slots you get.",
    },
    {
      topic: "Where to stay",
      detail:
        "The Eixample is central, well connected and calmer at night; the Gothic Quarter and El Born are atmospheric but busier and noisier. Gràcia and Sant Antoni offer a more local feel a short metro ride from the centre.",
    },
    {
      topic: "Pickpocketing",
      detail:
        "Barcelona has a well-known pickpocketing problem on La Rambla, in the metro and around the main sights. Keep bags closed and in front of you in crowds, and check your government's travel advice for current guidance.",
    },
    {
      topic: "Beach expectations",
      detail:
        "The city beaches are convenient and lively but man-made and busy in summer. For quieter sand, the coast towns north and south of the city are an easy train ride away.",
    },
  ],
  tips: [
    "Book the Sagrada Família for the morning, when the light through the stained glass is at its best and the day still has room to breathe.",
    "Walk La Rambla once, then use the parallel streets of the old town, which are quieter and better value for food and coffee.",
    "Combine Park Güell with Gràcia's squares in one trip uphill, rather than crossing the city twice.",
    "Keep one afternoon unscheduled for the waterfront; Barcelona's beach and promenade are part of the city's appeal, not an extra.",
  ],
  faqs: [
    {
      question: "How many days do you need in Barcelona?",
      answer:
        "Three days is a good amount for a first visit: one for the Gothic Quarter and El Born, one for the Sagrada Família and the Passeig de Gràcia Gaudí houses, and one for Park Güell, Gràcia and the waterfront. With four or five days you can add a day trip to Montserrat or Girona and move at a slower pace.",
    },
    {
      question: "Do I need to book the Sagrada Família in advance?",
      answer:
        "Yes. Entry is by timed ticket and popular slots sell out days or weeks ahead, especially from spring to autumn. Book through the official website as soon as your dates are fixed, arrive early for security checks, and treat the ticket time as the anchor for that day's plan.",
    },
    {
      question: "Is Montserrat worth a day trip from Barcelona?",
      answer:
        "For most visitors, yes. The monastery and its mountain setting are unlike anything in the city, and the trip by train plus rack railway or cable car is part of the experience. Go early, allow most of a day, and check the official Montserrat and transport sites for current schedules before you set off.",
    },
    {
      question: "What is the best area to stay in Barcelona?",
      answer:
        "The Eixample suits most first-time visitors: central, elegant and well connected, within walking distance of both the old town and the Sagrada Família. The Gothic Quarter and El Born are the most atmospheric but can be noisy at night, while Gràcia and Sant Antoni are quieter and more local in feel.",
    },
  ],
  airports: ["BCN"],
  related: {
    destinations: [
      "/destinations/spain",
      "/destinations/spain/madrid",
      "/destinations/france/paris",
    ],
    itineraries: ["spain-7-days"],
    guides: [
      "how-to-plan-a-trip",
      "how-many-days-for-a-trip",
      "how-to-find-cheap-flights",
      "how-to-build-a-travel-itinerary",
    ],
  },
  sources: [
    SOURCES.barcelona,
    SOURCES.spain,
    SOURCES.renfe,
    SOURCES.ukAdvice("spain", "Spain"),
  ],
};
