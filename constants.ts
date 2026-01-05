import { Site, Evento, Ruta, Notificacion, Insignia, FeedItem } from './types';
import { Compass, Route, Heart, Calendar, Megaphone, Star, Flag, CheckCircle } from 'lucide-react';

export const SITES: Site[] = [
  {
    id: "s1",
    nombre: "Museo La Tertulia",
    nombre_en: "La Tertulia Museum",
    tipo: "Museo",
    tipo_en: "Museum",
    lat: 3.445,
    lng: -76.556,
    rating: 4.7,
    visitas: 1240,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1569388330292-7a6a8411a233?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.museolatertulia.com/wp-content/uploads/2021/08/logo-museo-la-tertulia.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion:
      "Icono del arte moderno y contemporáneo en Cali, con una importante colección de arte colombiano y americano, salas de exposición, cineclub y una vibrante programación educativa y cultural.",
    descripcion_en: "An icon of modern and contemporary art in Cali, featuring a significant collection of Colombian and American art, exhibition halls, a film club, and a vibrant educational and cultural program.",
    importancia: "La Tertulia es un motor para el diálogo cultural en la ciudad. No solo preserva y exhibe arte, sino que fomenta el pensamiento crítico y la creatividad a través de sus talleres, charlas y cineclub, fortaleciendo el tejido social y la identidad caleña.",
    importancia_en: "La Tertulia is an engine for cultural dialogue in the city. It not only preserves and exhibits art but also fosters critical thinking and creativity through its workshops, talks, and film club, strengthening the social fabric and Cali's identity.",
    datosHistoricos: "Fundado en 1956 en una casa del barrio San Antonio, el museo se trasladó a su actual edificio de diseño moderno en 1968. Es una de las primeras instituciones de arte moderno del país y su colección ha crecido hasta superar las 1,500 obras.",
    datosHistoricos_en: "Founded in 1956 in a house in the San Antonio neighborhood, the museum moved to its current modern-design building in 1968. It is one of the first modern art institutions in the country, and its collection has grown to over 1,500 works.",
    reconocimientos: [
      "Bien de Interés Cultural de la Nación.",
      "Premio Nacional de Arquitectura por su edificio principal.",
      "Sede de importantes bienales y salones de artistas nacionales."
    ],
    reconocimientos_en: [
      "Asset of National Cultural Interest.",
      "National Architecture Prize for its main building.",
      "Venue for important biennials and national artist salons."
    ],
    datosCuriosos: [
      "Su cinemateca al aire libre es un plan icónico para los caleños, especialmente en noches cálidas.",
      "El complejo arquitectónico está integrado con la naturaleza a orillas del río Cali, creando un oasis de cultura y tranquilidad.",
    ],
    datosCuriosos_en: [
        "Its open-air cinematheque is an iconic plan for Cali residents, especially on warm nights.",
        "The architectural complex is integrated with nature on the banks of the Cali River, creating an oasis of culture and tranquility."
    ]
  },
  {
    id: "s2",
    nombre: "Teatro Municipal Enrique Buenaventura",
    nombre_en: "Enrique Buenaventura Municipal Theater",
    tipo: "Teatro",
    tipo_en: "Theater",
    lat: 3.451,
    lng: -76.533,
    rating: 4.8,
    visitas: 980,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1514306191717-452ec28c7f91?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Logo_Teatro_Municipal_Enrique_Buenaventura.svg/2560px-Logo_Teatro_Municipal_Enrique_Buenaventura.svg.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion:
      "Joya arquitectónica y epicentro de las artes escénicas en Cali. Con su opulenta decoración de estilo italiano, es el escenario principal para ópera, zarruela, ballet, teatro y conciertos de alto nivel.",
    descripcion_en: "An architectural gem and the epicenter of performing arts in Cali. With its opulent Italian-style decoration, it is the main stage for opera, zarzuela, ballet, theater, and high-level concerts.",
    importancia: "Como principal escenario de la ciudad, el Teatro Municipal es fundamental para el acceso a la cultura de élite y popular. Es la casa de festivales de teatro y danza, y un espacio que inspira a nuevas generaciones de artistas, consolidando a Cali como un polo cultural.",
    importancia_en: "As the city's main stage, the Municipal Theater is fundamental for access to both elite and popular culture. It is home to theater and dance festivals, and a space that inspires new generations of artists, consolidating Cali as a cultural hub.",
    datosHistoricos: "Inaugurado en 1927, fue construido para celebrar el primer centenario de la independencia de Cali. Su diseño está inspirado en la Ópera de París y es un ejemplo excepcional de la arquitectura neoclásica republicana en Colombia.",
    datosHistoricos_en: "Inaugurated in 1927, it was built to celebrate the first centenary of Cali's independence. Its design is inspired by the Paris Opera and is an exceptional example of neoclassical republican architecture in Colombia.",
    reconocimientos: [
      "Declarado Monumento Nacional de Colombia en 1982.",
      "Hogar del Festival Internacional de Teatro de Cali y temporadas de ópera de Prolírica.",
    ],
    reconocimientos_en: [
        "Declared a National Monument of Colombia in 1982.",
        "Home of the Cali International Theater Festival and Prolírica's opera seasons."
    ],
    datosCuriosos: [
      "Se dice que su acústica es casi perfecta, un secreto guardado en los materiales y la forma de herradura de su sala principal.",
      "El telón de boca original, que aún se conserva, es una obra de arte en sí mismo, pintado por el artista Mauricio Ramelli.",
    ],
    datosCuriosos_en: [
        "It is said that its acoustics are almost perfect, a secret kept in the materials and the horseshoe shape of its main hall.",
        "The original stage curtain, which is still preserved, is a work of art in itself, painted by the artist Mauricio Ramelli."
    ]
  },
  {
    id: "s3",
    nombre: "Boulevard del Río",
    nombre_en: "River Boulevard",
    tipo: "Espacio público",
    tipo_en: "Public Space",
    lat: 3.452,
    lng: -76.54,
    rating: 4.6,
    visitas: 1520,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1626127027476-3392eedd9427?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.cali.gov.co/gobierno/info/principal/media/galeria116/bulevar_del_rio%20(1).jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion:
      "Moderno paseo urbano peatonal construido sobre el túnel de la Avenida Colombia. Es un punto de encuentro al aire libre con esculturas, murales, brisa constante y una activa vida cultural y social.",
    descripcion_en: "A modern urban pedestrian promenade built over the tunnel of Avenida Colombia. It is an open-air meeting point with sculptures, murals, a constant breeze, and an active cultural and social life.",
    importancia: "El Boulevard transformó el centro de Cali, devolviéndole el río a la gente y creando un espacio público vibrante y seguro. Es un ejemplo de cómo el urbanismo puede fortalecer el tejido social, promoviendo la convivencia, el arte callejero y la economía local.",
    importancia_en: "The Boulevard transformed downtown Cali, giving the river back to the people and creating a vibrant and safe public space. It is an example of how urbanism can strengthen the social fabric, promoting coexistence, street art, and the local economy.",
    datosHistoricos: "Inaugurado en 2013, este proyecto de renovación urbana implicó hundir un tramo de la transitada Avenida Colombia para crear un túnel y liberar la superficie. Esto permitió reconectar el centro histórico con el río Cali, un anhelo de décadas.",
    datosHistoricos_en: "Inaugurated in 2013, this urban renewal project involved sinking a section of the busy Avenida Colombia to create a tunnel and free up the surface. This allowed the historic center to be reconnected with the Cali River, a decades-long dream.",
    reconocimientos: [
      "Premios de urbanismo por su impacto en la recuperación del espacio público.",
      "Sede principal de eventos masivos como el Festival de Música del Pacífico 'Petronio Álvarez' y la Feria de Cali."
    ],
    reconocimientos_en: [
        "Urbanism awards for its impact on the recovery of public space.",
        "Main venue for massive events such as the 'Petronio Álvarez' Pacific Music Festival and the Cali Fair."
    ],
    datosCuriosos: [
      "Bajo el boulevard corre uno de los flujos de tráfico más importantes de la ciudad, algo que muchos peatones desconocen.",
      "Está a pocos pasos de la famosa escultura 'El Gato del Río' de Hernando Tejada y sus 'novias', un icónico atractivo turístico."
    ],
    datosCuriosos_en: [
        "Under the boulevard runs one of the most important traffic flows in the city, something many pedestrians are unaware of.",
        "It is just a few steps from the famous sculpture 'El Gato del Río' by Hernando Tejada and his 'girlfriends', an iconic tourist attraction."
    ]
  },
  {
    id: "s4",
    nombre: "Lugar a Dudas",
    nombre_en: "A Place for Doubts",
    tipo: "Espacio de Arte",
    tipo_en: "Art Space",
    lat: 3.4475,
    lng: -76.5372,
    rating: 4.9,
    visitas: 750,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1518998053901-5348d3969105?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://lugaradudas.org/wp-content/uploads/2023/12/logo-footer.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Centro de arte contemporáneo independiente enfocado en la producción, exhibición y diálogo. Es un laboratorio para artistas emergentes y un punto de referencia para el arte conceptual en Colombia.",
    descripcion_en: "An independent contemporary art center focused on production, exhibition, and dialogue. It is a laboratory for emerging artists and a reference point for conceptual art in Colombia.",
    importancia: "Es un catalizador para el arte no comercial y experimental. A través de sus residencias artísticas y su centro de documentación, nutre a la comunidad artística local y la conecta con discursos internacionais, fomentando una escena crítica y activa.",
    importancia_en: "It is a catalyst for non-commercial and experimental art. Through its artistic residencies and documentation center, it nurtures the local artistic community and connects it with international discourses, fostering a critical and active scene.",
    datosHistoricos: "Fundado en 2005 por el artista Oscar Muñoz, 'Lugar a Dudas' se ha consolidado como una institución indispensable para el arte contemporáneo en Cali, llenando un vacío en la formación y visibilidad de prácticas artísticas de vanguardia.",
    datosHistoricos_en: "Founded in 2005 by artist Oscar Muñoz, 'Lugar a Dudas' has established itself as an indispensable institution for contemporary art in Cali, filling a void in the training and visibility of avant-garde artistic practices.",
    reconocimientos: [
      "Plataforma de lanzamiento para numerosos artistas colombianos con proyección internacional.",
      "Reconocido por su programa de residencias artísticas, uno de los más importantes del país."
    ],
    reconocimientos_en: [
        "A launchpad for numerous Colombian artists with international projection.",
        "Recognized for its artistic residency program, one of the most important in the country."
    ],
    datosCuriosos: [
      "Su nombre refleja su misión: ser un espacio para cuestionar, dudar y experimentar, en lugar de simplemente consumir arte.",
      "Su videoteca es una de las más completas en videoarte de Latinoamérica."
    ],
    datosCuriosos_en: [
        "Its name reflects its mission: to be a space to question, doubt, and experiment, rather than simply consuming art.",
        "Its video library is one of the most complete in Latin America for video art."
    ]
  },
  {
    id: "s5",
    nombre: "Monumento a Sebastián de Belalcázar",
    nombre_en: "Sebastián de Belalcázar Monument",
    tipo: "Monumento",
    tipo_en: "Monument",
    lat: 3.4407,
    lng: -76.5492,
    rating: 4.7,
    visitas: 1800,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1555523908-410a054859a7?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.cali.gov.co/cultura/info/principal/media/pub/storage/236118/conozca-la-historia-del-monumento-a-sebastian-de-belalcazar_1.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Imponente estatua del fundador de la ciudad, ubicada en un mirador que ofrece una de las vistas panorámicas más espectaculares de Cali. Es un punto de encuentro tradicional y turístico.",
    descripcion_en: "An imposing statue of the city's founder, located on a viewpoint that offers one of the most spectacular panoramic views of Cali. It is a traditional and tourist meeting point.",
    importancia: "Más allá de su valor histórico, el mirador es un espacio de cohesión social donde los caleños se reúnen para disfrutar del paisaje, hacer deporte y compartir. Simboliza el orgullo local y es un punto de referencia geográfico y emocional para la ciudad.",
    importancia_en: "Beyond its historical value, the viewpoint is a space for social cohesion where Cali residents gather to enjoy the landscape, play sports, and socialize. It symbolizes local pride and is a geographical and emotional reference point for the city.",
    datosHistoricos: "La estatua de bronce fue creada por el escultor español Victorio Macho e inaugurada en 1937 para conmemorar los 400 años de la fundación de Cali. Su mano derecha señala hacia el Pacífico, simbolizando la expansión.",
    datosHistoricos_en: "The bronze statue was created by the Spanish sculptor Victorio Macho and inaugurated in 1937 to commemorate the 400th anniversary of the founding of Cali. His right hand points towards the Pacific, symbolizing expansion.",
    reconocimientos: [
      "Declarado Bien de Interés Cultural de la Nación.",
      "Icono fotográfico y postal por excelencia de Santiago de Cali."
    ],
    reconocimientos_en: [
        "Declared an Asset of National Cultural Interest.",
        "A photographic and postcard icon par excellence of Santiago de Cali."
    ],
    datosCuriosos: [
      "El dedo índice de la estatua ha sido robado y reemplazado en varias ocasiones a lo largo de su historia.",
      "La colina donde se asienta es un lugar popular para ver los fuegos artificiales durante la Feria de Cali en diciembre."
    ],
    datosCuriosos_en: [
        "The statue's index finger has been stolen and replaced several times throughout its history.",
        "The hill where it sits is a popular place to watch fireworks during the Cali Fair in December."
    ]
  },
  {
    id: "s6",
    nombre: "Centro Cultural de Cali",
    nombre_en: "Cali Cultural Center",
    tipo: "Centro Cultural",
    tipo_en: "Cultural Center",
    lat: 3.4533,
    lng: -76.5325,
    rating: 4.5,
    visitas: 950,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1470723710355-171b443c6589?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.cali.gov.co/cultura/info/principal/media/pub/thumbs/thpub_750x550_199313.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Complejo arquitectónico que alberga la Secretaría de Cultura de la ciudad, el Archivo Histórico, la Biblioteca Centenario y salas de exposiciones. Es el núcleo administrativo y de programación cultural municipal.",
    descripcion_en: "An architectural complex that houses the city's Secretariat of Culture, the Historical Archive, the Centenario Library, and exhibition halls. It is the administrative and cultural programming hub of the municipality.",
    importancia: "Funciona como el cerebro de la política cultural pública de Cali. Desde aquí se planifican los grandes festivales, se apoyan a los artistas locais y se preserva la memoria histórica de la ciudad, garantizando el acceso democrático a la cultura.",
    importancia_en: "It functions as the brain of Cali's public cultural policy. From here, major festivals are planned, local artists are supported, and the city's historical memory is preserved, ensuring democratic access to culture.",
    datosHistoricos: "El edificio, de estilo brutalista, fue diseñado por el arquitecto Rogelio Salmona y es considerado una pieza importante de la arquitectura moderna colombiana. Su construcción se finalizó en la década de 1980.",
    datosHistoricos_en: "The building, in a brutalist style, was designed by architect Rogelio Salmona and is considered an important piece of modern Colombian architecture. Its construction was completed in the 1980s.",
    reconocimientos: [
      "Premio Nacional de Arquitectura (como parte de la obra de Salmona).",
      "Custodio del Archivo Histórico de Cali, con documentos que datan de la época de la colonia."
    ],
    reconocimientos_en: [
        "National Architecture Prize (as part of Salmona's work).",
        "Custodian of the Historical Archive of Cali, with documents dating back to the colonial era."
    ],
    datosCuriosos: [
      "Sus patios interiores y el uso del ladrillo y el agua son marcas registradas del arquitecto Rogelio Salmona, creando microclimas frescos en el interior.",
      "La Biblioteca Centenario fue una de las primeras bibliotecas públicas de la ciudad."
    ],
    datosCuriosos_en: [
        "Its interior patios and the use of brick and water are trademarks of architect Rogelio Salmona, creating cool microclimates inside.",
        "The Centenario Library was one of the first public libraries in the city."
    ]
  },
  {
    id: "s7",
    nombre: "La Topa Tolondra",
    nombre_en: "La Topa Tolondra",
    tipo: "Música en Vivo",
    tipo_en: "Live Music",
    lat: 3.4488,
    lng: -76.5398,
    rating: 4.8,
    visitas: 1100,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1545959720-333d6b38c227?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.latopatolondra.com/wp-content/uploads/2020/07/logo-topa-blanco-horiz.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Salsoteca icónica y 'templo' para los amantes de la salsa clásica y el baile. Famosa por su ambiente auténtico, su música en vivo y por ser un punto de encuentro para bailarines de talla mundial.",
    descripcion_en: "An iconic salsoteca and 'temple' for lovers of classic salsa and dancing. Famous for its authentic atmosphere, live music, and for being a meeting point for world-class dancers.",
    importancia: "Es un bastión de la cultura salsera de Cali, preservando la tradición del 'bailador' y el melómano. A diferencia de las discotecas comerciales, La Topa Tolondra es un espacio de resistencia cultural donde la salsa se vive como un arte y un lenguaje social.",
    importancia_en: "It is a bastion of Cali's salsa culture, preserving the tradition of the 'bailador' (dancer) and the music lover. Unlike commercial nightclubs, La Topa Tolondra is a space of cultural resistance where salsa is experienced as an art and a social language.",
    datosHistoricos: "Aunque ha tenido varias sedes, se ha mantenido como un referente de la salsa 'de golpe' o 'salsa brava' por más de una década, sobreviviendo a modas musicales y manteniendo viva la llama de la salsa clásica.",
    datosHistoricos_en: "Although it has had several locations, it has remained a benchmark for 'hard salsa' or 'salsa brava' for over a decade, surviving musical trends and keeping the flame of classic salsa alive.",
    reconocimientos: [
      "Considerada una de las mejores salsotecas del mundo por publicaciones especializadas.",
      "Visitada por leyendas de la salsa y los mejores bailarines del circuito internacional."
    ],
    reconocimientos_en: [
        "Considered one of the best salsa clubs in the world by specialized publications.",
        "Visited by salsa legends and the best dancers on the international circuit."
    ],
    datosCuriosos: [
      "Los lunes son de 'Cine y Salsa', donde se proyectan documentales y películas relacionadas con la cultura latina antes de que empiece el baile.",
      "Es conocida por su política de 'aquí se viene a bailar', con un público conocedor y respetuoso en la pista."
    ],
    datosCuriosos_en: [
        "Mondays are for 'Cinema and Salsa', where documentaries and films related to Latin culture are screened before the dancing begins.",
        "It is known for its 'people come here to dance' policy, with a knowledgeable and respectful crowd on the dance floor."
    ]
  },
   {
    id: "s8",
    nombre: "Gato de Tejada y sus Novias",
    nombre_en: "Tejada's Cat and his Girlfriends",
    tipo: "Escultura",
    tipo_en: "Sculpture",
    lat: 3.4501,
    lng: -76.545,
    rating: 4.7,
    visitas: 2100,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1563543663-125021287042?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.camaradecomerciodecali.com/wp-content/uploads/2021/12/Gato-del-rio-cali-1024x683.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Un parque-galería al aire libre a orillas del río Cali. La pieza central es la monumental escultura de bronce 'El Gato del Río' del artista Hernando Tejada, acompañada por una colección de esculturas de 'gatas' intervenidas por diversos artistas.",
    descripcion_en: "An open-air park-gallery on the banks of the Cali River. The centerpiece is the monumental bronze sculpture 'El Gato del Río' by artist Hernando Tejada, accompanied by a collection of 'cat' sculptures intervened by various artists.",
    importancia: "Este espacio ha democratizado el acceso al arte, convirtiéndose en uno de los puntos turísticos y de ocio más queridos de la ciudad. Fomenta la interacción lúdica con el arte y ha generado un fuerte sentido de pertenencia en la comunidad.",
    importancia_en: "This space has democratized access to art, becoming one of the most beloved tourist and leisure spots in the city. It encourages playful interaction with art and has generated a strong sense of belonging in the community.",
    datosHistoricos: "El Gato del Río fue donado a la ciudad en 1996. En 2006, para celebrar su décimo aniversario, se lanzó un concurso para crearle 'novias', lo que resultó en una colección de más de 15 gatas que se renueva periódicamente.",
    datosHistoricos_en: "El Gato del Río was donated to the city in 1996. In 2006, to celebrate its tenth anniversary, a contest was launched to create 'girlfriends' for it, resulting in a collection of more than 15 cats that is periodically renewed.",
    reconocimientos: [
        "Proyecto ganador de múltiples premios de embellecimiento urbano.",
        "Uno de los lugares más fotografiados y compartidos en redes sociales de Cali."
    ],
    reconocimientos_en: [
        "Winner of multiple urban beautification awards.",
        "One of the most photographed and shared places on social media in Cali."
    ],
    datosCuriosos: [
        "Cada 'gata' tiene un nombre y un concepto único desarrollado por su artista, desde la gata 'ceremonial' hasta la gata 'coqueta' o la 'vigilante'.",
        "El Gato original pesa tres toneladas y requirió un complejo operativo para su instalación a orillas del río."
    ],
    datosCuriosos_en: [
        "Each 'cat' has a unique name and concept developed by its artist, from the 'ceremonial' cat to the 'flirtatious' or 'watchful' cat.",
        "The original Cat weighs three tons and required a complex operation for its installation on the riverbank."
    ]
  },
  {
    id: "s9",
    nombre: "Plaza de Mercado Alameda",
    nombre_en: "Alameda Market Square",
    tipo: "Gastronomía",
    tipo_en: "Gastronomy",
    lat: 3.435,
    lng: -76.538,
    rating: 4.8,
    visitas: 2500,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://plazadelaalameda.com/wp-content/uploads/2021/11/logoweb-alameda-2.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Vibrante epicentro de la gastronomía del Pacífico colombiano. Famosa por su increíble variedad de frutas exóticas, hierbas medicinales, mariscos frescos y puestos de comida tradicional que son un deleite para los sentidos.",
    descripcion_en: "A vibrant epicenter of Colombian Pacific gastronomy. Famous for its incredible variety of exotic fruits, medicinal herbs, fresh seafood, and traditional food stalls that are a delight to the senses.",
    importancia: "Es un museo vivo de la cocina vallecaucana y del Pacífico. Preserva recetas y tradiciones culinarias, y es un punto de encuentro social donde converge la diversidad cultural de la región. Es fundamental para la seguridad alimentaria y la economía local.",
    importancia_en: "It is a living museum of Valle del Cauca and Pacific cuisine. It preserves recipes and culinary traditions, and is a social meeting point where the cultural diversity of the region converges. It is essential for food security and the local economy.",
    datosHistoricos: "Fundada en 1951, la Alameda ha sido la despensa principal de Cali por más de 70 años. Su estructura ha sido remodelada, pero ha conservado su espíritu popular y su rol como centro de abastos y cultura.",
    datosHistoricos_en: "Founded in 1951, Alameda has been the main pantry of Cali for over 70 years. Its structure has been remodeled, but it has preserved its popular spirit and its role as a supply and cultural center.",
    reconocimientos: ["Destacada en documentales gastronómicos de Netflix y la BBC.", "Parada obligatoria en tours culinarios internacionais."],
    reconocimientos_en: ["Featured in gastronomic documentaries on Netflix and the BBC.", "A mandatory stop on international culinary tours."],
    datosCuriosos: ["Puedes encontrar frutas amazónicas raras como el arazá o el copoazú.", "El 'champús', la 'lulada' y las empanadas de cambray son preparaciones legendarias que no te puedes perder."],
    datosCuriosos_en: ["You can find rare Amazonian fruits like arazá or copoazú.", "The 'champús', 'lulada', and 'empanadas de cambray' are legendary preparations that you can't miss."]
  },
  {
    id: "s10",
    nombre: "Biblioteca Departamental Jorge Garcés Borrero",
    nombre_en: "Jorge Garcés Borrero Departmental Library",
    tipo: "Biblioteca",
    tipo_en: "Library",
    lat: 3.447,
    lng: -76.543,
    rating: 4.6,
    visitas: 1300,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.bibliovalle.gov.co/images/logo-bibliovalle.svg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "El principal centro de conocimiento y lectura del Valle del Cauca. Un moderno complejo que ofrece salas de lectura, hemeroteca, archivo fotográfico, auditorios y una activa agenda cultural para todas las edades.",
    descripcion_en: "The main center for knowledge and reading in Valle del Cauca. A modern complex that offers reading rooms, a newspaper library, a photographic archive, auditoriums, and an active cultural agenda for all ages.",
    importancia: "Democratiza el acceso a la información, el conocimiento y la cultura. Es un espacio público vital que fomenta la lectura, la investigación y el encuentro ciudadano, contribuyendo a la formación de una sociedad más crítica e informada.",
    importancia_en: "It democratizes access to information, knowledge, and culture. It is a vital public space that promotes reading, research, and citizen encounters, contributing to the formation of a more critical and informed society.",
    datosHistoricos: "Inaugurada en 1953, es una de las bibliotecas más importantes del país. Su edificio es un referente de la arquitectura moderna en Cali y ha sido un faro cultural para la región por décadas.",
    datosHistoricos_en: "Inaugurated in 1953, it is one of the most important libraries in the country. Its building is a benchmark of modern architecture in Cali and has been a cultural beacon for the region for decades.",
    reconocimientos: ["Parte de la Red Nacional de Bibliotecas Públicas de Colombia.", "Sede de la Feria Internacional del Libro de Cali."],
    reconocimientos_en: ["Part of the National Network of Public Libraries of Colombia.", "Venue of the Cali International Book Fair."],
    datosCuriosos: ["Alberga el Archivo Fotográfico y Fílmico del Valle del Cauca, un tesoro visual de la historia regional.", "Su sala para invidentes fue pionera en el país en ofrecer servicios de lectura accesible."],
    datosCuriosos_en: ["It houses the Photographic and Film Archive of Valle del Cauca, a visual treasure of regional history.", "Its room for the blind was a pioneer in the country in offering accessible reading services."]
  },
  {
    id: "s11",
    nombre: "Parque Artesanal Loma de la Cruz",
    nombre_en: "Loma de la Cruz Artisanal Park",
    tipo: "Artesanías",
    tipo_en: "Crafts",
    lat: 3.442,
    lng: -76.546,
    rating: 4.5,
    visitas: 1950,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1459908676235-d5f02a50184b?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.cali.gov.co/vivienda/info/principal/media/pub/thumbs/thpub_750x550_232356.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Parque al aire libre y mirador donde la comunidad artesanal de Cali exhibe y vende sus creaciones. Un lugar bohemio con una oferta variada de joyería, marroquinería, textiles y mucho más.",
    descripcion_en: "An open-air park and viewpoint where Cali's artisan community exhibits and sells its creations. A bohemian place with a varied offer of jewelry, leather goods, textiles, and much more.",
    importancia: "Es la principal vitrina para los artesanos locais y una plataforma para la preservación de oficios tradicionales. Fomenta la economía creativa y ofrece un espacio cultural abierto, con frecuentes presentaciones de cuenteros y músicos.",
    importancia_en: "It is the main showcase for local artisans and a platform for the preservation of traditional crafts. It promotes the creative economy and offers an open cultural space, with frequent performances by storytellers and musicians.",
    datosHistoricos: "Desde la década de 1980, la Loma de la Cruz ha sido un punto de encuentro espontáneo para artesanos. Fue formalmente recuperado y adecuado como parque artesanal en los años 90, consolidándose como un referente cultural.",
    datosHistoricos_en: "Since the 1980s, Loma de la Cruz has been a spontaneous meeting point for artisans. It was formally recovered and adapted as an artisanal park in the 1990s, establishing itself as a cultural reference.",
    reconocimientos: ["Declarado Bien de Interés Cultural y Turístico de Cali.", "Escenario tradicional de los 'Viernes de la Narración Oral'."],
    reconocimientos_en: ["Declared an Asset of Cultural and Tourist Interest of Cali.", "Traditional stage for 'Oral Narration Fridays'."],
    datosCuriosos: ["Al atardecer, el parque se transforma en un teatro al aire libre donde los 'cuenteros' (narradores orales) cautivan a cientos de personas con sus historias.", "Desde la parte alta del parque se tiene una vista privilegiada del oeste de Cali."],
    datosCuriosos_en: ["At dusk, the park transforms into an open-air theater where 'cuenteros' (oral storytellers) captivate hundreds of people with their stories.", "From the upper part of the park, you have a privileged view of western Cali."]
  },
  {
    id: "s12",
    nombre: "Museo Arqueológico MUSA La Merced",
    nombre_en: "MUSA La Merced Archaeological Museum",
    tipo: "Museo",
    tipo_en: "Museum",
    lat: 3.452,
    lng: -76.535,
    rating: 4.7,
    visitas: 850,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1590059954202-b2d992015df3?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.banrepcultural.org/sites/default/files/styles/medium/public/p-museo-arqueologico-la-merced-cali.jpg?itok=8y95Q0yW",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Ubicado en el complejo religioso donde se fundó la ciudad, este museo alberga una valiosa colección de cerámica y artefactos de las culturas precolombinas que habitaron el suroccidente colombiano, principalmente la cultura Calima.",
    descripcion_en: "Located in the religious complex where the city was founded, this museum houses a valuable collection of pottery and artifacts from the pre-Columbian cultures that inhabited southwestern Colombia, mainly the Calima culture.",
    importancia: "Ofrece una conexión directa con el pasado prehispánico de la región, preservando y difundiendo el patrimonio arqueológico del Valle del Cauca. Es un espacio fundamental para entender las raíces indígenas de la sociedad actual.",
    importancia_en: "It offers a direct connection to the region's pre-Hispanic past, preserving and disseminating the archaeological heritage of Valle del Cauca. It is a fundamental space for understanding the indigenous roots of today's society.",
    datosHistoricos: "El museo se encuentra en el Complejo Religioso de La Merced, cuya capilla es la construcción más antigua de Cali. En este lugar se ofició la misa de fundación de la ciudad el 25 de julio de 1536.",
    datosHistoricos_en: "The museum is located in the La Merced Religious Complex, whose chapel is the oldest building in Cali. The founding mass of the city was held here on July 25, 1536.",
    reconocimientos: ["La colección es parte de la red de Museos del Banco de la República.", "El complejo religioso es un Monumento Nacional de Colombia."],
    reconocimientos_en: ["The collection is part of the network of Museums of the Bank of the Republic.", "The religious complex is a National Monument of Colombia."],
    datosCuriosos: ["Visitar el museo es también visitar el punto exacto donde nació Cali.", "Además de la cerámica, el museo exhibe herramientas y ornamentos de oro y tumbaga de las culturas precolombinas."],
    datosCuriosos_en: ["Visiting the museum is also visiting the exact spot where Cali was born.", "In addition to pottery, the museum exhibits tools and ornaments of gold and tumbaga from pre-Columbian cultures."]
  },
  {
    id: "s13",
    nombre: "La Madriguera del Conejo",
    nombre_en: "The Rabbit's Warren",
    tipo: "Librería",
    tipo_en: "Bookstore",
    lat: 3.443,
    lng: -76.542,
    rating: 4.9,
    visitas: 600,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://pbs.twimg.com/profile_images/1118166538964799488/v-y1S2z1_400x400.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Acogedora librería independiente y café cultural en el corazón del barrio San Antonio. Famosa por su exquisita curaduría de literatura, poesía, ensayo y novela gráfica, y por su ambiente que invita a la lectura y la conversación.",
    descripcion_en: "A cozy independent bookstore and cultural café in the heart of the San Antonio neighborhood. Famous for its exquisite curation of literature, poetry, essays, and graphic novels, and for its atmosphere that invites reading and conversation.",
    importancia: "Es un bastión de la cultura literaria independiente. Promueve editoriales y autores emergentes, y organiza clubes de lectura, talleres y lanzamientos de libros, creando una comunidad vibrante en torno a la palabra escrita.",
    importancia_en: "It is a bastion of independent literary culture. It promotes emerging publishers and authors, and organizes book clubs, workshops, and book launches, creating a vibrant community around the written word.",
    datosHistoricos: "Nacida del sueño de un grupo de amantes de la literatura, se ha consolidado como un referente cultural en Cali, resistiendo a las grandes cadenas y apostando por una experiencia de librería más personal y comunitaria.",
    datosHistoricos_en: "Born from the dream of a group of literature lovers, it has established itself as a cultural benchmark in Cali, resisting large chains and opting for a more personal and community-oriented bookstore experience.",
    reconocimientos: ["Reconocida en medios locais como una de las mejores librerías independientes del país.", "Punto de encuentro para escritores y poetas de la ciudad."],
    reconocimientos_en: ["Recognized in local media as one of the best independent bookstores in the country.", "A meeting point for writers and poets of the city."],
    datosCuriosos: ["Su nombre es un homenaje a 'Alicia en el País de las Maravillas', invitando a los visitantes a 'caer' en un mundo de historias.", "Su café es famoso por servir productos locais de alta calidad."],
    datosCuriosos_en: ["Its name is a tribute to 'Alice in Wonderland', inviting visitors to 'fall' into a world of stories.", "Its café is famous for serving high-quality local products."]
  },
  {
    id: "s14",
    nombre: "Teatro La Máscara",
    nombre_en: "La Máscara Theater",
    tipo: "Teatro Experimental",
    tipo_en: "Experimental Theater",
    lat: 3.444,
    lng: -76.541,
    rating: 4.8,
    visitas: 500,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1507924535824-1b89c4387ff7?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://static.wixstatic.com/media/a90326_06d87e0b57e74296996328638b99d553~mv2.png/v1/fill/w_280,h_278,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/LOGO%20PNG_edited.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Espacio fundamental para el teatro independiente y de vanguardia en Cali. Se enfoca en la dramaturgia contemporánea, la experimentación escénica y la formación de nuevos públicos y artistas.",
    descripcion_en: "A fundamental space for independent and avant-garde theater in Cali. It focuses on contemporary dramaturgy, scenic experimentation, and the formation of new audiences and artists.",
    importancia: "Es un semillero de talento y un laboratorio para la creación teatral no convencional. Contribuye a la diversidad de la oferta cultural de la ciudad, ofreciendo una alternativa a los circuitos comerciales y fomentando el pensamiento crítico.",
    importancia_en: "It is a talent incubator and a laboratory for unconventional theatrical creation. It contributes to the diversity of the city's cultural offerings, providing an alternative to commercial circuits and promoting critical thinking.",
    datosHistoricos: "Fundado en 1973, es uno de los grupos de teatro más antiguos y respetados de Cali. Ha sido un espacio de resistencia cultural y ha mantenido una programación ininterrumpida por décadas.",
    datosHistoricos_en: "Founded in 1973, it is one of the oldest and most respected theater groups in Cali. It has been a space of cultural resistance and has maintained an uninterrupted program for decades.",
    reconocimientos: ["Ganador de múltiples becas de creación del Ministerio de Cultura.", "Sede del Festival de Teatro Alternativo de Cali."],
    reconocimientos_en: ["Winner of multiple creation grants from the Ministry of Culture.", "Venue of the Cali Alternative Theater Festival."],
    datosCuriosos: ["Su sala, pequeña e íntima, permite una conexión muy cercana entre los actores y el público.", "Además de obras de teatro, organizan talleres de escritura dramática y actuación."],
    datosCuriosos_en: ["Its small and intimate room allows for a very close connection between the actors and the audience.", "In addition to plays, they organize workshops on dramatic writing and acting."]
  },
  {
    id: "s15",
    nombre: "Museo del Oro Calima",
    nombre_en: "Calima Gold Museum",
    tipo: "Museo",
    tipo_en: "Museum",
    lat: 3.453,
    lng: -76.534,
    rating: 4.9,
    visitas: 900,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1620404097492-3630a91176b6?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.banrepcultural.org/sites/default/files/styles/medium/public/p-museo-del-oro-calima-cali.jpg?itok=fU3vY4r3",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Parte de la red de museos del Banco de la República, este espacio exhibe una deslumbrante colección de orfebrería, cerámica y líticos de la cultura Calima, que habitó la región antes de la llegada de los españoles.",
    descripcion_en: "Part of the Bank of the Republic's museum network, this space exhibits a dazzling collection of goldsmithing, pottery, and lithics from the Calima culture, which inhabited the region before the arrival of the Spanish.",
    importancia: "Preserva y difunde el legado de las culturas originarias del Valle del Cauca. Es una ventana invaluable al pasado prehispánico que permite comprender la riqueza simbólica, tecnológica y social de estas civilizaciones.",
    importancia_en: "It preserves and disseminates the legacy of the original cultures of Valle del Cauca. It is an invaluable window into the pre-Hispanic past that allows for an understanding of the symbolic, technological, and social richness of these civilizations.",
    datosHistoricos: "La colección del museo es el resultado de décadas de investigación arqueológica en la región del Calima. El museo fue renovado completamente en los años 90 para ofrecer una experiencia museográfica moderna.",
    datosHistoricos_en: "The museum's collection is the result of decades of archaeological research in the Calima region. The museum was completely renovated in the 1990s to offer a modern museographic experience.",
    reconocimientos: ["Considerada una de las colecciones de orfebrería Calima más completas del mundo.", "Entrada gratuita permanente como política del Banco de la República."],
    reconocimientos_en: ["Considered one of the most complete collections of Calima goldsmithing in the world.", "Permanent free admission as a policy of the Bank of the Republic."],
    datosCuriosos: ["Muchas de las piezas de oro no eran moneda, sino objetos ceremoniales y de estatus para los caciques y chamanes.", "El museo explica las técnicas avanzadas de metalurgia que dominaban estas culturas, como la tumbaga y la cera perdida."],
    datosCuriosos_en: ["Many of the gold pieces were not currency, but ceremonial and status objects for chiefs and shamans.", "The museum explains the advanced metallurgy techniques that these cultures mastered, such as tumbaga and lost-wax casting."]
  },
  {
    id: "s16",
    nombre: "Zoológico de Cali",
    nombre_en: "Cali Zoo",
    tipo: "Parque Temático",
    tipo_en: "Theme Park",
    lat: 3.441,
    lng: -76.559,
    rating: 4.8,
    visitas: 3200,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1534567176735-8463641bd19b?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.zoologicodecali.com.co/wp-content/uploads/2021/11/zoo-logo-dark.svg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Considerado uno de los mejores zoológicos de América Latina, es un centro de conservación, investigación y educación ambiental. Alberga una impresionante colección de fauna nativa y exótica en hábitats que recrean sus entornos naturais.",
    descripcion_en: "Considered one of the best zoos in Latin America, it is a center for conservation, research, and environmental education. It houses an impressive collection of native and exotic fauna in habitats that recreate their natural environments.",
    importancia: "Más que un lugar de exhibición, es un actor clave en la conservación de especies amenazadas como el oso de anteojos y el cóndor de los Andes. Su labor educativa genera conciencia ambiental en miles de visitantes cada año, fortaleciendo la cultura del cuidado por la biodiversidad.",
    importancia_en: "More than just an exhibition site, it is a key player in the conservation of threatened species such as the spectacled bear and the Andean condor. Its educational work raises environmental awareness in thousands of visitors each year, strengthening the culture of care for biodiversity.",
    datosHistoricos: "Fundado en 1969, ha pasado por una profunda transformación, pasando de un modelo de exhibición tradicional a un moderno bioparque enfocado en el bienestar animal y la conservación.",
    datosHistoricos_en: "Founded in 1969, it has undergone a profound transformation, moving from a traditional exhibition model to a modern bio-park focused on animal welfare and conservation.",
    reconocimientos: ["Acreditado por la Asociación Latinoamericana de Parques Zoológicos y Acuarios (ALPZA).", "Recibió el premio 'Travellers' Choice' de TripAdvisor por varios años consecutivos."],
    reconocimientos_en: ["Accredited by the Latin American Association of Zoological Parks and Aquariums (ALPZA).", "Received the TripAdvisor 'Travellers' Choice' award for several consecutive years."],
    datosCuriosos: ["El mariposario, un auditorio al aire libre y el hormiguero gigante son algunas de sus atracciones más populares.", "Ofrecen recorridos nocturnos para descubrir el comportamiento de los animales después del atardecer."],
    datosCuriosos_en: ["The butterfly garden, an open-air auditorium, and the giant anthill are some of its most popular attractions.", "They offer night tours to discover the behavior of animals after sunset."]
  },
  {
    id: "s17",
    nombre: "Cristo Rey",
    nombre_en: "Christ the King",
    tipo: "Monumento",
    tipo_en: "Monument",
    lat: 3.428,
    lng: -76.571,
    rating: 4.7,
    visitas: 2800,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1596726629905-244e4b2a3a0e?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Cristo_Rey_Cali_2016_-_01.jpg/800px-Cristo_Rey_Cali_2016_-_01.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Monumental estatua de Cristo de 26 metros de altura, ubicada en el Cerro de los Cristales. Ofrece una vista panorámica de 360 grados de Cali y es un importante lugar de peregrinación y turismo.",
    descripcion_en: "A monumental 26-meter-high statue of Christ, located on the Cerro de los Cristales. It offers a 360-degree panoramic view of Cali and is an important place of pilgrimage and tourism.",
    importancia: "Es un ícono de la identidad caleña y un símbolo de fe para muchos. El espacio que lo rodea se ha convertido en un parque para la reflexión y el esparcimiento, uniendo lo espiritual con el disfrute del paisaje natural de los Farallones de Cali.",
    importancia_en: "It is an icon of Cali's identity and a symbol of faith for many. The surrounding space has become a park for reflection and recreation, uniting the spiritual with the enjoyment of the natural landscape of the Farallones de Cali.",
    datosHistoricos: "La estatua fue inaugurada en 1953 en conmemoración de los cincuenta años del fin de la Guerra de los Mil Días. Fue construida por el escultor italiano Alideo Tazzioli.",
    datosHistoricos_en: "The statue was inaugurated in 1953 to commemorate the fiftieth anniversary of the end of the Thousand Days' War. It was built by the Italian sculptor Alideo Tazzioli.",
    reconocimientos: ["Parte del corredor turístico de los cerros tutelares de Cali.", "Punto final de una tradicional peregrinación durante la Semana Santa."],
    reconocimientos_en: ["Part of the tourist corridor of the guardian hills of Cali.", "The final point of a traditional pilgrimage during Holy Week."],
    datosCuriosos: ["Es más alto que el famoso Cristo Redentor de Río de Janeiro si se cuenta su pedestal de 5 metros.", "En días despejados, la vista desde el monumento alcanza hasta el río Cauca."],
    datosCuriosos_en: ["It is taller than the famous Christ the Redeemer in Rio de Janeiro if its 5-meter pedestal is included.", "On clear days, the view from the monument reaches the Cauca River."]
  },
  {
    id: "s18",
    nombre: "Parque del Perro",
    nombre_en: "Dog Park",
    tipo: "Zona Gastronómica",
    tipo_en: "Gastronomic Zone",
    lat: 3.441,
    lng: -76.541,
    rating: 4.6,
    visitas: 2200,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://imagenes.eltiempo.com/files/image_1200_600/uploads/2021/08/21/6121403c9d72c.jpeg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Corazón del barrio San Fernando, este parque y sus alrededores conforman una de las zonas gastronómicas y de vida nocturna más vibrantes de Cali. Ofrece una enorme variedad de restaurantes, cafés y bares para todos los gustos.",
    descripcion_en: "The heart of the San Fernando neighborhood, this park and its surroundings form one of the most vibrant gastronomic and nightlife areas in Cali. It offers a huge variety of restaurants, cafes, and bars for all tastes.",
    importancia: "Es un punto de encuentro social intergeneracional. Funciona como un termómetro de las tendencias gastronómicas y de ocio en la ciudad, y es un espacio clave para la economía creativa y el emprendimiento local.",
    importancia_en: "It is an intergenerational social meeting point. It functions as a thermometer of gastronomic and leisure trends in the city, and is a key space for the creative economy and local entrepreneurship.",
    datosHistoricos: "El parque debe su nombre a una estatua de bronce de un perro llamado 'Teddy', colocada en la década de 1950 en honor a la lealtad. El área circundante creció orgánicamente hasta convertirse en el distrito gastronómico que es hoy.",
    datosHistoricos_en: "The park owes its name to a bronze statue of a dog named 'Teddy', placed in the 1950s in honor of loyalty. The surrounding area grew organically to become the gastronomic district it is today.",
    reconocimientos: ["Distrito de Interés Turístico de Cali.", "Ha sido objeto de múltiples proyectos de renovación para mejorar su espacio público."],
    reconocimientos_en: ["Tourist Interest District of Cali.", "It has been the subject of multiple renovation projects to improve its public space."],
    datosCuriosos: ["Aunque se llama 'Parque del Perro', la estatua original fue robada y la actual es una réplica.", "Los fines de semana, el parque se llena de familias, deportistas y, por supuesto, muchas mascotas."],
    datosCuriosos_en: ["Although it is called 'Dog Park', the original statue was stolen and the current one is a replica.", "On weekends, the park is filled with families, athletes, and, of course, many pets."]
  },
  {
    id: "s19",
    nombre: "Siloé es Arte y Tour",
    nombre_en: "Siloé is Art and Tour",
    tipo: "Muralismo",
    tipo_en: "Muralism",
    lat: 3.428,
    lng: -76.555,
    rating: 4.9,
    visitas: 1500,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1561295982-b7696497f225?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Estaci%C3%B3n_Tierra_Blanca_del_Mio_Cable%2C_Cali.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Iniciativa de turismo comunitario en el barrio Siloé que ha transformado la ladera a través del arte. El recorrido en el sistema de teleférico MIO Cable se complementa con un tour a pie por coloridos murales que narran la historia y la resiliencia del barrio.",
    descripcion_en: "A community tourism initiative in the Siloé neighborhood that has transformed the hillside through art. The tour on the MIO Cable cable car system is complemented by a walking tour of colorful murals that narrate the history and resilience of the neighborhood.",
    importancia: "Es un poderoso ejemplo de cómo el arte y la cultura pueden generar transformación social, cambiar narrativas estigmatizantes y crear oportunidades económicas. Fortalece el orgullo comunitario y construye puentes entre diferentes sectores de la ciudad.",
    importancia_en: "It is a powerful example of how art and culture can generate social transformation, change stigmatizing narratives, and create economic opportunities. It strengthens community pride and builds bridges between different sectors of the city.",
    datosHistoricos: "Siloé, uno de los barrios fundacionales de Cali, ha tenido una historia compleja. En la última década, iniciativas artísticas y la llegada del MIO Cable (2015) han impulsado un renacimiento cultural y turístico liderado por la propia comunidad.",
    datosHistoricos_en: "Siloé, one of the founding neighborhoods of Cali, has had a complex history. In the last decade, artistic initiatives and the arrival of the MIO Cable (2015) have spurred a cultural and tourist revival led by the community itself.",
    reconocimientos: ["Ganador de premios de innovación social y turismo comunitario.", "Destacado en medios internacionais como The Guardian y National Geographic."],
    reconocimientos_en: ["Winner of social innovation and community tourism awards.", "Featured in international media such as The Guardian and National Geographic."],
    datosCuriosos: ["Muchos de los murales fueron pintados por los propios habitantes del barrio, incluyendo niños y jóvenes.", "Desde las estaciones del MIO Cable se obtienen algunas de las vistas más impresionantes de Cali."],
    datosCuriosos_en: ["Many of the murals were painted by the residents of the neighborhood themselves, including children and young people.", "From the MIO Cable stations, you can get some of the most impressive views of Cali."]
  },
  {
    id: "s20",
    nombre: "Ecoparque Río Pance",
    nombre_en: "Pance River Ecopark",
    tipo: "Parque Natural",
    tipo_en: "Natural Park",
    lat: 3.351,
    lng: -76.590,
    rating: 4.7,
    visitas: 3500,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.cali.gov.co/dagma/info/principal/media/galeria116/rio_pance%20(1).JPG",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Principal destino de naturaleza y recreación para los caleños. Este parque protege la cuenca del río Pance, cuyas aguas cristalinas y frías son el lugar perfecto para el tradicional 'paseo de olla' y el contacto con la naturaleza.",
    descripcion_en: "The main nature and recreation destination for Cali residents. This park protects the Pance River basin, whose crystal-clear and cold waters are the perfect place for the traditional 'paseo de olla' (pot outing) and contact with nature.",
    importancia: "Es parte fundamental de la cultura caleña. El 'ir a Pance' es un plan social arraigado que fortalece los lazos familiares y de amistad. El parque también cumple una función vital de educación ambiental y es la puerta de entrada al Parque Nacional Natural Farallones de Cali.",
    importancia_en: "It is a fundamental part of Cali's culture. 'Going to Pance' is a deep-rooted social plan that strengthens family and friendship ties. The park also fulfills a vital environmental education function and is the gateway to the Farallones de Cali National Natural Park.",
    datosHistoricos: "El río Pance ha sido el balneario natural de Cali por generaciones. La creación del Ecoparque en los años 90 buscó organizar la actividad turística para proteger el frágil ecosistema de la cuenca.",
    datosHistoricos_en: "The Pance River has been the natural bathing spot for Cali for generations. The creation of the Ecopark in the 1990s sought to organize tourist activity to protect the fragile ecosystem of the basin.",
    reconocimientos: ["Área de Importancia para la Conservación de las Aves (AICA).", "Patrimonio Ambiental y Cultural de Santiago de Cali."],
    reconocimientos_en: ["Important Bird and Biodiversity Area (IBA).", "Environmental and Cultural Heritage of Santiago de Cali."],
    datosCuriosos: ["El 'paseo de olla' es una tradición colombiana que consiste en llevar una olla grande para cocinar un sancocho a la orilla del río.", "El agua del río Pance nace en los Farallones de Cali, a más de 4.000 metros de altura."],
    datosCuriosos_en: ["The 'paseo de olla' is a Colombian tradition that consists of bringing a large pot to cook a sancocho on the riverbank.", "The water of the Pance River originates in the Farallones de Cali, at an altitude of more than 4,000 meters."]
  },
  {
    id: "s21",
    nombre: "Plazoleta Jairo Varela",
    nombre_en: "Jairo Varela Square",
    tipo: "Música",
    tipo_en: "Music",
    lat: 3.454,
    lng: -76.535,
    rating: 4.6,
    visitas: 1700,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.eltiempo.com/files/image_640_428/uploads/2021/08/13/611681a07d391.jpeg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Espacio público dedicado al maestro Jairo Varela, fundador del icónico Grupo Niche. Su principal atractivo es el monumento sonoro 'Niche, el Ave del Río', una enorme trompeta que emite canciones del grupo a ciertas horas del día.",
    descripcion_en: "A public space dedicated to maestro Jairo Varela, founder of the iconic Grupo Niche. Its main attraction is the sound monument 'Niche, the River Bird', a huge trumpet that plays songs by the group at certain times of the day.",
    importancia: "Es un homenaje permanente al legado de Grupo Niche y a la salsa como pilar de la identidad caleña. La plazoleta es un lugar de encuentro, celebración y orgullo, donde la música se integra al paisaje urbano de una forma única.",
    importancia_en: "It is a permanent tribute to the legacy of Grupo Niche and to salsa as a pillar of Cali's identity. The square is a place of meeting, celebration, and pride, where music is integrated into the urban landscape in a unique way.",
    datosHistoricos: "La plazoleta fue inaugurada en 2013 como parte del complejo del Centro Cultural de Cali. Se convirtió rápidamente en un punto de referencia para locales y turistas, inmortalizando la música de Jairo Varela.",
    datosHistoricos_en: "The square was inaugurated in 2013 as part of the Cali Cultural Center complex. It quickly became a landmark for locals and tourists, immortalizing the music of Jairo Varela.",
    reconocimientos: ["Premio de Diseño Urbano en la Bienal de Arquitectura.", "Parada obligatoria para cualquier amante de la salsa que visite Cali."],
    reconocimientos_en: ["Urban Design Award at the Architecture Biennial.", "A mandatory stop for any salsa lover visiting Cali."],
    datosCuriosos: ["La estructura del monumento tiene grabadas las partituras de la famosa canción 'Cali Pachanguero'.", "Además de la música, la plazoleta acoge ferias de emprendimiento, conciertos y exposiciones temporales."],
    datosCuriosos_en: ["The structure of the monument has the sheet music of the famous song 'Cali Pachanguero' engraved on it.", "In addition to music, the square hosts entrepreneurship fairs, concerts, and temporary exhibitions."]
  },
  {
    id: "s22",
    nombre: "Teatro Esquina Latina",
    nombre_en: "Esquina Latina Theater",
    tipo: "Teatro Comunitario",
    tipo_en: "Community Theater",
    lat: 3.421,
    lng: -76.536,
    rating: 4.9,
    visitas: 450,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://esquinalatina.org/wp-content/uploads/2018/10/logo.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Agrupación teatral con un profundo enfoque social, dedicada a la creación artística con jóvenes de sectores populares. Sus obras, de gran calidad estética, abordan temáticas sociais relevantes para la comunidad.",
    descripcion_en: "A theater group with a deep social focus, dedicated to artistic creation with young people from popular sectors. Their works, of great aesthetic quality, address social issues relevant to the community.",
    importancia: "Utiliza el teatro como una herramienta de transformación social, ofreciendo a los jóvenes alternativas de vida y un canal para expresar sus realidades. Su trabajo demuestra el poder del arte para construir paz y fortalecer el tejido social desde la base.",
    importancia_en: "It uses theater as a tool for social transformation, offering young people life alternatives and a channel to express their realities. Their work demonstrates the power of art to build peace and strengthen the social fabric from the ground up.",
    datosHistoricos: "Fundado en 1975, el Teatro Esquina Latina ha desarrollado una metodología única llamada 'Creación Colectiva', donde las obras surgen de procesos de investigación y laboratorio con la propia comunidad.",
    datosHistoricos_en: "Founded in 1975, Teatro Esquina Latina has developed a unique methodology called 'Collective Creation', where plays emerge from research and laboratory processes with the community itself.",
    reconocimientos: ["Premio Nacional de Cultura por su labor con jóvenes.", "Invitados a festivales de teatro en Europa y América Latina."],
    reconocimientos_en: ["National Culture Prize for its work with young people.", "Invited to theater festivals in Europe and Latin America."],
    datosCuriosos: ["Muchos de los actores que empezaron en sus talleres se han convertido en profesionales de las artes escénicas.", "El nombre 'Esquina Latina' refleja su ubicación en una esquina del sur de Cali y su vocación latinoamericanista."],
    datosCuriosos_en: ["Many of the actors who started in their workshops have become professionals in the performing arts.", "The name 'Esquina Latina' (Latin Corner) reflects its location on a corner in southern Cali and its Latin Americanist vocation."]
  },
  {
    id: "s23",
    nombre: "Casa Obeso Mejía",
    nombre_en: "Obeso Mejía House",
    tipo: "Casa Museo",
    tipo_en: "House Museum",
    lat: 3.446,
    lng: -76.555,
    rating: 4.7,
    visitas: 650,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.museolatertulia.com/wp-content/uploads/2021/08/logo-casa-obeso.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Una hermosa casona de estilo colonial que funciona como una extensión del Museo La Tertulia. Alberga exposiciones de arte, diseño y artes aplicadas en un ambiente íntimo y rodeado de jardines.",
    descripcion_en: "A beautiful colonial-style house that functions as an extension of the La Tertulia Museum. It hosts exhibitions of art, design, and applied arts in an intimate atmosphere surrounded by gardens.",
    importancia: "Crea un diálogo entre el arte y la arquitectura histórica, ofreciendo una experiencia museística diferente. Es un espacio que conecta la tradición con las tendencias contemporáneas del diseño y las artes decorativas.",
    importancia_en: "It creates a dialogue between art and historical architecture, offering a different museum experience. It is a space that connects tradition with contemporary trends in design and decorative arts.",
    datosHistoricos: "La casa fue construida en la década de 1940 y fue un importante centro de la vida social y cultural de Cali. Fue donada al Museo La Tertulia para ampliar su oferta expositiva y cultural.",
    datosHistoricos_en: "The house was built in the 1940s and was an important center of social and cultural life in Cali. It was donated to the La Tertulia Museum to expand its exhibition and cultural offerings.",
    reconocimientos: ["Declarada Bien de Interés Cultural del ámbito Nacional.", "Sus jardines son considerados un pequeño pulmón verde en el oeste de Cali."],
    reconocimientos_en: ["Declared an Asset of National Cultural Interest.", "Its gardens are considered a small green lung in western Cali."],
    datosCuriosos: ["La casa conserva gran parte de su mobiliario y acabados originales, transportando al visitante a otra época.", "A menudo es sede de ferias de diseño independiente y mercados de arte de pequeño formato."],
    datosCuriosos_en: ["The house preserves much of its original furniture and finishes, transporting the visitor to another era.", "It often hosts independent design fairs and small-format art markets."]
  },
  {
    id: "s24",
    nombre: "Orquideorama Enrique Pérez Arbeláez",
    nombre_en: "Enrique Pérez Arbeláez Orchid Garden",
    tipo: "Jardín Botánico",
    tipo_en: "Botanical Garden",
    lat: 3.442,
    lng: -76.558,
    rating: 4.8,
    visitas: 1600,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1566634570020-0c48e8942b0c?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://jardinbotanicodecali.com/wp-content/uploads/2021/04/Logo-JBC-Color.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Espectacular estructura arquitectónica de madera rodeada de naturaleza, que alberga la colección nacional de orquídeas. Es parte del Jardín Botánico de Cali y un centro para la educación y conservación ambiental.",
    descripcion_en: "A spectacular wooden architectural structure surrounded by nature, which houses the national orchid collection. It is part of the Cali Botanical Garden and a center for environmental education and conservation.",
    importancia: "Preserva la flor nacional de Colombia y la inmensa biodiversidad de orquídeas del país. Es un espacio que fusiona arquitectura, ciencia y naturaleza, fomentando la conciencia ambiental y el orgullo por el patrimonio natural.",
    importancia_en: "It preserves the national flower of Colombia and the immense biodiversity of orchids in the country. It is a space that merges architecture, science, and nature, promoting environmental awareness and pride in the natural heritage.",
    datosHistoricos: "Inaugurado en 2007, su diseño modular de 'árboles' hexagonales de madera es una proeza de la arquitectura orgánica, inspirado en la naturaleza que busca proteger. Se nombra en honor a un célebre botánico colombiano.",
    datosHistoricos_en: "Inaugurated in 2007, its modular design of hexagonal wooden 'trees' is a feat of organic architecture, inspired by the nature it seeks to protect. It is named in honor of a famous Colombian botanist.",
    reconocimientos: ["Sede de la Exposición Nacional de Orquídeas de Cali.", "Premio Nacional de Arquitectura por su diseño innovador y sostenible."],
    reconocimientos_en: ["Venue of the National Orchid Exhibition of Cali.", "National Architecture Prize for its innovative and sustainable design."],
    datosCuriosos: ["La estructura no solo es bella, sino funcional: recoge agua de lluvia y crea un microclima ideal para las orquídeas.", "Alberga especies de orquídeas diminutas, de apenas unos milímetros de tamaño."],
    datosCuriosos_en: ["The structure is not only beautiful but also functional: it collects rainwater and creates an ideal microclimate for the orchids.", "It houses tiny orchid species, just a few millimeters in size."]
  },
  {
    id: "s25",
    nombre: "Universidad del Valle - Campus Meléndez",
    nombre_en: "Universidad del Valle - Meléndez Campus",
    tipo: "Universidad",
    tipo_en: "University",
    lat: 3.373,
    lng: -76.531,
    rating: 4.7,
    visitas: 4000,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/LogoUV-color.svg/2560px-LogoUV-color.svg.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "El campus principal de la universidad pública más importante del suroccidente colombiano. Una ciudadela universitaria con arquitectura modernista, amplias zonas verdes y una vibrante vida cultural.",
    descripcion_en: "The main campus of the most important public university in southwestern Colombia. A university citadel with modernist architecture, large green areas, and a vibrant cultural life.",
    importancia: "Es el mayor centro de producción de conocimiento, investigación y pensamiento crítico de la región. Sus espacios abiertos son escenario de debates, conciertos y exposiciones, convirtiéndola en un epicentro cultural accesible para toda la ciudad.",
    importancia_en: "It is the largest center for the production of knowledge, research, and critical thinking in the region. Its open spaces are the scene of debates, concerts, and exhibitions, making it a cultural epicenter accessible to the entire city.",
    datosHistoricos: "El campus de Meléndez fue diseñado en la década de 1960 bajo el concepto de 'universidad-parque'. Su diseño abierto y sus edificios de concreto expuesto son un referente del estilo arquitectónico brutalista.",
    datosHistoricos_en: "The Meléndez campus was designed in the 1960s under the concept of a 'university-park'. Its open design and exposed concrete buildings are a benchmark of the brutalist architectural style.",
    reconocimientos: ["Una de las universidades de más alta acreditación en Colombia.", "Sus murales y esculturas forman parte del patrimonio artístico de la ciudad."],
    reconocimientos_en: ["One of the most highly accredited universities in Colombia.", "Its murals and sculptures are part of the city's artistic heritage."],
    datosCuriosos: ["El campus es tan grande que tiene su propio sistema de transporte interno.", "Es un hábitat para una gran cantidad de fauna silvestre, incluyendo iguanas y zarigüeyas."],
    datosCuriosos_en: ["The campus is so large that it has its own internal transportation system.", "It is a habitat for a large amount of wildlife, including iguanas and opossums."]
  },
  {
    id: "s26",
    nombre: "Iglesia La Ermita",
    nombre_en: "La Ermita Church",
    tipo: "Iglesia",
    tipo_en: "Church",
    lat: 3.453,
    lng: -76.538,
    rating: 4.6,
    visitas: 2300,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1548625361-e88c60eb8307?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Iglesia_La_Ermita%2C_Cali.jpg/800px-Iglesia_La_Ermita%2C_Cali.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Icónica iglesia de estilo neogótico a orillas del río Cali. Es una de las postales más reconocibles de la ciudad, famosa por su rica ornamentación, vitrales y su altar de mármol.",
    descripcion_en: "An iconic neo-Gothic church on the banks of the Cali River. It is one of the most recognizable postcards of the city, famous for its rich ornamentation, stained glass windows, and marble altar.",
    importancia: "Más que un lugar de culto, es un símbolo arquitectónico y un punto de referencia que define el paisaje del centro de Cali. Representa la fe popular y es un tesoro del patrimonio histórico de la ciudad.",
    importancia_en: "More than a place of worship, it is an architectural symbol and a landmark that defines the landscape of downtown Cali. It represents popular faith and is a treasure of the city's historical heritage.",
    datosHistoricos: "La iglesia actual fue construida entre 1930 y 1948 para reemplazar una capilla original de 1602 que fue destruida por un terremoto en 1925. Fue financiada en gran parte por donaciones de los feligreses.",
    datosHistoricos_en: "The current church was built between 1930 and 1948 to replace an original chapel from 1602 that was destroyed by an earthquake in 1925. It was largely financed by donations from the parishioners.",
    reconocimientos: ["Monumento Nacional de Colombia.", "Alberga obras de arte religioso de más de 300 años de antigüedad."],
    reconocimientos_en: ["National Monument of Colombia.", "It houses religious works of art that are over 300 years old."],
    datosCuriosos: ["Su carillón y su reloj musical fueron importados de Holanda.", "A pesar de su apariencia antigua, es una estructura de concreto armado, una técnica moderna para su época."],
    datosCuriosos_en: ["Its carillon and musical clock were imported from the Netherlands.", "Despite its ancient appearance, it is a reinforced concrete structure, a modern technique for its time."]
  },
  {
    id: "s27",
    nombre: "Swing Latino",
    nombre_en: "Swing Latino",
    tipo: "Escuela de Salsa",
    tipo_en: "Salsa School",
    lat: 3.415,
    lng: -76.540,
    rating: 5.0,
    visitas: 1800,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://swinglatino.com.co/wp-content/uploads/2022/01/logo-swing-latino-dorado-3.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Legendaria escuela y compañía de baile, reconocida mundialmente por su estilo de salsa caleña acrobático y de alta velocidad. Son embajadores de la cultura caleña en los escenarios más importantes del planeta.",
    descripcion_en: "A legendary dance school and company, recognized worldwide for its acrobatic and high-speed Cali-style salsa. They are ambassadors of Cali's culture on the most important stages on the planet.",
    importancia: "Ha elevado la salsa caleña de una expresión popular a un arte escénico de nivel mundial. Son un modelo de disciplina, pasión y emprendimiento cultural, inspirando a miles de jóvenes en Cali.",
    importancia_en: "It has elevated Cali-style salsa from a popular expression to a world-class performing art. They are a model of discipline, passion, and cultural entrepreneurship, inspiring thousands of young people in Cali.",
    datosHistoricos: "Fundada a finales de los 90 por Luis Eduardo Hernández 'El Mulato', la escuela ha ganado innumerables campeonatos mundiales de salsa y ha definido el estilo de competencia caleño.",
    datosHistoricos_en: "Founded in the late 90s by Luis Eduardo Hernández 'El Mulato', the school has won countless world salsa championships and has defined the Cali competition style.",
    reconocimientos: ["Múltiples veces campeones del World Salsa Championships.", "Participaron en el show de medio tiempo del Super Bowl LIV junto a Jennifer Lopez y Shakira."],
    reconocimientos_en: ["Multiple-time champions of the World Salsa Championships.", "Participated in the Super Bowl LIV halftime show alongside Jennifer Lopez and Shakira."],
    datosCuriosos: ["El 'estilo de baile caleño' se caracteriza por ser el más rápido del mundo, con un énfasis en el movimiento veloz de los pies.", "Muchos de sus bailarines provienen de barrios populares y encuentran en la salsa un proyecto de vida."],
    datosCuriosos_en: ["The 'Cali dance style' is characterized by being the fastest in the world, with an emphasis on rapid footwork.", "Many of its dancers come from popular neighborhoods and find a life project in salsa."]
  },
  {
    id: "s28",
    nombre: "Tecnocentro Cultural Somos Pacífico",
    nombre_en: "Somos Pacífico Cultural Technocenter",
    tipo: "Centro Cultural Comunitario",
    tipo_en: "Community Cultural Center",
    lat: 3.398,
    lng: -76.505,
    rating: 4.9,
    visitas: 1200,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://somospacifico.org/wp-content/uploads/2021/04/Logo-Oficial-Somos-Pacifico-2021-con-slogan-03-300x169.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Moderno centro cultural y tecnológico ubicado en el Distrito de Aguablanca, que ofrece formación artística, musical y digital gratuita a niños y jóvenes de la comunidad.",
    descripcion_en: "A modern cultural and technological center located in the Aguablanca District, which offers free artistic, musical, and digital training to children and young people in the community.",
    importancia: "Es un poderoso motor de transformación social. Utiliza la cultura, la tecnología y la música como herramientas para construir paz, generar oportunidades y cambiar las narrativas de una de las zonas más vulnerables de Cali.",
    importancia_en: "It is a powerful engine of social transformation. It uses culture, technology, and music as tools to build peace, generate opportunities, and change the narratives of one of the most vulnerable areas of Cali.",
    datosHistoricos: "Inaugurado en 2013, fue un proyecto impulsado por la cooperación internacional y fundaciones privadas. Su diseño arquitectónico y su modelo de gestión son un referente para proyectos de impacto social.",
    datosHistoricos_en: "Inaugurated in 2013, it was a project driven by international cooperation and private foundations. Its architectural design and management model are a benchmark for social impact projects.",
    reconocimientos: ["Modelo de innovación social del Banco Interamericano de Desarrollo (BID).", "Su orquesta sinfónica ha tocado en escenarios nacionais e internacionais."],
    reconocimientos_en: ["Social innovation model of the Inter-American Development Bank (IDB).", "Its symphony orchestra has performed on national and international stages."],
    datosCuriosos: ["El edificio fue construido con tecnología sismo-resistente y es bioclimático, adaptado al clima de la ciudad.", "Ofrecen clases de marimba de chonta, un instrumento tradicional del Pacífico declarado patrimonio de la humanidad."],
    datosCuriosos_en: ["The building was constructed with earthquake-resistant technology and is bioclimatic, adapted to the city's climate.", "They offer classes on the chonta marimba, a traditional instrument from the Pacific declared a heritage of humanity."]
  },
  {
    id: "s29",
    nombre: "Museo de Ciencias Naturales Federico Carlos Lehmann",
    nombre_en: "Federico Carlos Lehmann Natural Science Museum",
    tipo: "Museo de Ciencias",
    tipo_en: "Science Museum",
    lat: 3.448,
    lng: -76.544,
    rating: 4.6,
    visitas: 700,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1512595244342-a631191c9f7a?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.inciva.gov.co/info/principal/media/galeria116/museo_departamental_de_ciencias_naturales_(2).jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Museo dedicado a la increíble biodiversidad del Valle del Cauca. Sus salas exhiben una vasta colección de fauna disecada, dioramas de ecosistemas y exposiciones sobre la riqueza natural de la región.",
    descripcion_en: "A museum dedicated to the incredible biodiversity of Valle del Cauca. Its rooms exhibit a vast collection of taxidermied fauna, ecosystem dioramas, and exhibitions on the natural wealth of the region.",
    importancia: "Cumple un rol fundamental en la educación ambiental y en la valoración del patrimonio natural del suroccidente colombiano. Es un espacio de conocimiento que inspira la conservación de los ecosistemas locais.",
    importancia_en: "It plays a fundamental role in environmental education and in the appreciation of the natural heritage of southwestern Colombia. It is a space of knowledge that inspires the conservation of local ecosystems.",
    datosHistoricos: "El museo fue fundado en 1963 y lleva el nombre de un célebre ornitólogo y conservacionista. Su colección es el resultado de décadas de investigación científica del INCIVA.",
    datosHistoricos_en: "The museum was founded in 1963 and is named after a famous ornithologist and conservationist. Its collection is the result of decades of scientific research by INCIVA.",
    reconocimientos: ["Alberga una de las colecciones de aves más importantes de Colombia.", "Centro de referencia para la investigación de la fauna regional."],
    reconocimientos_en: ["It houses one of the most important bird collections in Colombia.", "A reference center for regional fauna research."],
    datosCuriosos: ["El museo posee ejemplares de especies que hoy están en peligro de extinción, sirviendo como un registro histórico de la biodiversidad.", "Sus dioramas, que recrean hábitats como el páramo o la selva húmeda, son famosos por su realismo."],
    datosCuriosos_en: ["The museum has specimens of species that are now in danger of extinction, serving as a historical record of biodiversity.", "Its dioramas, which recreate habitats such as the páramo or the humid jungle, are famous for their realism."]
  },
  {
    id: "s30",
    nombre: "Estadio Olímpico Pascual Guerrero",
    nombre_en: "Pascual Guerrero Olympic Stadium",
    tipo: "Estadio",
    tipo_en: "Stadium",
    lat: 3.437,
    lng: -76.542,
    rating: 4.5,
    visitas: 3800,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1517137884378-2d8333333333?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://imdercali.gov.co/wp-content/uploads/2023/11/Estadio-Pascual-Guerrero.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "El principal escenario deportivo de Cali y un ícono de la ciudad. Además de ser la casa de los equipos de fútbol, es el epicentro de grandes conciertos y eventos que marcan la vida cultural caleña.",
    descripcion_en: "The main sports venue in Cali and an icon of the city. In addition to being the home of the football teams, it is the epicenter of major concerts and events that mark Cali's cultural life.",
    importancia: "Es un lugar de memoria colectiva, escenario de triunfos deportivos y espectáculos inolvidables. Representa la pasión popular y funciona como un poderoso cohesionador social que une a los caleños.",
    importancia_en: "It is a place of collective memory, the scene of sporting triumphs and unforgettable shows. It represents popular passion and functions as a powerful social unifier that brings together the people of Cali.",
    datosHistoricos: "Construido en 1937, fue profundamente remodelado para los Juegos Panamericanos de 1971, evento que transformó a Cali y la posicionó como la 'Capital Deportiva de América'.",
    datosHistoricos_en: "Built in 1937, it was extensively remodeled for the 1971 Pan American Games, an event that transformed Cali and positioned it as the 'Sports Capital of America'.",
    reconocimientos: ["Sede de los Juegos Panamericanos, el Mundial de Atletismo Sub-20 y la Copa Mundial Sub-20 de la FIFA.", "Monumento Nacional de Colombia."],
    reconocimientos_en: ["Host of the Pan American Games, the U-20 World Athletics Championships, and the FIFA U-20 World Cup.", "National Monument of Colombia."],
    datosCuriosos: ["Es conocido afectuosamente como el 'Sanfernandino' por su ubicación en el tradicional barrio de San Fernando.", "Su pista atlética fue la primera de material sintético en Suramérica."],
    datosCuriosos_en: ["It is affectionately known as the 'Sanfernandino' for its location in the traditional San Fernando neighborhood.", "Its athletic track was the first synthetic one in South America."]
  },
  {
    id: "s31",
    nombre: "Restaurante Ringlete",
    nombre_en: "Ringlete Restaurant",
    tipo: "Gastronomía",
    tipo_en: "Gastronomy",
    lat: 3.442,
    lng: -76.540,
    rating: 4.9,
    visitas: 950,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://ringlete.com.co/wp-content/uploads/2022/10/logo-ringlete-cocina-vallecaucana-cali.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Restaurante de alta cocina dedicado a la investigación, preservación e innovación de la gastronomía tradicional del Valle del Cauca. Una experiencia culinaria que cuenta la historia de la región a través de sus sabores.",
    descripcion_en: "A fine dining restaurant dedicated to the research, preservation, and innovation of the traditional gastronomy of Valle del Cauca. A culinary experience that tells the history of the region through its flavors.",
    importancia: "Eleva la cocina local a un nivel de alta gastronomía, rescatando ingredientes y recetas ancestrales. Es un laboratorio cultural que fortalece la identidad regional a través de la comida y apoya a pequeños productores locais.",
    importancia_en: "It elevates local cuisine to a fine dining level, rescuing ancestral ingredients and recipes. It is a cultural laboratory that strengthens regional identity through food and supports small local producers.",
    datosHistoricos: "Fundado por la chef Martha Jaramillo, se ha convertido en un referente nacional de la cocina vallecaucana, demostrando su riqueza y sofisticación.",
    datosHistoricos_en: "Founded by chef Martha Jaramillo, it has become a national benchmark for Valle del Cauca cuisine, demonstrating its richness and sophistication.",
    reconocimientos: ["Ganador de múltiples premios nacionais de gastronomía.", "Incluido en guías y listas de los mejores restaurantes de Colombia."],
    reconocimientos_en: ["Winner of multiple national gastronomy awards.", "Included in guides and lists of the best restaurants in Colombia."],
    datosCuriosos: ["El 'ringlete' es un adorno de papel que gira con el viento, un juguete tradicional que evoca la infancia y la cultura popular vallecaucana.", "Su menú cambia según la temporada para usar siempre los ingredientes más frescos del mercado local."],
    datosCuriosos_en: ["The 'ringlete' is a paper pinwheel that spins in the wind, a traditional toy that evokes childhood and the popular culture of Valle del Cauca.", "Its menu changes according to the season to always use the freshest ingredients from the local market."]
  },
  {
    id: "s32",
    nombre: "Instituto Departamental de Bellas Artes",
    nombre_en: "Departmental Institute of Fine Arts",
    tipo: "Institución Artística",
    tipo_en: "Artistic Institution",
    lat: 3.450,
    lng: -76.536,
    rating: 4.8,
    visitas: 1150,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1525203106319-33537236e792?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.bellasartes.edu.co/wp-content/uploads/2023/07/logo-bellas-artes.svg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Principal institución pública de educación superior en artes de la región. En su hermoso edificio patrimonial se forman los futuros músicos, actores, bailarines y artistas plásticos del Valle del Cauca.",
    descripcion_en: "The main public institution of higher education in arts in the region. In its beautiful heritage building, the future musicians, actors, dancers, and plastic artists of Valle del Cauca are trained.",
    importancia: "Es la cuna de gran parte del talento artístico que ha dado renombre a Cali. Su labor educativa es fundamental para la vitalidad y renovación de la escena cultural de la ciudad y la región.",
    importancia_en: "It is the cradle of much of the artistic talent that has brought fame to Cali. Its educational work is fundamental for the vitality and renewal of the cultural scene of the city and the region.",
    datosHistoricos: "Fundado en 1933, ha sido el pilar de la formación artística formal en la región por casi un siglo. Su sede principal es una joya de la arquitectura neoclásica.",
    datosHistoricos_en: "Founded in 1933, it has been the pillar of formal artistic training in the region for almost a century. Its main headquarters is a jewel of neoclassical architecture.",
    reconocimientos: ["Su Conservatorio Antonio María Valencia es uno de los más prestigiosos del país.", "Declarado Bien de Interés Cultural de la Nación."],
    reconocimientos_en: ["Its Antonio María Valencia Conservatory is one of the most prestigious in the country.", "Declared an Asset of National Cultural Interest."],
    datosCuriosos: ["Dentro de sus instalaciones se encuentra la Sala Beethoven, una de las salas de conciertos con mejor acústica de la ciudad.", "Su patio interior es un oasis de tranquilidad y a menudo es escenario de eventos culturales abiertos al público."],
    datosCuriosos_en: ["Inside its facilities is the Beethoven Hall, one of the concert halls with the best acoustics in the city.", "Its interior patio is an oasis of tranquility and is often the scene of cultural events open to the public."]
  },
  {
    id: "s33",
    nombre: "Parque de las Banderas",
    nombre_en: "Park of the Flags",
    tipo: "Espacio Público",
    tipo_en: "Public Space",
    lat: 3.438,
    lng: -76.542,
    rating: 4.4,
    visitas: 2900,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1563804803-f09c693a7467?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Parque_Panamericano_o_de_las_Banderas_Cali_01.JPG/1280px-Parque_Panamericano_o_de_las_Banderas_Cali_01.JPG",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Amplia plaza pública y espacio deportivo, flanqueada por astas que representan a las naciones de América. Es el punto de encuentro por excelencia para celebraciones cívicas, eventos deportivos y manifestaciones sociais.",
    descripcion_en: "A large public square and sports space, flanked by flagpoles representing the nations of America. It is the quintessential meeting point for civic celebrations, sporting events, and social demonstrations.",
    importancia: "Simboliza la unidad panamericana y es el principal escenario para el encuentro ciudadano y la expresión democrática en Cali. Es un espacio social donde se vive el deporte, la recreación y las grandes celebraciones populares.",
    importancia_en: "It symbolizes Pan-American unity and is the main stage for citizen encounters and democratic expression in Cali. It is a social space where sports, recreation, and large popular celebrations are experienced.",
    datosHistoricos: "Diseñado por el arquitecto Manuel Lago, fue construido para recibir a los atletas en los Juegos Panamericanos de 1971. Su diseño y propósito reflejan el espíritu de hermandad continental de la época.",
    datosHistoricos_en: "Designed by architect Manuel Lago, it was built to receive the athletes at the 1971 Pan American Games. Its design and purpose reflect the spirit of continental brotherhood of the time.",
    reconocimientos: ["Declarado Bien de Interés Cultural de la Nación.", "Corazón del complejo deportivo de San Fernando."],
    reconocimientos_en: ["Declared an Asset of National Cultural Interest.", "The heart of the San Fernando sports complex."],
    datosCuriosos: ["Es el lugar tradicional donde los hinchas de los equipos de fútbol de la ciudad celebran sus victorias.", "Su foso es utilizado por patinadores y skaters, convirtiéndolo en un centro de la cultura urbana juvenil."],
    datosCuriosos_en: ["It is the traditional place where fans of the city's football teams celebrate their victories.", "Its pit is used by skaters and skateboarders, making it a center of urban youth culture."]
  },
  {
    id: "s34",
    nombre: "Caliwood Museo de la Cinematografía",
    nombre_en: "Caliwood Cinematography Museum",
    tipo: "Museo",
    tipo_en: "Museum",
    lat: 3.449,
    lng: -76.541,
    rating: 4.9,
    visitas: 400,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://caliwood.com.co/wp-content/uploads/2021/05/logo_caliwood.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Un museo único dedicado a la historia del cine y la filmación en Cali, apodada 'Caliwood' por su prolífica producción en los años 70 y 80.",
    descripcion_en: "A unique museum dedicated to the history of cinema and filming in Cali, nicknamed 'Caliwood' for its prolific production in the 70s and 80s.",
    importancia: "Rescata la memoria audiovisual de la ciudad y el país, mostrando la evolución tecnológica del cine y el papel pionero de Cali en la industria cinematográfica colombiana.",
    importancia_en: "It rescues the audiovisual memory of the city and the country, showing the technological evolution of cinema and the pioneering role of Cali in the Colombian film industry.",
    datosHistoricos: "Fundado por el director de cine Hugo Suárez Fiat, el museo alberga una increíble colección de proyectores, cámaras y equipos de edición de todas las épocas, muchos de los cuales aún funcionan.",
    datosHistoricos_en: "Founded by film director Hugo Suárez Fiat, the museum houses an incredible collection of projectors, cameras, and editing equipment from all eras, many of which still work.",
    reconocimientos: ["Considerado un tesoro patrimonial por cinéfilos y académicos.", "Único museo de su tipo en Colombia."],
    reconocimientos_en: ["Considered a heritage treasure by cinephiles and academics.", "The only museum of its kind in Colombia."],
    datosCuriosos: ["El museo está ubicado en una casa de estilo art déco, que en sí misma parece un set de cine.", "Organizan proyecciones de películas clásicas utilizando sus proyectores antiguos."],
    datosCuriosos_en: ["The museum is located in an Art Deco style house, which itself looks like a movie set.", "They organize screenings of classic films using their antique projectors."]
  },
  {
    id: "s35",
    nombre: "Parque de los Poetas",
    nombre_en: "Park of the Poets",
    tipo: "Monumento",
    tipo_en: "Monument",
    lat: 3.454,
    lng: -76.537,
    rating: 4.5,
    visitas: 1900,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Parque_de_los_Poetas%2C_Cali.JPG",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Un espacio público en el corazón de la ciudad que rinde homenaje a los grandes poetas del Valle del Cauca, con estatuas de bronce de figuras como Jorge Isaacs y Ricardo Nieto.",
    descripcion_en: "A public space in the heart of the city that pays tribute to the great poets of Valle del Cauca, with bronze statues of figures such as Jorge Isaacs and Ricardo Nieto.",
    importancia: "Es un recordatorio tangible del rico legado literario de la región. Fomenta la lectura y la poesía en un entorno urbano, sirviendo como un oasis para la reflexión y la cultura.",
    importancia_en: "It is a tangible reminder of the rich literary legacy of the region. It promotes reading and poetry in an urban environment, serving as an oasis for reflection and culture.",
    datosHistoricos: "Inaugurado en 1995, el parque fue parte de un plan de renovación urbana para embellecer las orillas del río Cali y crear nuevos espacios para los ciudadanos.",
    datosHistoricos_en: "Inaugurated in 1995, the park was part of an urban renewal plan to beautify the banks of the Cali River and create new spaces for citizens.",
    reconocimientos: ["Punto de encuentro para recitales de poesía y eventos literarios al aire libre.", "Parte del corredor cultural del río Cali."],
    reconocimientos_en: ["A meeting point for poetry recitals and open-air literary events.", "Part of the Cali River cultural corridor."],
    datosCuriosos: ["Las estatuas fueron creadas por el escultor José Antonio Moreno.", "Es un lugar popular para tomarse fotos junto a los 'gigantes' de la literatura vallecaucana."],
    datosCuriosos_en: ["The statues were created by the sculptor José Antonio Moreno.", "It is a popular place to take photos next to the 'giants' of Valle del Cauca literature."]
  },
  {
    id: "s36",
    nombre: "Centro de Danza y Coreografía La Licorera",
    nombre_en: "La Licorera Dance and Choreography Center",
    tipo: "Danza",
    tipo_en: "Dance",
    lat: 3.459,
    lng: -76.526,
    rating: 4.9,
    visitas: 1300,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.proartes.org/wp-content/uploads/2021/04/LA-LICORERA-CENTRO-DE-DANZA-Y-COREOGRAFIA-1024x683.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Un vanguardista complejo cultural dedicado a la danza, ubicado en las antiguas bodegas de la Industria de Licores del Valle. Es la sede de Incolballet y un epicentro para la creación coreográfica.",
    descripcion_en: "An avant-garde cultural complex dedicated to dance, located in the former warehouses of the Industria de Licores del Valle. It is the headquarters of Incolballet and an epicenter for choreographic creation.",
    importancia: "Consolida a Cali como un polo mundial de la danza. Ofrece espacios de formación, creación y exhibición de clase mundial, impulsando la profesionalización de los bailarines y coreógrafos de la región.",
    importancia_en: "It consolidates Cali as a world center for dance. It offers world-class training, creation, and exhibition spaces, promoting the professionalization of dancers and choreographers in the region.",
    datosHistoricos: "El proyecto de renovación transformó unas ruinas industriais del siglo XX en uno de los centros de danza más modernos de América Latina, inaugurado en 2018.",
    datosHistoricos_en: "The renovation project transformed 20th-century industrial ruins into one of the most modern dance centers in Latin America, inaugurated in 2018.",
    reconocimientos: ["Premio Nacional de Arquitectura por su innovadora recuperación de patrimonio industrial.", "Sede del Festival Internacional de Ballet de Cali."],
    reconocimientos_en: ["National Architecture Prize for its innovative recovery of industrial heritage.", "Venue of the Cali International Ballet Festival."],
    datosCuriosos: ["Conserva algunas de las estructuras originales de la destilería, creando un diálogo fascinante entre la historia industrial y el arte contemporáneo.", "Los grandes ventanales de los salones permiten al público ver los ensayos desde el exterior."],
    datosCuriosos_en: ["It preserves some of the original structures of the distillery, creating a fascinating dialogue between industrial history and contemporary art.", "The large windows of the studios allow the public to watch rehearsals from the outside."]
  },
  {
    id: "s37",
    nombre: "Barrio El Peñón",
    nombre_en: "El Peñón Neighborhood",
    tipo: "Zona Gastronómica",
    tipo_en: "Gastronomic Zone",
    lat: 3.447,
    lng: -76.544,
    rating: 4.8,
    visitas: 2400,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://i.pinimg.com/originals/a2/21/53/a221535266c2d765597931383794b6cd.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Uno de los barrios más tradicionales y sofisticados de Cali, conocido por su exquisita oferta gastronómica, hoteles boutique, galerías de arte y boutiques de diseñadores locales.",
    descripcion_en: "One of the most traditional and sophisticated neighborhoods in Cali, known for its exquisite gastronomic offer, boutique hotels, art galleries, and boutiques by local designers.",
    importancia: "Es un distrito de alta cocina y tendencias que impulsa la economía creativa de la ciudad. Su ambiente tranquilo y arborizado lo convierte en un destino cultural y de ocio de primer nivel.",
    importancia_en: "It is a district of fine dining and trends that drives the city's creative economy. Its quiet, tree-lined atmosphere makes it a first-class cultural and leisure destination.",
    datosHistoricos: "Originalmente un barrio residencial de la élite caleña a mediados del siglo XX, El Peñón se transformó gradualmente en un distrito comercial y gastronómico, conservando su arquitectura señorial.",
    datosHistoricos_en: "Originally a residential neighborhood of the Cali elite in the mid-20th century, El Peñón gradually transformed into a commercial and gastronomic district, preserving its stately architecture.",
<<<<<<< HEAD
    reconocimientos: ["Destacado en publicaciones de estilo de vida y turismo como uno de los barrios más 'chic' de Colombia.", "Alberga varios restaurantes galardonados a nivel nacional."],
=======
    reconocimientos: ["Destacado en revistas de estilo de vida y turismo como uno de los barrios más 'chic' de Colombia.", "Alberga varios restaurantes galardonados a nivel nacional."],
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    reconocimientos_en: ["Featured in lifestyle and tourism magazines as one of the most 'chic' neighborhoods in Colombia.", "It is home to several nationally awarded restaurants."],
    datosCuriosos: ["El parque del Peñón, con su icónica fuente, es el corazón del barrio y un lugar de encuentro social.", "Muchas de las boutiques y restaurantes se encuentran en casas patrimoniales cuidadosamente restauradas."],
    datosCuriosos_en: ["El Peñón park, with its iconic fountain, is the heart of the neighborhood and a social meeting place.", "Many of the boutiques and restaurants are located in carefully restored heritage houses."]
  },
  {
    id: "s38",
    nombre: "Capilla de San Antonio",
    nombre_en: "San Antonio Chapel",
    tipo: "Iglesia",
    tipo_en: "Church",
    lat: 3.445,
    lng: -76.543,
    rating: 4.7,
    visitas: 1650,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1576487236230-eaa6297379ee?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/23/Capilla_de_San_Antonio_Cali_Colombia_01.JPG",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Ubicada en la cima de la colina homónima, esta capilla es un remanso de paz y uno de los templos más antiguos y queridos de Cali. Ofrece una vista panorámica del centro histórico.",
    descripcion_en: "Located at the top of the eponymous hill, this chapel is a haven of peace and one of the oldest and most beloved temples in Cali. It offers a panoramic view of the historic center.",
    importancia: "Es el corazón espiritual y el punto de referencia del barrio San Antonio, el más antiguo de la ciudad. Su sencillez y su entorno la convierten en un símbolo de la historia y la tradición caleña.",
    importancia_en: "It is the spiritual heart and landmark of the San Antonio neighborhood, the oldest in the city. Its simplicity and surroundings make it a symbol of Cali's history and tradition.",
    datosHistoricos: "La capilla data del siglo XVIII y es un ejemplo de la arquitectura colonial barroca. Fue construida en la colina para servir como un faro de fe visible desde toda la ciudad de la época.",
    datosHistoricos_en: "The chapel dates from the 18th century and is an example of baroque colonial architecture. It was built on the hill to serve as a beacon of faith visible from all over the city at the time.",
    reconocimientos: ["Monumento Nacional de Colombia.", "El barrio a su alrededor fue declarado Bien de Interés Cultural."],
    reconocimientos_en: ["National Monument of Colombia.", "The surrounding neighborhood was declared an Asset of Cultural Interest."],
    datosCuriosos: ["Es un lugar muy popular para celebrar bodas por su ambiente romántico y sus espectaculares vistas.", "La colina es un punto de encuentro para ver el atardecer sobre Cali."],
    datosCuriosos_en: ["It is a very popular place for weddings due to its romantic atmosphere and spectacular views.", "The hill is a meeting point to watch the sunset over Cali."]
  },
  {
    id: "s39",
    nombre: "Hacienda El Paraíso",
    nombre_en: "El Paraíso Estate",
    tipo: "Hacienda Histórica",
    tipo_en: "Historic Estate",
    lat: 3.655,
    lng: -76.275,
    rating: 4.8,
    visitas: 2000,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1585822831343-98782a209939?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Hacienda_el_Paraiso_Colombia.jpg/1280px-Hacienda_el_Paraiso_Colombia.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Famosa por ser el escenario de la novela 'María' de Jorge Isaacs, esta casa museo conserva el encanto de las haciendas azucareras del siglo XIX. Un viaje en el tiempo al Valle del Cauca de la era romántica.",
    descripcion_en: "Famous for being the setting of the novel 'María' by Jorge Isaacs, this house museum preserves the charm of the 19th-century sugar plantations. A journey back in time to the Valle del Cauca of the romantic era.",
    importancia: "Es un ícono de la literatura colombiana y un pilar del patrimonio cultural de la región. Permite a los visitantes experimentar el ambiente que inspiró una de las obras más importantes de la literatura hispanoamericana.",
    importancia_en: "It is an icon of Colombian literature and a pillar of the region's cultural heritage. It allows visitors to experience the atmosphere that inspired one of the most important works of Spanish-American literature.",
    datosHistoricos: "La hacienda fue construida en 1816. Jorge Isaacs vivió allí durante su adolescencia, y las experiencias en este lugar marcaron profundamente su obra literaria. Se convirtió en casa museo en 1953.",
    datosHistoricos_en: "The estate was built in 1816. Jorge Isaacs lived there during his adolescence, and the experiences in this place profoundly marked his literary work. It became a house museum in 1953.",
    reconocimientos: ["Monumento Nacional de Colombia.", "Visita obligada para estudiantes y amantes de la literatura de todo el mundo."],
    reconocimientos_en: ["National Monument of Colombia.", "A must-visit for students and literature lovers from all over the world."],
    datosCuriosos: ["El rosal que se menciona en la novela todavía florece en el jardín de la hacienda.", "Se dice que el fantasma de María aún recorre los pasillos de la casona."],
    datosCuriosos_en: ["The rose bush mentioned in the novel still blooms in the estate's garden.", "It is said that the ghost of María still wanders the halls of the house."]
  },
  {
    id: "s40",
    nombre: "Museo de Arte Colonial y Religioso La Merced",
    nombre_en: "La Merced Colonial and Religious Art Museum",
    tipo: "Museo de Arte",
    tipo_en: "Art Museum",
    lat: 3.452,
    lng: -76.535,
    rating: 4.7,
    visitas: 750,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1580212012002-3c399b5b2909?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.banrepcultural.org/sites/default/files/styles/medium/public/p-museo-de-arte-colonial-y-religioso-la-merced-cali.jpg?itok=f4z1J5bF",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Adyacente al Museo Arqueológico, este espacio exhibe una rica colección de arte religioso de los siglos XVII al XX, incluyendo pinturas de la escuela quiteña, esculturas y ornamentos litúrgicos.",
    descripcion_en: "Adjacent to the Archaeological Museum, this space exhibits a rich collection of religious art from the 17th to the 20th centuries, including paintings from the Quito school, sculptures, and liturgical ornaments.",
    importancia: "Preserva y exhibe el patrimonio artístico de la época colonial y republicana, ofreciendo una visión de la historia social y religiosa de Cali a través del arte.",
    importancia_en: "It preserves and exhibits the artistic heritage of the colonial and republican eras, offering a vision of the social and religious history of Cali through art.",
    datosHistoricos: "Funciona dentro del mismo complejo religioso de La Merced, el más antiguo de la ciudad. Muchas de las piezas fueron comisionadas originalmente para las iglesias de la región.",
    datosHistoricos_en: "It operates within the same La Merced religious complex, the oldest in the city. Many of the pieces were originally commissioned for the churches in the region.",
    reconocimientos: ["Parte integral del complejo del Monumento Nacional.", "Posee una de las colecciones de arte religioso más importantes del suroccidente colombiano."],
    reconocimientos_en: ["An integral part of the National Monument complex.", "It has one of the most important collections of religious art in southwestern Colombia."],
    datosCuriosos: ["Algunas de las esculturas de santos tienen cabello humano real y ojos de vidrio, una técnica común en el arte barroco para aumentar el realismo.", "El museo ilustra cómo los artistas locais fusionaban técnicas europeas con sensibilidades y materiales americanos."],
    datosCuriosos_en: ["Some of the sculptures of saints have real human hair and glass eyes, a common technique in baroque art to increase realism.", "The museum illustrates how local artists fused European techniques with American sensibilities and materials."]
  },
  {
    id: "s41",
    nombre: "Biblioteca del Centenario",
    nombre_en: "Centenario Library",
    tipo: "Biblioteca",
    tipo_en: "Library",
    lat: 3.453,
    lng: -76.533,
    rating: 4.6,
    visitas: 1100,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.cali.gov.co/cultura/info/principal/media/pub/thumbs/thpub_750x550_199320.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Una encantadora biblioteca pública ubicada en una edificación de estilo neocolonial a orillas del río Cali. Es un oasis de lectura y cultura en el corazón de la ciudad.",
    descripcion_en: "A charming public library located in a neo-colonial style building on the banks of the Cali River. It is an oasis of reading and culture in the heart of the city.",
    importancia: "Fue la primera biblioteca pública de Cali, jugando un papel fundamental en la alfabetización y el acceso a la cultura para generaciones de caleños. Es un símbolo del compromiso de la ciudad con la educación.",
    importancia_en: "It was the first public library in Cali, playing a fundamental role in literacy and access to culture for generations of Cali residents. It is a symbol of the city's commitment to education.",
    datosHistoricos: "Inaugurada en 1910 para celebrar el primer centenario de la independencia de Colombia, de ahí su nombre. Su ubicación privilegiada la convirtió en un punto de encuentro intelectual desde sus inicios.",
    datosHistoricos_en: "Inaugurated in 1910 to celebrate the first centenary of Colombia's independence, hence its name. Its privileged location made it an intellectual meeting point from its beginnings.",
    reconocimientos: ["Declarada Bien de Interés Cultural de la Nación.", "Parte de la Red de Bibliotecas Públicas de Cali."],
    reconocimientos_en: ["Declared an Asset of National Cultural Interest.", "Part of the Cali Public Library Network."],
    datosCuriosos: ["El edificio está rodeado de grandes árboles y tiene un patio interior, lo que la hace especialmente fresca y agradable para leer.", "A menudo es llamada 'la novia del río' por su belleza y proximidad al agua."],
    datosCuriosos_en: ["The building is surrounded by large trees and has an inner courtyard, which makes it especially cool and pleasant for reading.", "It is often called 'the girlfriend of the river' for its beauty and proximity to the water."]
  },
  {
    id: "s42",
    nombre: "El Chuzo de Nando",
    nombre_en: "Nando's Skewer",
    tipo: "Gastronomía",
    tipo_en: "Gastronomy",
    lat: 3.439,
    lng: -76.540,
    rating: 4.8,
    visitas: 2600,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://elchuzodenando.com/wp-content/uploads/2023/11/el-chuzo-de-nando-logo.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Un ícono de la comida rápida y la cultura popular caleña. Famoso por sus 'chuzos' (brochetas) de tamaño generoso y sus salsas caseras, es una parada obligatoria en la vida nocturna de la ciudad.",
    descripcion_en: "An icon of fast food and popular Cali culture. Famous for its generously sized 'chuzos' (skewers) and its homemade sauces, it is a mandatory stop in the city's nightlife.",
    importancia: "Representa la gastronomía callejera y nocturna que es parte esencial de la identidad de Cali. Es un espacio de encuentro social informal y democrático, donde convergen personas de todos los estratos.",
    importancia_en: "It represents the street and nightlife gastronomy that is an essential part of Cali's identity. It is an informal and democratic social meeting space, where people from all walks of life converge.",
    datosHistoricos: "Empezó como un pequeño puesto callejero hace más de 30 años y, gracias a su popularidad, creció hasta convertirse en una cadena de restaurantes, pero sin perder su esencia original.",
    datosHistoricos_en: "It started as a small street stall over 30 years ago and, thanks to its popularity, grew into a chain of restaurants, but without losing its original essence.",
    reconocimientos: ["Ganador de múltiples encuestas populares como 'la mejor comida rápida de Cali'.", "Destacado en blogs y guías de viaje como una experiencia gastronómica auténtica."],
    reconocimientos_en: ["Winner of multiple popular surveys as 'the best fast food in Cali'.", "Featured in blogs and travel guides as an authentic gastronomic experience."],
    datosCuriosos: ["Su 'salsa de lulo' es una receta secreta y uno de los principales atractivos del lugar.", "El término 'chuzo' en Colombia se refiere tanto a la brocheta como a un negocio o local pequeño."],
    datosCuriosos_en: ["Its 'lulo sauce' is a secret recipe and one of the main attractions of the place.", "The term 'chuzo' in Colombia refers to both the skewer and a small business or establishment."]
  },
  {
    id: "s43",
    nombre: "La Linterna",
    nombre_en: "The Lantern",
    tipo: "Taller Artesanal",
    tipo_en: "Artisanal Workshop",
    lat: 3.446,
    lng: -76.529,
    rating: 4.9,
    visitas: 550,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1572916127022-777c64eb3749?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://lalinterna.com.co/wp-content/uploads/2020/09/Logo-La-Linterna-negro.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Un histórico taller de impresión tipográfica que sigue funcionando con maquinaria del siglo XIX. Es un museo vivo del diseño gráfico y la impresión artesanal, famoso por sus coloridos carteles de eventos.",
    descripcion_en: "A historic letterpress printing workshop that still operates with 19th-century machinery. It is a living museum of graphic design and artisanal printing, famous for its colorful event posters.",
    importancia: "Es un bastión de la memoria gráfica de Cali y un acto de resistencia contra la obsolescencia digital. Preserva un oficio artesanal y ha definido la estética visual de la salsa y la cultura popular caleña por décadas.",
    importancia_en: "It is a bastion of Cali's graphic memory and an act of resistance against digital obsolescence. It preserves an artisanal craft and has defined the visual aesthetic of salsa and popular Cali culture for decades.",
    datosHistoricos: "Fundado en 1873, es uno de los talleres de impresión más antiguos de América que sigue en operación. Sus carteles para la Feria de Cali y conciertos de salsa son piezas de colección.",
    datosHistoricos_en: "Founded in 1873, it is one of the oldest printing workshops in America still in operation. Its posters for the Cali Fair and salsa concerts are collector's items.",
    reconocimientos: ["Declarado Bien de Interés Cultural de la Nación.", "Ha colaborado con artistas y diseñadores de todo el mundo."],
    reconocimientos_en: ["Declared an Asset of National Cultural Interest.", "It has collaborated with artists and designers from all over the world."],
    datosCuriosos: ["Aún utilizan tipos de plomo y madera para componer los textos letra por letra.", "Ofrecen talleres donde los visitantes pueden aprender a imprimir su propio cartel."],
    datosCuriosos_en: ["They still use lead and wood type to compose texts letter by letter.", "They offer workshops where visitors can learn to print their own poster."]
  },
  {
    id: "s44",
    nombre: "Delirio",
    nombre_en: "Delirio",
    tipo: "Espectáculo de Salsa",
    tipo_en: "Salsa Show",
    lat: 3.491,
    lng: -76.490,
    rating: 5.0,
    visitas: 2500,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1508905333539-7622950d433b?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://delirio.com.co/wp-content/uploads/2022/02/logo-delirio.svg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Espectáculo de salsa, circo y orquesta de fama mundial que celebra la cultura popular caleña. Una experiencia visual y musical inolvidable en un formato de carpa de circo.",
    descripcion_en: "A world-famous salsa, circus, and orchestra show that celebrates popular Cali culture. An unforgettable visual and musical experience in a circus tent format.",
    importancia: "Ha posicionado a Cali como la capital mundial de la salsa a nivel de espectáculo. Es un motor de la economía creativa y una plataforma de profesionalización para cientos de bailarines y artistas.",
    importancia_en: "It has positioned Cali as the world capital of salsa at the show level. It is an engine of the creative economy and a platform for the professionalization of hundreds of dancers and artists.",
    datosHistoricos: "Fundado en 2006, Delirio se ha convertido en una institución cultural de la ciudad, con presentaciones mensuales y giras internacionais que han cautivado a audiencias de todo el mundo.",
    datosHistoricos_en: "Founded in 2006, Delirio has become a cultural institution in the city, with monthly presentations and international tours that have captivated audiences around the world.",
    reconocimientos: ["Declarado Patrimonio Cultural de la Nación.", "Marca País Colombia, representando la cultura colombiana en el exterior."],
    reconocimientos_en: ["Declared a National Cultural Heritage.", "Country Brand Colombia, representing Colombian culture abroad."],
    datosCuriosos: ["Su carpa tiene capacidad para más de 1.200 personas.", "Cada espectáculo tiene una temática diferente, renovando su propuesta artística constantemente."],
    datosCuriosos_en: ["Its tent has a capacity for over 1,200 people.", "Each show has a different theme, constantly renewing its artistic proposal."]
  },
  {
    id: "s45",
    nombre: "Cinemateca La Tertulia",
    nombre_en: "La Tertulia Cinematheque",
    tipo: "Cine Cultural",
    tipo_en: "Cultural Cinema",
    lat: 3.445,
    lng: -76.556,
    rating: 4.8,
    visitas: 800,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.museolatertulia.com/wp-content/uploads/2021/08/logo-cinemateca.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Sala de cine dedicada a la exhibición de cine de autor, cine independiente y ciclos temáticos. Es el principal espacio de encuentro para los cinéfilos de la ciudad.",
    descripcion_en: "A cinema dedicated to the exhibition of auteur cinema, independent cinema, and thematic cycles. It is the main meeting space for cinephiles in the city.",
    importancia: "Es fundamental para la formación de públicos críticos y la difusión de cinematografías alternativas que no llegan a los circuitos comerciales. Es un espacio de diálogo y reflexión en torno al arte audiovisual.",
    importancia_en: "It is fundamental for the formation of critical audiences and the dissemination of alternative cinematographies that do not reach commercial circuits. It is a space for dialogue and reflection on audiovisual art.",
    datosHistoricos: "Forma parte del Museo La Tertulia desde sus inicios, siendo una de las cinematecas más antiguas y con mayor trayectoria del país, resistiendo a las crisis del sector.",
    datosHistoricos_en: "It has been part of the La Tertulia Museum since its inception, being one of the oldest and most experienced cinematheques in the country, resisting crises in the sector.",
    reconocimientos: ["Miembro de la Red de Salas Alternas de Cine de Colombia.", "Sede de festivales como el Festival Internacional de Cine de Cali (FICCALI)."],
    reconocimientos_en: ["Member of the Network of Alternative Cinemas of Colombia.", "Venue of festivals such as the Cali International Film Festival (FICCALI)."],
    datosCuriosos: ["Sus proyecciones al aire libre en los jardines del museo son un evento cultural muy popular.", "Organizan conversatorios con directores y actores para enriquecer la experiencia cinematográfica."],
    datosCuriosos_en: ["Its outdoor screenings in the museum's gardens are a very popular cultural event.", "They organize talks with directors and actors to enrich the cinematic experience."]
  },
  {
    id: "s46",
    nombre: "La Pérgola Clandestina",
    nombre_en: "The Clandestine Pergola",
    tipo: "Gastronomía/Bar",
    tipo_en: "Gastronomy/Bar",
    lat: 3.446,
    lng: -76.541,
    rating: 4.7,
    visitas: 1800,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://lapergolaclandestina.com/wp-content/uploads/2022/02/LOGO-LA-PERGOLA-NEGRO-1.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Bar y restaurante de moda ubicado en una terraza con una vista espectacular del barrio San Antonio. Famoso por su coctelería de autor y su ambiente vibrante.",
    descripcion_en: "A trendy bar and restaurant located on a terrace with a spectacular view of the San Antonio neighborhood. Famous for its signature cocktails and vibrant atmosphere.",
    importancia: "Representa la nueva ola de la gastronomía y la vida nocturna de Cali. Es un espacio que fusiona la música, el buen beber y la comida en un ambiente sofisticado, atrayendo a un público joven y creativo.",
    importancia_en: "It represents the new wave of gastronomy and nightlife in Cali. It is a space that merges music, good drinking, and food in a sophisticated atmosphere, attracting a young and creative audience.",
    datosHistoricos: "Abrió sus puertas en la década de 2010, convirtiéndose rápidamente en un referente del renacimiento del barrio San Antonio como un distrito cultural y de ocio.",
    datosHistoricos_en: "It opened its doors in the 2010s, quickly becoming a benchmark for the revival of the San Antonio neighborhood as a cultural and leisure district.",
    reconocimientos: ["Destacado en publicaciones de estilo de vida como uno de los mejores 'rooftop bars' de Colombia.", "Ganador de premios de coctelería."],
    reconocimientos_en: ["Featured in lifestyle publications as one of the best 'rooftop bars' in Colombia.", "Winner of cocktail awards."],
    datosCuriosos: ["Su nombre 'clandestina' se inspira en los bares secretos de la época de la prohibición.", "La terraza está decorada con murales de artistas locales."],
    datosCuriosos_en: ["Its name 'clandestina' is inspired by the secret bars of the Prohibition era.", "The terrace is decorated with murals by local artists."]
  },
  {
    id: "s47",
    nombre: "Museo de la Caña de Azúcar",
    nombre_en: "Sugar Cane Museum",
    tipo: "Hacienda Histórica",
    tipo_en: "Historic Estate",
    lat: 3.658,
    lng: -76.313,
    rating: 4.7,
    visitas: 1500,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1598511797334-319b99df9b3e?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://museocanadeazucar.com.co/wp-content/uploads/2020/09/Logo-Museo-Cana-PNG.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Ubicado en la Hacienda Piedechinche, este museo narra la historia del cultivo de la caña de azúcar y su impacto en el desarrollo sociocultural y económico del Valle del Cauca.",
    descripcion_en: "Located at the Piedechinche Estate, this museum tells the history of sugarcane cultivation and its impact on the sociocultural and economic development of Valle del Cauca.",
    importancia: "Es clave para entender la identidad cultural de la región, profundamente ligada a la agroindustria azucarera. El museo explica desde los trapiches coloniales hasta la industria moderna.",
    importancia_en: "It is key to understanding the cultural identity of the region, which is deeply linked to the sugar industry. The museum explains everything from colonial mills to modern industry.",
    datosHistoricos: "La hacienda data del siglo XVIII. El museo fue inaugurado en 1982 y es una iniciativa de la Asociación de Cultivadores de Caña de Azúcar de Colombia (Asocaña).",
    datosHistoricos_en: "The estate dates from the 18th century. The museum was inaugurated in 1982 and is an initiative of the Association of Sugarcane Growers of Colombia (Asocaña).",
    reconocimientos: ["Parte de la red de museos del Valle del Cauca.", "El conjunto arquitectónico de la hacienda es un Bien de Interés Cultural."],
    reconocimientos_en: ["Part of the museum network of Valle del Cauca.", "The architectural complex of the estate is an Asset of Cultural Interest."],
    datosCuriosos: ["Además de la historia de la caña, la hacienda cuenta con una hermosa colección de mobiliario y arte de la época.", "Posee extensos jardines con especies de flora nativa de la región."],
    datosCuriosos_en: ["In addition to the history of sugarcane, the estate has a beautiful collection of furniture and art from the period.", "It has extensive gardens with native flora species of the region."]
  },
  {
    id: "s48",
    nombre: "Barrio San Antonio",
    nombre_en: "San Antonio Neighborhood",
    tipo: "Zona Cultural",
    tipo_en: "Cultural Zone",
    lat: 3.444,
    lng: -76.543,
    rating: 4.9,
    visitas: 5000,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1628198651888-0a0d4c944802?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.elespectador.com/resizer/v2/44R3ZC573NEF5LSUJ4VUX252OA.jpeg?auth=b07a6839be9b062534f37435f29910a30b42f63e6344d924155b9a4c528f11b2&width=800&height=533&quality=80&smart=true",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "El barrio más antiguo de Cali, caracterizado por su arquitectura colonial, sus calles empedradas y su vibrante ambiente bohemio. Es el hogar de artistas, teatros, cafés y restaurantes.",
    descripcion_en: "The oldest neighborhood in Cali, characterized by its colonial architecture, cobbled streets, and vibrant bohemian atmosphere. It is home to artists, theaters, cafes, and restaurants.",
    importancia: "Es el corazón cultural y turístico de la ciudad. Su cohesión comunitaria ha permitido preservar su patrimonio arquitectónico y cultural, convirtiéndolo en un modelo de desarrollo cultural sostenible.",
    importancia_en: "It is the cultural and tourist heart of the city. Its community cohesion has allowed it to preserve its architectural and cultural heritage, making it a model of sustainable cultural development.",
    datosHistoricos: "El barrio nació junto con la ciudad en el siglo XVI. Su desarrollo en la colina le permitió salvarse de las inundaciones y mantener su trazado original. Fue el primer barrio en ser declarado patrimonio urbano.",
    datosHistoricos_en: "The neighborhood was born along with the city in the 16th century. Its development on the hill allowed it to be saved from floods and maintain its original layout. It was the first neighborhood to be declared an urban heritage site.",
    reconocimientos: ["Declarado Bien de Interés Cultural de la Nación.", "Hogar de numerosos festivales de arte y gastronomía."],
    reconocimientos_en: ["Declared an Asset of National Cultural Interest.", "Home to numerous art and gastronomy festivals."],
    datosCuriosos: ["Muchos de sus restaurantes y cafés operan en casonas coloniales de más de 200 años.", "Es famoso por sus 'cuenteros' o narradores de historias que se reúnen en la colina."],
    datosCuriosos_en: ["Many of its restaurants and cafes operate in colonial houses over 200 years old.", "It is famous for its 'cuenteros' or storytellers who gather on the hill."]
  },
  {
    id: "s49",
    nombre: "Plaza Cayzedo",
    nombre_en: "Cayzedo Square",
    tipo: "Espacio Público",
    tipo_en: "Public Space",
    lat: 3.452,
    lng: -76.533,
    rating: 4.5,
    visitas: 3000,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1534237710431-e2fc698436d0?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Plaza_de_Caicedo%2C_Cali.jpg/1024px-Plaza_de_Caicedo%2C_Cali.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "La plaza principal de Cali, rodeada de edificios históricos como el Palacio Nacional y la Catedral de San Pedro. Es el corazón cívico y político de la ciudad.",
    descripcion_en: "The main square of Cali, surrounded by historic buildings such as the National Palace and the St. Peter's Cathedral. It is the civic and political heart of the city.",
    importancia: "Es el punto cero de Cali, un lugar de encuentro, memoria y manifestación. Sus palmeras centenarias son un símbolo de la ciudad.",
    importancia_en: "It is the ground zero of Cali, a place of meeting, memory, and demonstration. Its centenary palm trees are a symbol of the city.",
    datosHistoricos: "Originalmente la Plaza de la Constitución, fue renombrada en honor al prócer Joaquín de Cayzedo y Cuero. Ha sido el escenario de los eventos más importantes de la historia de Cali.",
    datosHistoricos_en: "Originally the Plaza de la Constitución, it was renamed in honor of the independence hero Joaquín de Cayzedo y Cuero. It has been the stage for the most important events in Cali's history."
  },
  {
    id: "s50",
    nombre: "Salsódromo - Feria de Cali",
    nombre_en: "Salsódromo - Cali Fair",
    tipo: "Evento Cultural",
    tipo_en: "Cultural Event",
    lat: 3.407,
    lng: -76.536,
    rating: 4.9,
    visitas: 50000,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.feriadecali.com.co/wp-content/uploads/2023/10/logo-feria-de-cali-2023.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "El desfile inaugural de la Feria de Cali, un espectáculo de más de un kilómetro de bailarines de las mejores escuelas de salsa de la ciudad. Una explosión de música, color y talento.",
    descripcion_en: "The opening parade of the Cali Fair, a spectacle of over a kilometer of dancers from the city's best salsa schools. An explosion of music, color, and talent.",
    importancia: "Es el evento salsero más grande del mundo y la máxima vitrina de la cultura del baile caleño. Representa el orgullo y la identidad de la ciudad.",
    importancia_en: "It is the largest salsa event in the world and the ultimate showcase of Cali's dance culture. It represents the pride and identity of the city.",
    datosHistoricos: "El Salsódromo se creó en 2008 para reemplazar la tradicional cabalgata como evento de apertura de la Feria, dándole el protagonismo a la salsa.",
    datosHistoricos_en: "The Salsódromo was created in 2008 to replace the traditional horseback parade as the opening event of the Fair, giving prominence to salsa."
  },
  {
    id: "s51",
    nombre: "Mercado de Artesanías El Indio",
    nombre_en: "El Indio Crafts Market",
    tipo: "Artesanías",
    tipo_en: "Crafts",
    lat: 3.452,
    lng: -76.539,
    rating: 4.4,
    visitas: 1400,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1455620611406-966ca6889d80?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://cloudfront-us-east-1.images.arcpublishing.com/semana/F2A7YJ7ZTRF3JLG3I3X6F7A7HY.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Tradicional mercado de artesanías ubicado junto al río Cali, donde se pueden encontrar productos de todo el país, desde mochilas Wayuu hasta cerámicas de Ráquira.",
    descripcion_en: "Traditional crafts market located next to the Cali River, where you can find products from all over the country, from Wayuu bags to Ráquira pottery.",
    importancia: "Es una vitrina de la diversidad artesanal de Colombia en el corazón de Cali, apoyando a familias de artesanos de múltiples regiones.",
    importancia_en: "It is a showcase of Colombia's artisanal diversity in the heart of Cali, supporting artisan families from multiple regions.",
    datosHistoricos: "Este mercado ha funcionado de manera informal por décadas, convirtiéndose en un punto de referencia para turistas y locales en busca de artesanías auténticas.",
    datosHistoricos_en: "This market has operated informally for decades, becoming a landmark for tourists and locals in search of authentic crafts."
  },
  {
    id: "s52",
    nombre: "Proartes",
    nombre_en: "Proartes",
    tipo: "Institución Artística",
    tipo_en: "Artistic Institution",
    lat: 3.451,
    lng: -76.537,
    rating: 4.7,
    visitas: 900,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://www.proartes.org/wp-content/uploads/2020/07/logo_proartes_web.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Asociación para la promoción de las artes y la cultura en Cali. Organizan el Festival Internacional de Arte, la Bienal de Danza y una variada programación cultural durante todo el año.",
    descripcion_en: "Association for the promotion of arts and culture in Cali. They organize the International Art Festival, the Dance Biennial, and a varied cultural program throughout the year.",
    importancia: "Es una entidad fundamental en la gestión y programación cultural de la ciudad, articulando al sector público y privado para ofrecer eventos de alta calidad.",
    importancia_en: "It is a fundamental entity in the cultural management and programming of the city, articulating the public and private sectors to offer high-quality events.",
    datosHistoricos: "Fundada en 1979, Proartes ha sido un motor clave en la vida cultural de Cali por más de 40 años, creando y gestionando algunos de los festivales más importantes de Colombia.",
    datosHistoricos_en: "Founded in 1979, Proartes has been a key driver in the cultural life of Cali for over 40 years, creating and managing some of the most important festivals in Colombia."
  },
  {
    id: "s53",
    nombre: "Fundación Hispanoamericana de Cali",
    nombre_en: "Hispanic-American Foundation of Cali",
    tipo: "Centro Cultural",
    tipo_en: "Cultural Center",
    lat: 3.448,
    lng: -76.545,
    rating: 4.6,
    visitas: 600,
<<<<<<< HEAD
    logoUrl: "https://images.unsplash.com/photo-1524230659092-07f99a75c013?auto=format&fit=crop&w=800",
=======
    logoUrl: "https://museolibre.org/wp-content/uploads/2021/08/Fundacion-Hispanoamericana-de-Cali.png",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Espacio dedicado a la promoción de la cultura hispanoamericana a través de exposiciones de arte, conciertos, conferencias y talleres. Un puente cultural entre Cali y el mundo hispano.",
    descripcion_en: "A space dedicated to the promotion of Hispanic-American culture through art exhibitions, concerts, conferences, and workshops. A cultural bridge between Cali and the Hispanic world.",
    importancia: "Fomenta el diálogo intercultural y enriquece la oferta cultural de la ciudad con una perspectiva internacional, fortaleciendo los lazos con otros países de habla hispana.",
    importancia_en: "It promotes intercultural dialogue and enriches the city's cultural offerings with an international perspective, strengthening ties with other Spanish-speaking countries.",
    datosHistoricos: "Ubicada en una casa patrimonial del barrio El Peñón, la fundación ha sido un referente de la cultura y la diplomacia cultural en la ciudad por varias décadas.",
    datosHistoricos_en: "Located in a heritage house in the El Peñón neighborhood, the foundation has been a benchmark of culture and cultural diplomacy in the city for several decades."
  }
];

// FIX: Added missing EVENTOS data and export to resolve import errors.
export const EVENTOS: Evento[] = [
  {
    id: "e1",
    titulo: "Noche de Cine al Aire Libre",
    titulo_en: "Outdoor Movie Night",
    fecha: "2024-07-28",
    lugar: "Museo La Tertulia",
    lugar_en: "La Tertulia Museum",
    resumen: "Disfruta de una película clásica bajo las estrellas en los jardines del museo.",
    resumen_en: "Enjoy a classic film under the stars in the museum gardens.",
<<<<<<< HEAD
    img: "https://images.unsplash.com/photo-1517604931442-71053e3e2c28?auto=format&fit=crop&w=800",
=======
    img: "https://www.museolatertulia.com/wp-content/uploads/2022/03/cine-al-aire-libre-1.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "La Cinemateca La Tertulia te invita a una noche mágica de cine al aire libre. Trae tu manta y disfruta de una proyección especial en un ambiente único. Habrá venta de comida y bebidas.",
    descripcion_en: "La Tertulia Cinematheque invites you to a magical outdoor movie night. Bring your blanket and enjoy a special screening in a unique atmosphere. Food and drinks will be available for purchase."
  },
  {
    id: "e2",
    titulo: "Concierto de la Orquesta Filarmónica",
    titulo_en: "Philharmonic Orchestra Concert",
    fecha: "2024-08-15",
    lugar: "Teatro Municipal Enrique Buenaventura",
    lugar_en: "Enrique Buenaventura Municipal Theater",
    resumen: "La Orquesta Filarmónica de Cali presenta un repertorio de música clásica colombiana.",
    resumen_en: "The Cali Philharmonic Orchestra presents a repertoire of Colombian classical music.",
<<<<<<< HEAD
    img: "https://images.unsplash.com/photo-1465847899078-b413929f7120?auto=format&fit=crop&w=800",
=======
    img: "https://www.teatromunicipal.gov.co/wp-content/uploads/2023/05/orquesta-fialrmonica-de-cali.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Una velada inolvidable con las obras maestras de compositores colombianos, interpretadas por la prestigiosa Orquesta Filarmónica de Cali en el majestuoso Teatro Municipal.",
    descripcion_en: "An unforgettable evening with masterpieces by Colombian composers, performed by the prestigious Cali Philharmonic Orchestra at the majestic Municipal Theater."
  },
  {
    id: "e3",
    titulo: "Festival de Danza Folclórica",
    titulo_en: "Folk Dance Festival",
    fecha: "2024-09-05",
    lugar: "Centro Cultural de Cali",
    lugar_en: "Cali Cultural Center",
    resumen: "Una celebración de la diversidad cultural de Colombia a través de la danza.",
    resumen_en: "A celebration of Colombia's cultural diversity through dance.",
<<<<<<< HEAD
    img: "https://images.unsplash.com/photo-1516475429286-465d815a0df4?auto=format&fit=crop&w=800",
=======
    img: "https://www.cali.gov.co/cultura/info/principal/media/pub/thumbs/thpub_750x550_232696.jpg",
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    descripcion: "Grupos de danza de todo el país se reúnen para mostrar la riqueza de los bailes tradicionales colombianos. Un evento lleno de color, música y tradición para toda la familia.",
    descripcion_en: "Dance groups from all over the country gather to showcase the richness of traditional Colombian dances. An event full of color, music, and tradition for the whole family."
  }
];

<<<<<<< HEAD
=======
// FIX: Added missing RUTAS_TEMATICAS data and export to resolve import errors.
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
export const RUTAS_TEMATICAS: Ruta[] = [
  {
    id: "rt1",
    nombre: "Ruta del Arte Moderno y Contemporáneo",
    nombre_en: "Modern and Contemporary Art Route",
    puntos: ["s1", "s4", "s8", "s23"],
    duracionMin: 90,
    descripcion: "Un recorrido por los espacios más emblemáticos del arte moderno y contemporáneo en Cali, desde el icónico Museo La Tertulia hasta galerías al aire libre.",
    descripcion_en: "A tour of the most emblematic modern and contemporary art spaces in Cali, from the iconic La Tertulia Museum to open-air galleries.",
    justificaciones: [
      "Comienza en el corazón del arte moderno de Cali, el Museo La Tertulia.",
      "Explora el arte conceptual y experimental en Lugar a Dudas.",
      "Interactúa con el arte público en el parque del Gato de Tejada.",
      "Termina en un espacio íntimo que fusiona arte y arquitectura en la Casa Obeso Mejía."
    ],
    justificaciones_en: [
      "Start at the heart of Cali's modern art, La Tertulia Museum.",
      "Explore conceptual and experimental art at Lugar a Dudas.",
      "Interact with public art at the Gato de Tejada park.",
      "End in an intimate space that merges art and architecture at Casa Obeso Mejía."
    ],
    publico: true,
  },
  {
    id: "rt2",
    nombre: "Ruta Histórica: Fundación de Cali",
    nombre_en: "Historical Route: Founding of Cali",
    puntos: ["s12", "s26", "s5", "s49"],
    duracionMin: 120,
    descripcion: "Viaja en el tiempo para descubrir los orígenes de Santiago de Cali, visitando los lugares clave de su fundación y desarrollo temprano.",
    descripcion_en: "Travel back in time to discover the origins of Santiago de Cali, visiting the key places of its founding and early development.",
    justificaciones: [
        "Conoce las raíces precolombinas en el Museo Arqueológico La Merced.",
        "Visita la icónica Iglesia La Ermita, un símbolo de la fe y la resiliencia de la ciudad.",
        "Contempla la ciudad desde el mirador del fundador, Sebastián de Belalcázar.",
        "Finaliza en el corazón cívico de la ciudad, la Plaza Cayzedo."
    ],
    justificaciones_en: [
        "Learn about the pre-Columbian roots at the MUSA La Merced Archaeological Museum.",
        "Visit the iconic La Ermita Church, a symbol of the city's faith and resilience.",
        "Behold the city from the viewpoint of its founder, Sebastián de Belalcázar.",
        "End at the civic heart of the city, Plaza Cayzedo."
    ],
    publico: true,
<<<<<<< HEAD
  },
  {
    id: "rt3",
    nombre: "Ruta del Tumbao y la Clave",
    nombre_en: "The Rhythm and Beat Route",
    puntos: ["s21", "s6", "s7", "s27"],
    duracionMin: 180,
    descripcion: "Sumérgete en la identidad salsera de Cali. Desde los monumentos que honran a los grandes maestros hasta las pistas de baile donde se vive la pasión.",
    descripcion_en: "Immerse yourself in Cali's salsa identity. From monuments honoring great masters to the dance floors where passion comes alive.",
    justificaciones: [
        "Inicia con el homenaje al maestro Jairo Varela y la historia de Grupo Niche.",
        "Visita el Centro Cultural para entender la institucionalidad detrás de la cultura.",
        "Vive la salsa auténtica y 'golpeada' en La Topa Tolondra.",
        "Admira la destreza de los campeones mundiales en Swing Latino."
    ],
    justificaciones_en: [
        "Start with the tribute to maestro Jairo Varela and the history of Grupo Niche.",
        "Visit the Cultural Center to understand the institutions behind the culture.",
        "Experience authentic 'hard' salsa at La Topa Tolondra.",
        "Admire the skill of world champions at Swing Latino."
    ],
    publico: true,
  },
  {
    id: "rt4",
    nombre: "Sabores del Valle",
    nombre_en: "Flavors of the Valley",
    puntos: ["s9", "s31", "s23", "s37"],
    duracionMin: 150,
    descripcion: "Un viaje gastronómico desde la cocina popular de mercado hasta la alta cocina vallecaucana, pasando por cafés con encanto.",
    descripcion_en: "A gastronomic journey from popular market cuisine to fine Valle del Cauca dining, passing through charming cafes.",
    justificaciones: [
        "Desayuna o almuerza con los sabores auténticos del Pacífico en la Plaza de Mercado Alameda.",
        "Descubre la cocina tradicional elevada a arte en Ringlete.",
        "Disfruta de un café en los jardines de la Casa Obeso Mejía.",
        "Termina con una cena o cóctel en el sofisticado barrio El Peñón."
    ],
    justificaciones_en: [
        "Have breakfast or lunch with authentic Pacific flavors at the Alameda Market Square.",
        "Discover traditional cuisine elevated to art at Ringlete.",
        "Enjoy a coffee in the gardens of the Obeso Mejía House.",
        "End with dinner or a cocktail in the sophisticated El Peñón neighborhood."
    ],
    publico: true,
  },
  {
    id: "rt5",
    nombre: "Cali Verde y Salvaje",
    nombre_en: "Green and Wild Cali",
    puntos: ["s16", "s24", "s20"],
    duracionMin: 240,
    descripcion: "Escapa del bullicio urbano y conecta con la biodiversidad. Explora la fauna, la flora y las aguas cristalinas que rodean la ciudad.",
    descripcion_en: "Escape the urban bustle and connect with biodiversity. Explore the fauna, flora, and crystal-clear waters surrounding the city.",
    justificaciones: [
        "Maravíllate con la diversidad animal en uno de los mejores zoológicos de Latinoamérica.",
        "Descubre la belleza de la flor nacional en el Orquideorama.",
        "Refresca tus sentidos en las aguas del río Pance."
    ],
    justificaciones_en: [
        "Marvel at the animal diversity in one of the best zoos in Latin America.",
        "Discover the beauty of the national flower at the Orchid Garden.",
        "Refresh your senses in the waters of the Pance River."
    ],
    publico: true,
  },
  {
    id: "rt6",
    nombre: "Ruta de la Fe y la Historia",
    nombre_en: "Route of Faith and History",
    puntos: ["s49", "s12", "s38", "s17"],
    duracionMin: 180,
    descripcion: "Un recorrido espiritual y patrimonial por los templos y monumentos religiosos más significativos de Cali.",
    descripcion_en: "A spiritual and heritage tour of Cali's most significant religious temples and monuments.",
    justificaciones: [
        "Comienza en el centro histórico cerca a la Catedral de San Pedro.",
        "Visita el complejo colonial más antiguo en La Merced.",
        "Sube a la histórica Capilla de San Antonio.",
        "Finaliza con una vista panorámica a los pies de Cristo Rey."
    ],
    justificaciones_en: [
        "Start in the historic center near St. Peter's Cathedral.",
        "Visit the oldest colonial complex at La Merced.",
        "Climb to the historic San Antonio Chapel.",
        "Finish with a panoramic view at the feet of Christ the King."
    ],
    publico: true,
  },
  {
    id: "rt7",
    nombre: "Bohemia y Artesanías",
    nombre_en: "Bohemian and Crafts",
    puntos: ["s43", "s11", "s13", "s14"],
    duracionMin: 120,
    descripcion: "Explora el lado alternativo y artesanal de la ciudad. Talleres gráficos, parques artesanales y espacios de teatro independiente.",
    descripcion_en: "Explore the alternative and artisanal side of the city. Graphic workshops, craft parks, and independent theater spaces.",
    justificaciones: [
        "Conoce la impresión tipográfica tradicional en La Linterna.",
        "Compra artesanías únicas y escucha cuenteros en la Loma de la Cruz.",
        "Disfruta de un libro y un café en La Madriguera del Conejo.",
        "Descubre el teatro experimental en La Máscara."
    ],
    justificaciones_en: [
        "Learn about traditional letterpress printing at La Linterna.",
        "Buy unique crafts and listen to storytellers at Loma de la Cruz.",
        "Enjoy a book and a coffee at La Madriguera del Conejo.",
        "Discover experimental theater at La Máscara."
    ],
    publico: true,
  },
  {
    id: "rt8",
    nombre: "Cine y Fotografía",
    nombre_en: "Cinema and Photography",
    puntos: ["s34", "s1", "s45"],
    duracionMin: 90,
    descripcion: "La ruta para los amantes del séptimo arte en la ciudad que alguna vez fue llamada 'Caliwood'.",
    descripcion_en: "The route for lovers of the seventh art in the city that was once called 'Caliwood'.",
    justificaciones: [
        "Viaja a la historia del cine y los equipos de filmación en Caliwood.",
        "Visita el museo de arte moderno pionero en la ciudad.",
        "Termina viendo una película de autor en la Cinemateca."
    ],
    justificaciones_en: [
        "Travel through the history of cinema and filming equipment at Caliwood.",
        "Visit the pioneering modern art museum in the city.",
        "End by watching an auteur film at the Cinematheque."
    ],
    publico: true,
  },
  {
    id: "rt9",
    nombre: "Arquitectura y Cultura",
    nombre_en: "Architecture and Culture",
    puntos: ["s2", "s6", "s32", "s26"],
    duracionMin: 100,
    descripcion: "Un paseo por edificios emblemáticos que narran la evolución arquitectónica de Cali, desde lo neoclásico hasta lo moderno.",
    descripcion_en: "A walk through emblematic buildings that narrate the architectural evolution of Cali, from neoclassical to modern.",
    justificaciones: [
        "Admira la majestuosidad republicana del Teatro Municipal.",
        "Explora el brutalismo y el ladrillo a la vista del Centro Cultural.",
        "Contempla el estilo neoclásico de Bellas Artes.",
        "Finaliza con el gótico de la Iglesia La Ermita."
    ],
    justificaciones_en: [
        "Admire the republican majesty of the Municipal Theater.",
        "Explore the brutalism and exposed brick of the Cultural Center.",
        "Contemplate the neoclassical style of Fine Arts.",
        "End with the Gothic style of La Ermita Church."
    ],
    publico: true,
  },
  {
    id: "rt10",
    nombre: "Iconos de Ciudad",
    nombre_en: "City Icons",
    puntos: ["s5", "s8", "s3", "s17"],
    duracionMin: 180,
    descripcion: "Los lugares imprescindibles para la foto perfecta. Un recorrido por los hitos visuales más reconocibles de Cali.",
    descripcion_en: "Must-see places for the perfect photo. A tour of Cali's most recognizable visual landmarks.",
    justificaciones: [
        "Saluda al fundador en la estatua de Sebastián de Belalcázar.",
        "Tómate una foto con el Gato del Río y sus novias.",
        "Camina por el Boulevard del Río y siente la brisa.",
        "Sube a Cristo Rey para la mejor panorámica final."
    ],
    justificaciones_en: [
        "Greet the founder at the Sebastián de Belalcázar statue.",
        "Take a photo with the River Cat and his girlfriends.",
        "Walk along the River Boulevard and feel the breeze.",
        "Go up to Christ the King for the best final panoramic view."
    ],
    publico: true,
=======
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  }
];

// FIX: Added missing NOTICIAS_FEED data and export to resolve import errors.
export const NOTICIAS_FEED: FeedItem[] = [
    {
        id: "f1",
        type: 'anuncio',
        fecha: "2024-07-20T09:00:00Z",
        titulo: "¡Nueva temporada de exposiciones!",
        titulo_en: "New exhibition season!",
        contenido: "No te pierdas las nuevas exposiciones que llegan a los museos de la ciudad este mes. ¡Arte, historia y ciencia para todos!",
        contenido_en: "Don't miss the new exhibitions coming to the city's museums this month. Art, history, and science for everyone!",
        icono: Megaphone,
    },
    {
        id: "f2",
        type: 'publicacion_sitio',
        fecha: "2024-07-18T15:30:00Z",
        siteId: "s7", // La Topa Tolondra
        contenido: "¡Este viernes tendremos una noche especial con orquesta en vivo! Ven a bailar al ritmo de la mejor salsa brava. ¡No te lo puedes perder!",
        contenido_en: "This Friday we'll have a special night with a live orchestra! Come dance to the rhythm of the best salsa brava. You can't miss it!"
    }
];

export const RECOMENDADOS_IDS = ["s1", "s7", "s9", "s11", "s19"];

export const NOTIFICACIONES: Notificacion[] = [
    {
        id: "n1",
        titulo: "¡Bienvenido a Andanzas GO!",
        titulo_en: "Welcome to Andanzas GO!",
        descripcion: "Tu aventura cultural en Cali comienza ahora. ¡Explora el mapa y descubre lugares fascinantes!",
        descripcion_en: "Your cultural adventure in Cali starts now. Explore the map and discover fascinating places!",
        fecha: "2024-05-20T10:00:00Z",
        leida: false,
        icono: Compass,
    },
    {
        id: "n2",
        titulo: "Crea tu primera ruta",
        titulo_en: "Create your first route",
        descripcion: "Ve al panel de 'Rutas' y diseña tu propio recorrido cultural por la ciudad.",
        descripcion_en: "Go to the 'Routes' panel and design your own cultural tour of the city.",
        fecha: "2024-05-20T11:00:00Z",
        leida: true,
        icono: Route,
    },
    {
        id: "n3",
        titulo: "No te pierdas el Festival de Teatro",
        titulo_en: "Don't miss the Theater Festival",
        descripcion: "Consulta la agenda de eventos. ¡Hay obras imperdibles esta semana!",
        descripcion_en: "Check the events schedule. There are unmissable plays this week!",
        fecha: "2024-05-19T14:30:00Z",
        leida: false,
        icono: Calendar,
    },
];

export const INSIGNIAS: Insignia[] = [
<<<<<<< HEAD
    { id: 'insignia-fav-1', nombre: 'Corazón de Explorador', nombre_en: 'Explorer\'s Heart', descripcion: 'Guardaste tu primer lugar favorito.', descripcion_en: 'You saved your first favorite place.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzIgNTguNjY2N0wyOC44IDU1LjQ2NjdDMTMuNiA0Mi4xMzMzIDUuMzMzMzMgMzQuNjY2NyA1LjMzMzMzIDI1LjZDNS4zMzMzMyAxOC4yNjY3IDEyLjMzMzMgMTIuMjY2NyAxOC42NjY3IDEyLjI2NjdDMjMuMiAxMi4yNjY3IDI3LjQ2NjcgMTQuNTMzMyAzMC4xMzMzIDE4LjEzMzNMMzIgMjAuNjY2NyBMMzMuODY2NyAxOC4xMzMzQzM2LjUzMzMgMTQuNTMzMyA0MC44IDEyLjI2NjcgNDUuMzMzMyAxMi4yNjY3QzUyLjY2NjcgMTIuMjY2NyA1OC42NjY3IDE4LjI2NjcgNTguNjY2NyAyNS42QzU4LjY2NjcgMzQuNjY2NyA1MC40IDQyLjEzMzMgMzUuMiA1NS40NjY3TDMyIDU4LjY2NjdaIiBmaWxsPSIjRjk3MzE2Ii8+PHBhdGggZD0iTTMyIDE4LjY2NjdDMjguMzE4MSAxOC42NjY3IDI1LjMzMzMgMjEuNjUxNSAyNS4zMzMzIDI1LjMzMzNDMjUuMzMzMyAyNy45MTg5IDI3LjQ0MjggMzIuMTEyNCAzMiAzNy4zMzMzQzM2LjU1NzIgMzIuMTEyNCAzOC42NjY3IDI3LjkxODkgMzguNjY2NyAyNS4zMzMzQzM4LjY2NjcgMjEuNjUxNSAzNS42ODE5IDE4LjY2NjcgMzIgMTguNjY2N1pNMzIgMjhDMzAuNTI3MiAyOCAyOS4zMzMzIDI2LjgwNjEgMjkuMzMzMyAyNS4zMzMzQzI5LjMzMzMgMjMuODYwNiAzMC41MjcyIDIyLjY2NjcgMzIgMjIuNjY2N0MzMy40NzI4IDIyLjY2NjcgMzQuNjY2NyAyMy44NjA2IDM0LjY2NjcgMjUuMzMzM0MzNC42NjY3IDI2LjgwNjEgMzMuNDcyOCAyOCAzMiAyOFoiIGZpbGw9IndoaXRlIi8+PC9zdmc+' },
    { id: 'insignia-fav-2', nombre: 'Coleccionista Cultural', nombre_en: 'Cultural Collector', descripcion: 'Guardaste 5 lugares favoritos.', descripcion_en: 'You saved 5 favorite places.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNS4zMzMzMyA1Nkg1OC42NjY3IiBzdHJva2U9IiM5MjQwMEUiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHJlY3QgeD0iMTAuNjY2NyIgeT0iMjQiIHdpZHRoPSI0Mi42NjY3IiBoZWlnaHQ9IjMyIiBmaWxsPSIjRkJCRjI0Ii8+PHBhdGggZD0iTTEwLjY2NjcgMjRMMzIgOEw1My4zMzMzIDI0SDEwLjY2NjdaIiBmaWxsPSIjRDk3NzA2Ii8+PHJlY3QgeD0iMTYiIHk9IjI5LjMzMzMiIHdpZHRoPSI4IiBoZWlnaHQ9IjIxLjMzMzMiIGZpbGw9IiNGRGU2OEEiLz48cmVjdCB4PSIyOCIgeT0iMjkuMzMzMyIgd2lkdGg9IjgiIGhlaWdodD0iMjEuMzMzMyIgZmlsbD0iI0ZERSY4QSIvPjxyZWN0IHg9IjQwIiB5PSIyOS4zMzMzIiB3aWR0aD0iOCIgaGVpZHRoPSIyMS4zMzMzIiBmaWxsPSIjRkRFNjhBIi8+PC9zdmc+' },
    { id: 'insignia-fav-3', nombre: 'Curador de la Ciudad', nombre_en: 'City Curator', descripcion: 'Guardaste 10 lugares favoritos.', descripcion_en: 'You saved 10 favorite places.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzIgNS4zMzMzMUw4IDE2VjMyQzggNDYuNCAxOC4xMzMzIDUuMzMzMzMgMzIgNjEuMzMzM0M0NS44NjY3IDU3LjYgNTYgNDYuNCA1NiAzMlYxNkwzMiA1LjMzMzMxWiIgZmlsbD0iIzI1NjNFQiIvPjxwYXRoIGQ9Ik0zMiAyMS4zMzMzQzI5LjA1NDUgMjEuMzMzMyAyNi42NjY3IDIzLjcyMTIgMjYuNjY2NyAyNi42NjY3VjM0LjY2NjdIMzcuMzMzM1YyNi42NjY3QzM3LjMzMzMgMjMuNzIxMiAzNC45NDU1IDIxLjMzMzMgMzIgMjEuMzMzM1oiIGZpbGw9IiNEMUQ1REIiLz48cGF0aCBkPSJNMjEuMzMzMyAzNC42NjY3SDQyLjY2NjdWNDIuNjY2N0gyMS4zMzMzVjM0LjY2NjdaIiBmaWxsPSIjOUNBM0FGIi8+PHBhdGggZD0iTTI5LjMzMzMgNDIuNjY2N1Y0OEgzNC42NjY3VjQyLjY2NjciIHN0cm9rZT0iI0QxRDVEQiIgc3Ryb2tlLXdpZHRoPSIyLjY2NjY3IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=' },
    { id: 'insignia-review-1', nombre: 'Voz Crítica', nombre_en: 'Critical Voice', descripcion: 'Escribiste tu primera reseña.', descripcion_en: 'You wrote your first review.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTMuMzMzMyA4SDEwLjY2NjdDNy42MjEyOSA4IDUuMzMzMzMgMTAuMjg3OSA1LjMzMzMzIDEzLjMzMzNWNDBDNS4zMzMzMyA0My4wNDU0IDcuNjIxMjkgNDUuMzMzMyAxMC42NjY3IDQ1LjMzMzNIMjEuMzMzM1Y1Nkw0MCA0NS4zMzMzSDUzLjMzMzNDNTYuMzc4NyA0NS4zMzMzIDU4LjY2NjcgNDMuMDQ1NCA1OC42NjY3IDQwVjEzLjMzMzNDNTguNjY2NyAxMC4yODc5IDU2LjM3ODcgOCA1My4zMzMzIDhaIiBmaWxsPSIjN0MzQUVEIi8+PHBhdGggZD0iTTMyIDIwTDM0LjEzMzMgMjYuNEw0MC44IDI2LjRMMzUuODY2NyAzMC4xMzMzTDM3LjQ2NjcgMzYuOEwzMiAzMi44TDI2LjUzMzMgMzYuOEwyOC4xMzMzIDMwLjEzMzNMMjMuMiAyNi44TDI5Ljg2NjcgMjYuNEwzMiAyMFoiIGZpbGw9IiNGQkJGMjQiLz48L3N2Zz4=' },
    { id: 'insignia-review-2', nombre: 'Cronista Urbano', nombre_en: 'Urban Chronicler', descripcion: 'Escribiste 3 reseñas.', descripcion_en: 'You wrote 3 reviews.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB4PSIxMy4zMzMzIiB5PSI4IiB3aWR0aD0iMzcuMzMzMyIgaGVpZ2h0PSI0OCIgcng9IjIuNjY2NjciIGZpbGw9IiMwRDk0ODgiLz48cmVjdCB4PSIxOC42NjY3IiB5PSI4IiB3aWR0aD0iNS4zMzMzMyIgaGVpZ2h0PSI0OCIgZmlsbD0iIzE0QjhBNiIvPjxwYXRoIGQ9Ik0yOS4zMzMzIDI0SDQyLjY2NjciIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMi42NjY2NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTI5LjMzMzMgMzQuNjY2N0g0Mi42NjY3IiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0yOS4zMzMzIDQ1LjMzMzNINDIuNjY2NyIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyLjY2NjY3IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4=' },
    { id: 'insignia-route-1', nombre: 'Trazando Caminos', nombre_en: 'Path Tracer', descripcion: 'Creaste tu primera ruta.', descripcion_en: 'You created your first route.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOCA1MC42NjY3VjEzLjMzMzNMMjQgOEw0MCAxOC42NjY3TDU2IDEzLjMzMzNWNTAuNjY2N0w0MCA1NkwyNCA0NS4zMzMzTDggNTAuNjY2N1oiIGZpbGw9IiMxNkEzNEEiLz48cGF0aCBkPSJNMjQgOEw0MCAxOC42NjY3VjU2IiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMi42NjY2NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTI0IDQ1LjMzMzNWMTMuMzMzMyIgc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjIuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==' },
    { id: 'insignia-route-2', nombre: 'Cartógrafo Experto', nombre_en: 'Expert Cartographer', descripcion: 'Creaste 3 rutas.', descripcion_en: 'You created 3 routes.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIyNi42NjY3IiBmaWxsPSIjRkY5ODAwIi8+PHBhdGggZD0iTTMyIDhsNCA4LTQgOC00LTgtNC04Wm0wIDQ4IDQgLTggLTQgLTggLTQgOC00IDhaTTggMzJsOCA0LTggNC04LTQtOCA0Wm00OCAwLTggNC0wMzE4TDQ4IDMybDgtNCA4LTQtOCA0WiIgZmlsbD0iI0ZGQzEwNyIvPjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjUiIGZpbGw9IiNGRkY4RUEiLz48L3N2Zz4=' },
    { id: 'insignia-route-start', nombre: 'Andanza Iniciada', nombre_en: 'Journey Started', descripcion: 'Comenzaste tu primera ruta.', descripcion_en: 'You started your first route.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTEuMzMzMyA4VjU2IiBzdHJva2U9IiM2RDcyODIiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTExLjMzMzMgMTMuMzMzM0wzMiAyMS4zMzMzTDExLjMzMzMgMjkuMzMzM1YxMy4zMzMzWiIgZmlsbD0iIzRDQTU0RiIvPjwvc3ZnPg==' },
    { id: 'insignia-route-complete', nombre: 'Ruta Completada', nombre_en: 'Route Completed', descripcion: 'Completaste tu primera ruta.', descripcion_en: 'You completed your first route.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzIgNS4zMzMzMUMxNy4yNzIyIDUuMzMzMzEgNS4zMzMzMSAxNy4yNzIyIDUuMzMzMzEgMzJDNS4zMzMzMSA0Ni43MjcgMTcuMjcyMiA1OC42NjY3IDMyIDU4LjY2NjdDNDYuNzI3IDU4LjY2NjcgNTguNjY2NyA0Ni43MjcgNTguNjY2NyAzMkM1OC42NjY3IDE3LjI3MjIgNDYuNzI3IDUuMzMzMzEgMzIgNS4zMzMzMVoiIGZpbGw9IiNGQkNGMkYiLz48cGF0aCBkPSJNMjYuNjY2NyAzMkwyMS4zMzMzIDM3LjMzMzNMMTggMzQuNjY2N000NS4zMzMzIDI0TDI2LjY2NjcgNDIuNjY2N0wyMS4zMzMzIDM3LjMzMzMiIHN0cm9rZT0iIzQ2NEQ1NyIgc3Ryb2tlLXdpZHRoPSI1LjMzMzMzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=' },
];
=======
    { id: 'insignia-fav-1', nombre: 'Corazón de Explorador', nombre_en: 'Explorer\'s Heart', descripcion: 'Guardaste tu primer lugar favorito.', descripcion_en: 'You saved your first favorite place.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzIgNTguNjY2N0wyOC44IDU1LjQ2NjdDMTMuNiA0Mi4xMzMzIDUuMzMzMzMgMzQuNjY2NyA1LjMzMzMzIDI1LjZDNS4zMzMzMyAxOC4yNjY3IDExLjMzMzMgMTIuMjY2NyAxOC42NjY3IDEyLjI2NjdDMjMuMiAxMi4yNjY3IDI3LjQ2NjcgMTQuNTMzMyAzMC4xMzMzIDE4LjEzMzNMMzIgMjAuNjY2N0wzMy44NjY3IDE4LjEzMzNDMzYuNTMzMyAxNC41MzMzIDQwLjggMTIuMjY2NyA0NS4zMzMzIDEyLjI2NjdDNTIuNjY2NyAxMi4yNjY3IDU4LjY2NjcgMTguMjY2NyA1OC42NjY3IDI1LjZDNTguNjY2NyAzNC42NjY3IDUwLjQgNDIuMTMzMyAzNS4yIDU1LjQ2NjdMMzIgNTguNjY2N1oiIGZpbGw9IiNGOTczMTYiLz48cGF0aCBkPSJNMzIgMTguNjY2N0MyOC4zMTgxIDE4LjY2NjcgMjUuMzMzMyAyMS42NTE1IDI1LjMzMzMgMjUuMzMzM0MyNS4zMzMzIDI3LjkxODkgMjcuNDQyOCAzMi4xMTI0IDMyIDM3LjMzMzNDMzYuNTU3MiAzMi4xMTI0IDM4LjY2NjcgMjcuOTE4OSAzOC42NjY3IDI1LjMzMzNDMzguNjY2NyAyMS42NTE1IDM1LjY4MTkgMTguNjY2NyAzMiAxOC42NjY3Wk0zMiAyOEMzMC41MjcyIDI4IDI5LjMzMzMgMjYuODA2MSAyOS4zMzMzIDI1LjMzMzNDMjkuMzMzMyAyMy44NjA2IDMwLjUyNzIgMjIuNjY2NyAzMiAyMi42NjY3QzMzLjQ3MjggMjIuNjY2NyAzNC42NjY3IDIzLjg2MDYgMzQuNjY2NyAyNS4zMzMzQzM0LjY2NjcgMjYuODA2MSAzMy40NzI4IDI4IDMyIDI4WiIgZmlsbD0id2hpdGUiLz48L3N2Zz4=' },
    { id: 'insignia-fav-2', nombre: 'Coleccionista Cultural', nombre_en: 'Cultural Collector', descripcion: 'Guardaste 5 lugares favoritos.', descripcion_en: 'You saved 5 favorite places.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNS4zMzMzMyA1Nkg1OC42NjY3IiBzdHJva2U9IiM5MjQwMEUiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHJlY3QgeD0iMTAuNjY2NyIgeT0iMjQiIHdpZHRoPSI0Mi42NjY3IiBoZWlnaHQ9IjMyIiBmaWxsPSIjRkJCRjI0Ii8+PHBhdGggZD0iTTEwLjY2NjcgMjRMMzIgOEw1My4zMzMzIDI0SDEwLjY2NjdaIiBmaWxsPSIjRDk3NzA2Ii8+PHJlY3QgeD0iMTYiIHk9IjI5LjMzMzMiIHdpZHRoPSI4IiBoZWlnaHQ9IjIxLjMzMzMiIGZpbGw9IiNGRGU2OEEiLz48cmVjdCB4PSIyOCIgeT0iMjkuMzMzMyIgd2lkdGg9IjgiIGhlaWdodD0iMjEuMzMzMyIgZmlsbD0iI0ZERSY4QSIvPjxyZWN0IHg9IjQwIiB5PSIyOS4zMzMzIiB3aWR0aD0iOCIgaGVpZHRoPSIyMS4zMzMzIiBmaWxsPSIjRkRFNjhBIi8+PC9zdmc+' },
    { id: 'insignia-fav-3', nombre: 'Curador de la Ciudad', nombre_en: 'City Curator', descripcion: 'Guardaste 10 lugares favoritos.', descripcion_en: 'You saved 10 favorite places.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzIgNS4zMzMzMUw4IDE2VjMyQzggNDYuNCAxOC4xMzMzIDU3LjYgMzIgNjEuMzMzM0M0NS44NjY3IDU3LjYgNTYgNDYuNCA1NiAzMlYxNkwzMiA1LjMzMzMxWiIgZmlsbD0iIzI1NjNFQiIvPjxwYXRoIGQ9Ik0zMiAyMS4zMzMzQzI5LjA1NDUgMjEuMzMzMyAyNi42NjY3IDIzLjcyMTIgMjYuNjY2NyAyNi42NjY3VjM0LjY2NjdIMzcuMzMzM1YyNi42NjY3QzM3LjMzMzMgMjMuNzIxMiAzNC45NDU1IDIxLjMzMzMgMzIgMjEuMzMzM1oiIGZpbGw9IiNEMUQ1REIiLz48cGF0aCBkPSJNMjEuMzMzMyAzNC42NjY3SDQyLjY2NjdWNDIuNjY2N0gyMS4zMzMzVjM0LjY2NjdaIiBmaWxsPSIjOUNBM0FGIi8+PHBhdGggZD0iTTI5LjMzMzMgNDIuNjY2N1Y0OEgzNC42NjY3VjQyLjY2NjciIHN0cm9rZT0iI0QxRDVEQiIgc3Ryb2tlLXdpZHRoPSIyLjY2NjY3IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=' },
    { id: 'insignia-review-1', nombre: 'Voz Crítica', nombre_en: 'Critical Voice', descripcion: 'Escribiste tu primera reseña.', descripcion_en: 'You wrote your first review.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTMuMzMzMyA4SDEwLjY2NjdDNy42MjEyOSA4IDUuMzMzMzMgMTAuMjg3OSA1LjMzMzMzIDEzLjMzMzNWNDBDNS4zMzMzMyA0My4wNDU0IDcuNjIxMjkgNDUuMzMzMyAxMC42NjY3IDQ1LjMzMzNIMjEuMzMzM1Y1Nkw0MCA0NS4zMzMzSDUzLjMzMzNDNTYuMzc4NyA0NS4zMzMzIDU4LjY2NjcgNDMuMDQ1NCA1OC42NjY3IDQwVjEzLjMzMzNDNTguNjY2NyAxMC4yODc5IDU2LjM3ODcgOCA1My4zMzMzIDhaIiBmaWxsPSIjN0MzQUVEIi8+PHBhdGggZD0iTTMyIDIwTDM0LjEzMzMgMjYuNEw0MC44IDI2LjRMMzUuODY2NyAzMC4xMzMzTDM3LjQ2NjcgMzYuOEwzMiAzMi44TDI2LjUzMzMgMzYuOEwyOC4xMzMzIDMwLjEzMzNMMjMuMiAyNi44TDI5Ljg2NjcgMjYuNEwzMiAyMFoiIGZpbGw9IiNGQkJGMjQiLz48L3N2Zz4=' },
    { id: 'insignia-review-2', nombre: 'Cronista Urbano', nombre_en: 'Urban Chronicler', descripcion: 'Escribiste 3 reseñas.', descripcion_en: 'You wrote 3 reviews.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB4PSIxMy4zMzMzIiB5PSI4IiB3aWR0aD0iMzcuMzMzMyIgaGVpZ2h0PSI0OCIgcng9IjIuNjY2NjciIGZpbGw9IiMwRDk0ODgiLz48cmVjdCB4PSIxOC42NjY3IiB5PSI4IiB3aWR0aD0iNS4zMzMzMyIgaGVpZ2h0PSI0OCIgZmlsbD0iIzE0QjhBNiIvPjxwYXRoIGQ9Ik0yOS4zMzMzIDI0SDQyLjY2NjciIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMi42NjY2NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTI5LjMzMzMgMzQuNjY2N0g0Mi42NjY3IiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0yOS4zMzMzIDQ1LjMzMzNINDIuNjY2NyIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyLjY2NjY3IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4=' },
    { id: 'insignia-route-1', nombre: 'Trazando Caminos', nombre_en: 'Path Tracer', descripcion: 'Creaste tu primera ruta.', descripcion_en: 'You created your first route.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOCA1MC42NjY3VjEzLjMzMzNMMjQgOEw0MCAxOC42NjY3TDU2IDEzLjMzMzNWNTAuNjY2N0w0MCA1NkwyNCA0NS4zMzMzTDggNTAuNjY2N1oiIGZpbGw9IiMxNkEzNEEiLz48cGF0aCBkPSJNMjQgOEw0MCAxOC42NjY3VjU2IiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMi42NjY2NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTI0IDQ1LjMzMzNWMTMuMzMzMyIgc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjIuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==' },
    { id: 'insignia-route-2', nombre: 'Cartógrafo Experto', nombre_en: 'Expert Cartographer', descripcion: 'Creaste 3 rutas.', descripcion_en: 'You created 3 routes.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIyNi42NjY3IiBmaWxsPSIjRkY5ODAwIi8+PHBhdGggZD0iTTMyIDhsNCA4LTQgOC00LTgtNC04Wm0wIDQ4IDQgLTggLTQgLTggLTQgOC00IDhaTTggMzJsOCA0LTggNC04LTQtOCA0Wm00OCAwLTggNC4wMzE4TDQ4IDMybDgtNCA4LTQtOCA0WiIgZmlsbD0iI0ZGQzEwNyIvPjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjUiIGZpbGw9IiNGRkY4RUEiLz48L3N2Zz4=' },
    { id: 'insignia-route-start', nombre: 'Andanza Iniciada', nombre_en: 'Journey Started', descripcion: 'Comenzaste tu primera ruta.', descripcion_en: 'You started your first route.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTEuMzMzMyA4VjU2IiBzdHJva2U9IiM2RDcyODIiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTExLjMzMzMgMTMuMzMzM0wzMiAyMS4zMzMzTDExLjMzMzMgMjkuMzMzM1YxMy4zMzMzWiIgZmlsbD0iIzRDQTU0RiIvPjwvc3ZnPg==' },
    { id: 'insignia-route-complete', nombre: 'Ruta Completada', nombre_en: 'Route Completed', descripcion: 'Completaste tu primera ruta.', descripcion_en: 'You completed your first route.', icono: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzIgNS4zMzMzMUMxNy4yNzIyIDUuMzMzMzEgNS4zMzMzMSAxNy4yNzIyIDUuMzMzMzEgMzJDNS4zMzMzMSA0Ni43MjcgMTcuMjcyMiA1OC42NjY3IDMyIDU4LjY2NjdDNDYuNzI3IDU4LjY2NjcgNTguNjY2NyA0Ni43MjcgNTguNjY2NyAzMkM1OC42NjY3IDE3LjI3MjIgNDYuNzI3IDUuMzMzMzEgMzIgNS4zMzMzMVoiIGZpbGw9IiNGQkNGMkYiLz48cGF0aCBkPSJNMjYuNjY2NyAzMkwyMS4zMzMzIDM3LjMzMzNMMTggMzQuNjY2N000NS4zMzMzIDI0TDI2LjY2NjcgNDIuNjY2N0wyMS4zMzMzIDM3LjMzMzMiIHN0cm9rZT0iIzQ2NEQ1NyIgc3Ryb2tlLXdpZHRoPSI1LjMzMzMzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=' },
];
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
