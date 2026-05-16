const marilynShows = [
  ["Juventud en peligro", "2026-05-06", "15:00", ["#e8b4bc", "#31343f"]],
  ["Juventud en peligro", "2026-05-06", "21:00", ["#e8b4bc", "#31343f"]],
  ["Mientras la ciudad duerme", "2026-05-06", "18:00", ["#232323", "#b9b7ad"]],
  ["Mientras la ciudad duerme", "2026-05-07", "15:00", ["#232323", "#b9b7ad"]],
  ["Juventud en peligro", "2026-05-07", "18:00", ["#e8b4bc", "#31343f"]],
  ["Tempestad de pasiones", "2026-05-08", "15:00", ["#8b2432", "#27384a"]],
  ["Almas desesperadas", "2026-05-08", "18:00", ["#384257", "#c98b73"]],
  ["Almas desesperadas", "2026-05-09", "15:00", ["#384257", "#c98b73"]],
  ["Los caballeros las prefieren rubias", "2026-05-09", "18:00", ["#d85087", "#f0c646"]],
  ["Almas perdidas", "2026-05-10", "15:00", ["#2d8aaa", "#6c5a37"]],
  ["Los caballeros las prefieren rubias", "2026-05-10", "21:00", ["#d85087", "#f0c646"]],
  ["Mientras la ciudad duerme", "2026-05-12", "15:00", ["#232323", "#b9b7ad"]],
  ["Tempestad de pasiones", "2026-05-12", "18:00", ["#8b2432", "#27384a"]],
  ["Los inadaptados", "2026-05-13", "15:00", ["#8b8373", "#2f3228"]],
  ["Tempestad de pasiones", "2026-05-13", "21:00", ["#8b2432", "#27384a"]],
  ["La adorable pecadora", "2026-05-14", "15:00", ["#d28b3f", "#254f8b"]],
  ["Almas desesperadas", "2026-05-14", "21:00", ["#384257", "#c98b73"]],
  ["Almas perdidas", "2026-05-15", "15:00", ["#2d8aaa", "#6c5a37"]],
  ["Almas perdidas", "2026-05-15", "21:00", ["#2d8aaa", "#6c5a37"]],
  ["Una Eva y dos Adanes", "2026-05-15", "18:00", ["#111827", "#e7b8bf"]],
  ["La adorable pecadora", "2026-05-16", "14:30", ["#d28b3f", "#254f8b"]],
  ["La malvada", "2026-05-16", "17:30", ["#2c2c2c", "#b8b8b8"]],
  ["Los caballeros las prefieren rubias", "2026-05-16", "21:00", ["#d85087", "#f0c646"]],
  ["La malvada", "2026-05-17", "14:30", ["#2c2c2c", "#b8b8b8"]],
  ["Una Eva y dos Adanes", "2026-05-17", "18:00", ["#111827", "#e7b8bf"]],
  ["La comezón del séptimo año", "2026-05-17", "21:00", ["#f0efe8", "#bd2d25"]],
  ["Torrente pasional", "2026-05-19", "15:00", ["#007f72", "#bd2d25"]],
  ["Torrente pasional", "2026-05-19", "21:00", ["#007f72", "#bd2d25"]],
  ["Los inadaptados", "2026-05-19", "18:00", ["#8b8373", "#2f3228"]],
  ["La comezón del séptimo año", "2026-05-20", "15:00", ["#f0efe8", "#bd2d25"]],
  ["Torrente pasional", "2026-05-20", "18:00", ["#007f72", "#bd2d25"]],
  ["La malvada", "2026-05-20", "20:30", ["#2c2c2c", "#b8b8b8"]],
  ["La comezón del séptimo año", "2026-05-21", "18:00", ["#f0efe8", "#bd2d25"]],
  ["Una Eva y dos Adanes", "2026-05-23", "18:00", ["#111827", "#e7b8bf"]],
  ["La adorable pecadora", "2026-05-24", "18:00", ["#d28b3f", "#254f8b"]],
  ["Los inadaptados", "2026-05-26", "21:00", ["#8b8373", "#2f3228"]],
  ["Los caballeros las prefieren rubias", "2026-05-27", "15:00", ["#d85087", "#f0c646"]],
  ["La comezón del séptimo año", "2026-05-27", "18:00", ["#f0efe8", "#bd2d25"]],
  ["Una Eva y dos Adanes", "2026-05-27", "21:00", ["#111827", "#e7b8bf"]],
].map(([title, date, time, colors]) => ({
  title,
  venue: "Teatro San Martín, Sala Leopoldo Lugones",
  establishment: "Teatro San Martín",
  type: "Centro cultural",
  neighborhood: "San Nicolás",
  date,
  time,
  price: 9000,
  format: "Estudiantes y jubilados $5.000",
  source: "Complejo Teatral BA",
  sourceUrl: "https://complejoteatral.gob.ar/ver/Eternamente-Marilyn",
  updated: "",
  colors,
}));

const ivanFundShows = [
  ["El mensaje", "Palacio Libertad, Auditorio 513", "2026-05-02", "17:00", ["#2f3228", "#c9a56a"]],
  ["Vendrán lluvias suaves", "Palacio Libertad, Auditorio 513", "2026-05-02", "19:30", ["#4b6f70", "#d6c7a1"]],
  ["Los labios", "Palacio Libertad, Sala Manuel Antín", "2026-05-03", "15:30", ["#9b4a4a", "#2d3338"]],
  ["AB", "Palacio Libertad, Sala Manuel Antín", "2026-05-03", "18:00", ["#3d4f79", "#dbb13f"]],
  ["Hoy no tuve miedo", "Palacio Libertad, Sala Manuel Antín", "2026-05-08", "17:00", ["#5d6b58", "#d9cbb0"]],
  ["Me perdí hace una semana", "Palacio Libertad, Sala Manuel Antín", "2026-05-08", "19:30", ["#7b5d4a", "#d7c17f"]],
  ["Piedra Noche", "Palacio Libertad, Auditorio 513", "2026-05-09", "17:00", ["#111827", "#5d7590"]],
  ["Toublanc", "Palacio Libertad, Auditorio 513", "2026-05-09", "19:30", ["#f0efe8", "#6d7f8e"]],
  ["La risa", "Palacio Libertad, Sala Manuel Antín", "2026-05-10", "18:00", ["#bd2d25", "#20201e"]],
].map(([title, venue, date, time, colors]) => ({
  title,
  venue,
  establishment: "Palacio Libertad",
  type: "Centro cultural",
  neighborhood: "San Nicolás",
  date,
  time,
  price: 0,
  format: "Ingreso por orden de llegada",
  source: "Palacio Libertad",
  sourceUrl: "https://palaciolibertad.gob.ar/events/retrospectiva-ivan-fund/",
  updated: "",
  colors,
}));

const gaumontShows = [
  [754, "Una canción para mi tierra", "2026-05-03", "18:45", "2D-Castellano"],
  [740, "Invasión", "2026-05-03", "19:00", "2D-Castellano"],
  [755, "Plata o Mierda", "2026-05-03", "20:15", "2D-Castellano"],
  [756, "Hasta que la verdad los separe", "2026-05-03", "21:00", "2D-Castellano"],
  [753, "Torrente Presidente", "2026-05-03", "21:30", "2D-Castellano"],
  [727, "Instante", "2026-05-03", "22:15", "2D-Castellano"],
  [572, "La virgen de la tosquera", "2026-05-03", "22:30", "2D-Castellano"],
  [753, "Torrente Presidente", "2026-05-04", "14:00", "2D-Castellano"],
  [732, "Mujeres, al final de este viaje", "2026-05-04", "14:15", "2D-Castellano"],
  [625, "Parque Lezama", "2026-05-04", "14:30", "2D-Castellano"],
  [696, "Playa de lobos", "2026-05-04", "15:45", "2D-Castellano"],
  [729, "El agente secreto", "2026-05-04", "16:00", "2D-Subtitulado"],
  [710, "La casaca de Dios", "2026-05-04", "16:45", "2D-Castellano"],
  [611, "Nuestra Tierra", "2026-05-04", "17:45", "2D-Castellano"],
  [754, "Una canción para mi tierra", "2026-05-04", "18:45", "2D-Castellano"],
  [741, "Competencia de Ficción - Bloque 1", "2026-05-04", "19:00", "2D-Castellano"],
  [755, "Plata o Mierda", "2026-05-04", "20:15", "2D-Castellano"],
  [756, "Hasta que la verdad los separe", "2026-05-04", "21:00", "2D-Castellano"],
  [753, "Torrente Presidente", "2026-05-04", "21:30", "2D-Castellano"],
  [727, "Instante", "2026-05-04", "22:15", "2D-Castellano"],
  [572, "La virgen de la tosquera", "2026-05-04", "22:30", "2D-Castellano"],
  [753, "Torrente Presidente", "2026-05-05", "14:00", "2D-Castellano"],
  [732, "Mujeres, al final de este viaje", "2026-05-05", "14:15", "2D-Castellano"],
  [625, "Parque Lezama", "2026-05-05", "14:30", "2D-Castellano"],
  [696, "Playa de lobos", "2026-05-05", "15:45", "2D-Castellano"],
  [710, "La casaca de Dios", "2026-05-05", "16:45", "2D-Castellano"],
  [611, "Nuestra Tierra", "2026-05-05", "17:45", "2D-Castellano"],
  [754, "Una canción para mi tierra", "2026-05-05", "18:45", "2D-Castellano"],
  [742, "Competencia de Documental - Bloque 1", "2026-05-05", "19:00", "2D-Castellano"],
  [755, "Plata o Mierda", "2026-05-05", "20:15", "2D-Castellano"],
  [756, "Hasta que la verdad los separe", "2026-05-05", "21:00", "2D-Castellano"],
  [758, "Te van a matar", "2026-05-05", "22:00", "2D-Subtitulado"],
  [727, "Instante", "2026-05-05", "22:15", "2D-Castellano"],
  [572, "La virgen de la tosquera", "2026-05-05", "22:30", "2D-Castellano"],
  [753, "Torrente Presidente", "2026-05-06", "14:00", "2D-Castellano"],
  [732, "Mujeres, al final de este viaje", "2026-05-06", "14:15", "2D-Castellano"],
  [625, "Parque Lezama", "2026-05-06", "14:30", "2D-Castellano"],
  [696, "Playa de lobos", "2026-05-06", "15:45", "2D-Castellano"],
  [729, "El agente secreto", "2026-05-06", "16:00", "2D-Subtitulado"],
  [710, "La casaca de Dios", "2026-05-06", "16:45", "2D-Castellano"],
  [611, "Nuestra Tierra", "2026-05-06", "17:45", "2D-Castellano"],
  [754, "Una canción para mi tierra", "2026-05-06", "18:45", "2D-Castellano"],
  [743, "Competencia de Ficción - Bloque 2", "2026-05-06", "19:00", "2D-Castellano"],
  [755, "Plata o Mierda", "2026-05-06", "20:15", "2D-Castellano"],
  [756, "Hasta que la verdad los separe", "2026-05-06", "21:00", "2D-Castellano"],
  [753, "Torrente Presidente", "2026-05-06", "21:30", "2D-Castellano"],
  [727, "Instante", "2026-05-06", "22:15", "2D-Castellano"],
  [572, "La virgen de la tosquera", "2026-05-06", "22:30", "2D-Castellano"],
  [744, "Competencia de Documental - Bloque 2", "2026-05-07", "19:00", "2D-Castellano"],
  [745, "Moebius", "2026-05-08", "19:00", "2D-Castellano"],
].map(([filmId, title, date, time, format]) => ({
  title,
  venue: "Cine Gaumont",
  establishment: "Cine Gaumont",
  type: "Independiente",
  neighborhood: "Congreso",
  date,
  time,
  price: null,
  format,
  source: "Cine Gaumont",
  sourceUrl: `https://www.cinegaumont.ar/pelicula?filmid=${filmId}`,
  updated: "",
  posterUrl: `https://www.cinegaumont.ar/Uploads/i${filmId}.jpg`,
  colors: ["#bd2d25", "#241f1b"],
}));

const shows = [
  ...marilynShows,
  ...ivanFundShows,
  ...gaumontShows,
  ...(window.commercialChainShows || []),
  {
    title: "Bajo el poder de la maldad",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-02",
    time: "15:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#27384a", "#bd2d25"],
  },
  {
    title: "La momia",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-02",
    time: "18:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#6c5a37", "#20201e"],
  },
  {
    title: "Las tres caras del miedo",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-02",
    time: "21:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#254f8b", "#111827"],
  },
  {
    title: "La momia",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-03",
    time: "15:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#6c5a37", "#20201e"],
  },
  {
    title: "Las tres caras del miedo",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-03",
    time: "18:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#254f8b", "#111827"],
  },
  {
    title: "Bajo el poder de la maldad",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-03",
    time: "21:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#27384a", "#bd2d25"],
  },
  {
    title: "Las tres caras del miedo",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-05",
    time: "15:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#254f8b", "#111827"],
  },
  {
    title: "Bajo el poder de la maldad",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-05",
    time: "18:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#27384a", "#bd2d25"],
  },
  {
    title: "La momia",
    venue: "Teatro San Martín, Sala Leopoldo Lugones",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-05",
    time: "21:00",
    price: 9000,
    format: "Estudiantes y jubilados $5.000",
    source: "Complejo Teatral BA",
    sourceUrl: "https://complejoteatral.gob.ar/ver/Boris-Karloff%3A-el-hombre-y-la-bestia%20-%20Parte%202",
    updated: "",
    colors: ["#6c5a37", "#20201e"],
  },
  {
    title: "Duna: Parte dos",
    venue: "Hoyts Abasto",
    type: "Hoyts",
    neighborhood: "Balvanera",
    date: "2026-05-07",
    time: "20:45",
    price: 7600,
    format: "IMAX / Subtitulada",
    source: "Web de sala",
    updated: "hace 40 min",
    colors: ["#254f8b", "#d2a24a"],
  },
  {
    title: "La ciénaga",
    venue: "Malba Cine",
    type: "Museo",
    neighborhood: "Palermo",
    date: "2026-05-08",
    time: "19:00",
    price: 4500,
    format: "Ciclo Lucrecia Martel",
    source: "Malba",
    updated: "hace 1 día",
    colors: ["#007f72", "#2e3631"],
  },
  {
    title: "Perfect Days",
    venue: "Cine Arte Cacodelphia",
    type: "Independiente",
    neighborhood: "San Nicolás",
    date: "2026-05-08",
    time: "21:30",
    price: 3900,
    format: "Subtitulada",
    source: "Carga manual",
    updated: "hace 3 h",
    colors: ["#b84c33", "#384257"],
  },
  {
    title: "Cortos argentinos recientes",
    venue: "Centro Cultural Recoleta",
    type: "Centro cultural",
    neighborhood: "Recoleta",
    date: "2026-05-09",
    time: "17:00",
    price: 0,
    format: "Programa doble",
    source: "Agenda GCBA",
    updated: "hace 5 h",
    colors: ["#dbb13f", "#005e7a"],
  },
  {
    title: "El ciudadano",
    venue: "Museo del Cine",
    type: "Museo",
    neighborhood: "La Boca",
    date: "2026-05-10",
    time: "16:00",
    price: 1200,
    format: "Copia restaurada",
    source: "Museo del Cine",
    updated: "hace 1 día",
    colors: ["#222222", "#b0a18a"],
  },
  {
    title: "Robot Dreams",
    venue: "Cinemark Palermo",
    type: "Cinemark",
    neighborhood: "Palermo",
    date: "2026-05-10",
    time: "14:20",
    price: 6900,
    format: "Castellano",
    source: "Web de sala",
    updated: "hace 25 min",
    colors: ["#e65b3a", "#2d8aaa"],
  },
  {
    title: "Las cosas indefinidas",
    venue: "El Cultural San Martín",
    type: "Centro cultural",
    neighborhood: "San Nicolás",
    date: "2026-05-11",
    time: "20:00",
    price: 2500,
    format: "Nacional",
    source: "Agenda cultural",
    updated: "hace 6 h",
    colors: ["#7d4f9f", "#2f3228"],
  },
  {
    title: "Tótem",
    venue: "Espacio INCAA Cine York",
    type: "Independiente",
    neighborhood: "Vicente López",
    date: "2026-05-12",
    time: "19:45",
    price: 1600,
    format: "Latinoamericana",
    source: "INCAA",
    updated: "hace 2 días",
    colors: ["#008b75", "#cf7940"],
  },
  {
    title: "Metrópolis musicalizada",
    venue: "Usina del Arte",
    type: "Centro cultural",
    neighborhood: "La Boca",
    date: "2026-05-12",
    time: "20:30",
    price: 0,
    format: "Cine concierto",
    source: "Usina del Arte",
    updated: "hace 4 h",
    colors: ["#27384a", "#d7c17f"],
  },
];

shows
  .filter((show) => show.venue === "Teatro San Martín, Sala Leopoldo Lugones")
  .forEach((show) => {
    show.establishment = "Teatro San Martín";
  });

const posterUrls = {
  "Almas desesperadas": "https://upload.wikimedia.org/wikipedia/en/2/23/Don%27t_bother_to_knock.jpg",
  "Almas perdidas": "https://upload.wikimedia.org/wikipedia/en/a/a0/River_of_No_Return_%281954%29_film_poster.jpg",
  "Bajo el poder de la maldad": "https://upload.wikimedia.org/wikipedia/en/c/c7/The_Sorcerers_FilmPoster.jpeg",
  "Duna: Parte dos": "https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg",
  "El ciudadano": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Citizen_Kane_poster%2C_1941_%28Style_B%2C_unrestored%29.jpg",
  "El hijo de Frankenstein": "https://en.wikipedia.org/wiki/Special:Redirect/file/Son_of_Frankenstein_(1939_poster).jpg",
  "Juventud en peligro": "https://upload.wikimedia.org/wikipedia/en/7/77/Dangerous_Years_1947_poster.png",
  "La adorable pecadora": "https://upload.wikimedia.org/wikipedia/en/b/bc/Lets_make_love.jpeg",
  "La comezón del séptimo año": "https://upload.wikimedia.org/wikipedia/en/d/dc/The_Seven_Year_Itch.png",
  "La ciénaga": "https://upload.wikimedia.org/wikipedia/en/0/02/Lacienagaposter.jpg",
  "La malvada": "https://upload.wikimedia.org/wikipedia/commons/a/a7/All_About_Eve_%281950_poster_-_retouch%29.jpg",
  "La mascara de Fu Manchu": "https://en.wikipedia.org/wiki/Special:Redirect/file/The_Mask_of_Fu_Manchu_(1932_film_poster).jpg",
  "La momia": "https://upload.wikimedia.org/wikipedia/commons/6/6b/The_Mummy_1932_film_poster.jpg",
  "Las tres caras del miedo": "https://upload.wikimedia.org/wikipedia/en/b/b0/Black-sabbath-film-poster.jpg",
  "Los caballeros las prefieren rubias": "https://upload.wikimedia.org/wikipedia/en/3/32/Gentlemen_Prefer_Blondes_%281953%29_film_poster.jpg",
  "Los delincuentes": "https://en.wikipedia.org/wiki/Special:Redirect/file/The_Delinquents_(2023_film)_poster.jpg",
  "Los inadaptados": "https://upload.wikimedia.org/wikipedia/en/4/4b/Misfits3423.jpg",
  "Mientras la ciudad duerme": "https://upload.wikimedia.org/wikipedia/commons/a/a0/The_Asphalt_Jungle_%281950_poster%29.jpg",
  "Metrópolis musicalizada": "https://upload.wikimedia.org/wikipedia/en/9/97/Metropolis_%28German_three-sheet_poster%29.jpg",
  "Perfect Days": "https://upload.wikimedia.org/wikipedia/en/c/c9/Perfect_Days_poster.jpg",
  "Robot Dreams": "https://upload.wikimedia.org/wikipedia/en/a/ac/Robot_Dreams_%28film%29_poster.jpg",
  "Tempestad de pasiones": "https://upload.wikimedia.org/wikipedia/en/0/02/Clash_by_Night_poster.jpg",
  "Tótem": "https://upload.wikimedia.org/wikipedia/en/b/bc/T%C3%B3tem_film_poster.jpg",
  "Torrente pasional": "https://upload.wikimedia.org/wikipedia/en/4/43/Niagara_poster.jpg",
  "Una Eva y dos Adanes": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Some_Like_It_Hot_%281959_poster%29.png",
  "Las cosas indefinidas": "https://res.cloudinary.com/dzndglyjr/image/upload/v1760216766/cinenacional/posters/9803/poster.jpg",
};

const titleAliases = new Map(
  [
    ["Mortal Kombat 2", "Mortal Kombat II"],
    ["Mortal Kombat Ii", "Mortal Kombat II"],
    ["MORTAL KOMBAT II", "Mortal Kombat II"],
    ["Super Mario Galaxy: la Pelicula", "Super Mario Galaxy: La Pel\u00edcula"],
    ["Super Mario Galaxy: la Pel\u00edcula", "Super Mario Galaxy: La Pel\u00edcula"],
    ["Super Mario Galaxy:La Pelicula", "Super Mario Galaxy: La Pel\u00edcula"],
    ["SUPER MARIO GALAXY:LA PELICULA", "Super Mario Galaxy: La Pel\u00edcula"],
    ["Michael: la Historia de Michael Jackson", "Michael"],
    ["Mandalorian y Grogu", "Star Wars: The Mandalorian and Grogu"],
    ["Star Wars: Mandalorian y Grogu", "Star Wars: The Mandalorian and Grogu"],
    ["The Mandalorian And Grogu", "Star Wars: The Mandalorian and Grogu"],
    ["Umamusume: Pretty Derby &#8211; The Beginning Of a New Era", "Umamusume: Pretty Derby"],
    ["Calle Malaga", "Calle M\u00e1laga"],
  ].map(([variant, canonical]) => [titleKey(variant), canonical])
);

function normalizeMovieTitle(title) {
  return titleAliases.get(titleKey(title)) || title;
}

shows.forEach((show) => {
  show.originalTitle = show.originalTitle || show.title;
  show.title = normalizeMovieTitle(show.title);
  show.posterUrl = show.posterUrl || posterUrls[show.title] || "";
  show.establishment = show.establishment || show.venue;
});

const establishmentLocations = {
  "Cine Gaumont": {
    address: "Av. Rivadavia 1635, CABA",
    neighborhood: "Congreso",
    lat: -34.6096,
    lng: -58.3912,
  },
  "Teatro San Martín": {
    address: "Av. Corrientes 1530, CABA",
    neighborhood: "San Nicolás",
    lat: -34.6043,
    lng: -58.3894,
  },
  "Palacio Libertad": {
    address: "Sarmiento 151, CABA",
    neighborhood: "San Nicolás",
    lat: -34.6031,
    lng: -58.3705,
  },
  "Hoyts Abasto": {
    address: "Av. Corrientes 3247, CABA",
    neighborhood: "Balvanera",
    lat: -34.6031,
    lng: -58.4108,
  },
  "Cinemark Caballito": {
    address: "Av. La Plata 96, CABA",
    neighborhood: "Caballito",
    lat: -34.6159,
    lng: -58.4286,
  },
  "Hoyts DOT": {
    address: "Vedia 3626, Shopping DOT, CABA",
    neighborhood: "Saavedra",
    lat: -34.5459,
    lng: -58.4878,
  },
  "Cinemark Puerto Madero": {
    address: "Av. Alicia Moreau de Justo 1920, CABA",
    neighborhood: "Puerto Madero",
    lat: -34.621,
    lng: -58.3648,
  },
  "Multiplex Lavalle": {
    address: "Lavalle 780, CABA",
    neighborhood: "San NicolÃ¡s",
    lat: -34.6022,
    lng: -58.3765,
  },
  "Multiplex Belgrano": {
    address: "Vuelta de Obligado 2199, CABA",
    neighborhood: "Belgrano",
    lat: -34.5625,
    lng: -58.4566,
  },
  "Atlas Caballito": {
    address: "Av. Rivadavia 5071, CABA",
    neighborhood: "Caballito",
    lat: -34.6181,
    lng: -58.4388,
  },
  "Atlas Alcorta": {
    address: "JerÃ³nimo Salguero 3172, CABA",
    neighborhood: "Palermo",
    lat: -34.5774,
    lng: -58.4039,
  },
  "Atlas Patio Bullrich": {
    address: "Posadas 1245, CABA",
    neighborhood: "Retiro",
    lat: -34.5887,
    lng: -58.3835,
  },
  "Atlas Flores": {
    address: "Rivera Indarte 44, CABA",
    neighborhood: "Flores",
    lat: -34.6306,
    lng: -58.4641,
  },
  "Atlas Liniers": {
    address: "Av. Rivadavia 11526, CABA",
    neighborhood: "Liniers",
    lat: -34.6395,
    lng: -58.5249,
  },
  "Malba Cine": {
    address: "Av. Figueroa Alcorta 3415, CABA",
    neighborhood: "Palermo",
    lat: -34.5767,
    lng: -58.4038,
  },
  "Cine Arte Cacodelphia": {
    address: "Av. Roque Sáenz Peña 1150, CABA",
    neighborhood: "San Nicolás",
    lat: -34.6042,
    lng: -58.3815,
  },
  "Centro Cultural Recoleta": {
    address: "Junín 1930, CABA",
    neighborhood: "Recoleta",
    lat: -34.5876,
    lng: -58.3938,
  },
  "Museo del Cine": {
    address: "Agustín R. Caffarena 51, CABA",
    neighborhood: "La Boca",
    lat: -34.6282,
    lng: -58.3638,
  },
  "Cinemark Palermo": {
    address: "Beruti 3399, CABA",
    neighborhood: "Palermo",
    lat: -34.5882,
    lng: -58.4106,
  },
  "El Cultural San Martín": {
    address: "Sarmiento 1551, CABA",
    neighborhood: "San Nicolás",
    lat: -34.6061,
    lng: -58.3886,
  },
  "Espacio INCAA Cine York": {
    address: "Juan Bautista Alberdi 895, Vicente López",
    neighborhood: "Vicente López",
    lat: -34.5297,
    lng: -58.4745,
  },
  "Usina del Arte": {
    address: "Agustín R. Caffarena 1, CABA",
    neighborhood: "La Boca",
    lat: -34.6287,
    lng: -58.3626,
  },
};

const movieCatalog = [
  ...new Set([
    ...Object.keys(posterUrls),
    ...shows
      .map((show) => show.title)
      .filter((title) => title !== "Cortos argentinos recientes"),
  ]),
].sort((a, b) => a.localeCompare(b));

const sources = [
  ["Cadenas comerciales", "Cinemark/Hoyts, Multiplex y Atlas"],
  ["Complejo Teatral BA", "Programación de sala"],
  ["Palacio Libertad", "Retrospectiva Iván Fund"],
  ["Cine Gaumont", "Cartelera oficial"],
  ["INCAA / Gaumont", "Feed o carga mixta"],
  ["Agenda GCBA", "API / scraping"],
  ["Museos y centros culturales", "Carga curada"],
  ["Cineclubs", "Formulario editorial"],
];

const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const monthNames = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
let weekOffset = 0;
const baseDate = new Date("2026-05-15T12:00:00");

const state = {
  view: "cards",
  query: "",
  venueType: "all",
  neighborhood: "all",
  venue: "all",
  maxPrice: "all",
  sortBy: "date",
};

const $ = (selector) => document.querySelector(selector);
const chainTypes = new Set(["Hoyts", "Cinemark", "Multiplex", "Atlas"]);
const manualPosterStorageKey = "cartelera-caba-manual-posters";
const watchedStorageKey = "cartelera-caba-watched-movies";
const notifiedStorageKey = "cartelera-caba-notified";
const customSourcesStorageKey = "cartelera-caba-custom-sources";
let activePosterTitle = "";
let manualPosters = loadManualPosters();
let watchedMovies = loadWatchedMovies();
let notifiedShows = loadStringList(notifiedStorageKey);
let customSources = loadStringList(customSourcesStorageKey);
let leafletMap = null;
let mapMarkers = {};
let editingWatchedTitle = "";

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function loadManualPosters() {
  return loadJson(manualPosterStorageKey, {});
}

function loadStringList(key) {
  return loadJson(key, []);
}

function loadWatchedMovies() {
  const stored = loadJson(watchedStorageKey, []);
  if (Array.isArray(stored)) {
    return stored
      .map((item) =>
        typeof item === "string"
          ? { title: normalizeMovieTitle(item), comment: "", rating: 0 }
          : {
              title: normalizeMovieTitle(item.title || ""),
              comment: item.comment || "",
              rating: Number(item.rating) || 0,
              posterUrl: item.posterUrl || "",
              date: item.date || "",
              time: item.time || "",
              venue: item.venue || "",
              establishment: item.establishment || "",
              format: item.format || "",
              sourceUrl: item.sourceUrl || "",
            },
      )
      .filter((item) => item.title);
  }

  return Object.values(stored)
    .map((item) => ({
      title: normalizeMovieTitle(item.title || ""),
      comment: item.comment || "",
      rating: Number(item.rating) || 0,
      posterUrl: item.posterUrl || "",
      date: item.date || "",
      time: item.time || "",
      venue: item.venue || "",
      establishment: item.establishment || "",
      format: item.format || "",
      sourceUrl: item.sourceUrl || "",
    }))
    .filter((item) => item.title);
}

function saveManualPosters() {
  localStorage.setItem(manualPosterStorageKey, JSON.stringify(manualPosters));
}

function saveWatchedMovies() {
  localStorage.setItem(watchedStorageKey, JSON.stringify(watchedMovies));
}

function saveNotifiedShows() {
  localStorage.setItem(notifiedStorageKey, JSON.stringify(notifiedShows));
}

function saveCustomSources() {
  localStorage.setItem(customSourcesStorageKey, JSON.stringify(customSources));
}

function posterFor(show) {
  return manualPosters[show.title] || show.posterUrl || "";
}

function showKey(show) {
  return normalize(`${show.title}|${show.date}|${show.time}|${show.venue}|${show.format || ""}`);
}

function findShowByKey(key) {
  return shows.find((show) => showKey(show) === key);
}

function titleKey(title) {
  return normalize(title.trim());
}

function watchedEntry(title) {
  const key = titleKey(title);
  return watchedMovies.find((item) => titleKey(item.title) === key);
}

function isWatched(title) {
  return Boolean(watchedEntry(title));
}

function catalogTitle(title) {
  const key = titleKey(title);
  return movieCatalog.find((item) => titleKey(item) === key) || "";
}

function addToWatched(show) {
  const cleanTitle = catalogTitle(show.title);
  if (!cleanTitle || isWatched(cleanTitle)) return;
  watchedMovies = [
    ...watchedMovies,
    {
      title: cleanTitle,
      comment: "",
      rating: 0,
      posterUrl: posterFor(show),
      date: show.date,
      time: show.time,
      venue: show.venue,
      establishment: show.establishment,
      format: show.format || "",
      sourceUrl: show.sourceUrl || "",
    },
  ].sort((a, b) => a.title.localeCompare(b.title));
  saveWatchedMovies();
}

function removeFromWatched(title) {
  const key = titleKey(title);
  watchedMovies = watchedMovies.filter((item) => titleKey(item.title) !== key);
  saveWatchedMovies();
}

function updateWatchedDetails(title, comment, rating) {
  const entry = watchedEntry(title);
  if (!entry) return;
  entry.comment = comment;
  entry.rating = Math.max(0, Math.min(5, Number(rating) || 0));
  saveWatchedMovies();
}

function updateWatchedRating(title, rating) {
  const entry = watchedEntry(title);
  if (!entry) return;
  entry.rating = Math.max(0, Math.min(5, Number(rating) || 0));
  saveWatchedMovies();
}

function sourceKey(source) {
  return normalize(`${source.name} ${source.url}`);
}

function addCustomSource(name, url) {
  const cleanName = name.trim();
  const cleanUrl = url.trim();
  if (!cleanName || !cleanUrl) return false;

  const source = { name: cleanName, url: cleanUrl };
  const exists = customSources.some((item) => sourceKey(item) === sourceKey(source));
  if (exists) return false;

  customSources = [...customSources, source].sort((a, b) => a.name.localeCompare(b.name));
  saveCustomSources();
  return true;
}

function money(value) {
  if (value == null) return "Consultar";
  if (value === 0) return "Gratis";
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

function parseLocalDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function startOfWeek(base) {
  const date = new Date(base);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff + weekOffset * 7);
  date.setHours(0, 0, 0, 0);
  return date;
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function inCurrentWeek(show) {
  const start = startOfWeek(baseDate);
  const end = addDays(start, 7);
  const date = parseLocalDate(show.date);
  return date >= start && date < end;
}

function dateLabel(value, long = false) {
  const date = parseLocalDate(value);
  const day = long ? dayNames[date.getDay()] : dayNames[date.getDay()].toLowerCase();
  return `${day} ${date.getDate()}/${date.getMonth() + 1}`;
}

function weekRangeLabel(start, end) {
  const startLabel =
    start.getMonth() === end.getMonth()
      ? `${start.getDate()}`
      : `${start.getDate()} de ${monthNames[start.getMonth()]}`;
  return `${startLabel} al ${end.getDate()} de ${monthNames[end.getMonth()]}`;
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function filteredShows() {
  const query = normalize(state.query);
  const maxPrice = state.maxPrice === "all" ? Infinity : Number(state.maxPrice);

  return shows
    .filter(inCurrentWeek)
    .filter((show) => {
      if (state.venueType === "all") return true;
      if (state.venueType === "chain") return chainTypes.has(show.type);
      return show.type === state.venueType;
    })
    .filter((show) => state.neighborhood === "all" || show.neighborhood === state.neighborhood)
    .filter((show) => state.venue === "all" || show.establishment === state.venue)
    .filter((show) => maxPrice === Infinity || (typeof show.price === "number" && show.price <= maxPrice))
    .filter((show) => {
      const haystack = normalize(`${show.title} ${show.venue} ${show.neighborhood} ${show.format}`);
      return !query || haystack.includes(query);
    })
    .sort((a, b) => {
      if (state.sortBy === "price") return a.price - b.price || a.time.localeCompare(b.time);
      if (state.sortBy === "venue") return a.venue.localeCompare(b.venue) || a.time.localeCompare(b.time);
      return `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);
    });
}

function showDateTime(show) {
  const date = parseLocalDate(show.date);
  const [hours, minutes] = show.time.split(":").map(Number);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

function upcomingShowsForTitle(title) {
  const key = titleKey(title);
  return shows
    .filter((show) => titleKey(show.title) === key)
    .filter((show) => showDateTime(show) >= baseDate)
    .sort((a, b) => showDateTime(a) - showDateTime(b));
}

function watchlistMatches() {
  return watchlist.flatMap((title) =>
    upcomingShowsForTitle(title).map((show) => ({
      watchTitle: title,
      show,
    })),
  );
}

function showNotificationIfNeeded(match) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;

  const show = match.show;
  const key = `${show.title}-${show.date}-${show.time}-${show.venue}`;
  if (notifiedShows.includes(key)) return;

  const hoursUntilShow = (showDateTime(show) - baseDate) / 36e5;
  if (hoursUntilShow < 0 || hoursUntilShow > 72) return;

  new Notification(`Próxima función: ${show.title}`, {
    body: `${dateLabel(show.date, true)} ${show.time} · ${show.venue} · ${money(show.price)}`,
  });

  notifiedShows = [...notifiedShows, key];
  saveNotifiedShows();
}

function renderNeighborhoodOptions() {
  const neighborhoods = [...new Set(shows.map((show) => show.neighborhood))].sort();
  $("#neighborhood").insertAdjacentHTML(
    "beforeend",
    neighborhoods.map((name) => `<option value="${name}">${name}</option>`).join(""),
  );
}

function renderVenueOptions() {
  const venues = [...new Set(shows.map((show) => show.establishment))].sort();
  $("#venue").insertAdjacentHTML(
    "beforeend",
    venues.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join(""),
  );
}

function renderSources() {
  if (!$("#sourceList")) return;
  const allSources = [
    ...sources,
    ...customSources.map((source) => [source.name, source.url]),
  ];

  $("#sourceList").innerHTML = allSources
    .map(
      ([name, detail]) => `
        <div class="source-item">
          <div>
            <strong>${escapeHtml(name)}</strong>
            <span>${escapeHtml(detail)}</span>
          </div>
          <span class="source-dot" aria-hidden="true"></span>
        </div>
      `,
    )
    .join("");
}

function renderMovieCatalog() {
  if (!$("#watchlistSelect")) return;
  $("#watchlistSelect").insertAdjacentHTML(
    "beforeend",
    movieCatalog.map((title) => `<option value="${escapeHtml(title)}">${escapeHtml(title)}</option>`).join(""),
  );
}

function mapExternalUrl(location) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.name}, ${location.address}`)}`;
}

function establishmentMapItems() {
  const currentEstablishments = [...new Set(shows.map((show) => show.establishment))].sort((a, b) =>
    a.localeCompare(b),
  );

  return currentEstablishments.map((name) => {
    const location = establishmentLocations[name] || {
      address: "Dirección pendiente",
      neighborhood: "",
    };
    const count = shows.filter((show) => show.establishment === name).length;
    return {
      name,
      count,
      ...location,
    };
  });
}

function renderMap() {
  const locations = establishmentMapItems();

  $("#mapList").innerHTML = locations
    .map((location, index) => {
      const mapLink =
        location.address === "Dirección pendiente"
          ? ""
          : `<a href="${mapExternalUrl(location)}" target="_blank" rel="noopener noreferrer">Abrir mapa</a>`;

      return `
        <article class="map-place ${index === 0 ? "is-active" : ""}">
          <button type="button" data-map-place="${escapeHtml(location.name)}">
            <strong>${escapeHtml(location.name)}</strong>
            <span>${escapeHtml(location.address)}</span>
            <small>${location.count} ${location.count === 1 ? "función" : "funciones"}</small>
          </button>
          ${mapLink}
        </article>
      `;
    })
    .join("");

  if (!window.L) {
    $("#mapCanvas").innerHTML = `<p class="map-fallback">No se pudo cargar el mapa interactivo.</p>`;
    return;
  }

  if (!leafletMap) {
    leafletMap = L.map("mapCanvas", {
      scrollWheelZoom: false,
    }).setView([-34.6037, -58.3816], 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap",
    }).addTo(leafletMap);
  }

  Object.values(mapMarkers).forEach((marker) => marker.remove());
  mapMarkers = {};

  const bounds = [];
  locations
    .filter((location) => typeof location.lat === "number" && typeof location.lng === "number")
    .forEach((location) => {
      const marker = L.marker([location.lat, location.lng])
        .addTo(leafletMap)
        .bindPopup(`<strong>${escapeHtml(location.name)}</strong><br>${escapeHtml(location.address)}`);

      mapMarkers[location.name] = marker;
      bounds.push([location.lat, location.lng]);
    });

  if (bounds.length) {
    leafletMap.fitBounds(bounds, { padding: [28, 28] });
  }

  setTimeout(() => leafletMap.invalidateSize(), 0);
}

function renderWeek() {
  const start = startOfWeek(baseDate);
  const end = addDays(start, 6);
  const range = weekRangeLabel(start, end);
  $("#weekTitle").textContent = `Semana del ${range}`;
  $("#weekRange").textContent = range;
}

function renderStats(items) {
  const venues = new Set(items.map((show) => show.venue)).size;
  const free = items.filter((show) => show.price === 0).length;

  $("#countShows").textContent = items.length;
  $("#countVenues").textContent = venues;
  $("#freeShows").textContent = free;
}

function emptyState(text) {
  return `<div class="empty-state"><p>${text}</p></div>`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderWatchlist() {
  const alerts = watchlistMatches();
  const soonAlerts = alerts.filter((match) => {
    const hoursUntilShow = (showDateTime(match.show) - baseDate) / 36e5;
    return hoursUntilShow >= 0 && hoursUntilShow <= 72;
  });

  $("#watchlistAlerts").innerHTML = soonAlerts.length
    ? soonAlerts
        .slice(0, 3)
        .map(
          ({ show }) => `
            <article class="watch-alert">
              <strong>${escapeHtml(show.title)}</strong>
              <span>${dateLabel(show.date, true)} ${show.time} · ${escapeHtml(show.venue)}</span>
            </article>
          `,
        )
        .join("")
    : `<p class="watch-empty">Sin estrenos próximos en tu watchlist.</p>`;

  if (!watchlist.length) {
    $("#watchlistItems").innerHTML = `<p class="watch-empty">Todavía no guardaste películas.</p>`;
    return;
  }

  $("#watchlistItems").innerHTML = watchlist
    .map((title) => {
      const upcoming = upcomingShowsForTitle(title);
      const next = upcoming[0];
      const encodedTitle = encodeURIComponent(title);
      const detail = next
        ? `${dateLabel(next.date, true)} ${next.time} · ${next.venue}`
        : "Sin funciones programadas";

      return `
        <article class="watch-item">
          <div>
            <strong>${escapeHtml(title)}</strong>
            <span>${escapeHtml(detail)}</span>
          </div>
          <button class="watch-remove" type="button" data-watch-remove="${encodedTitle}" aria-label="Quitar ${escapeHtml(title)}">×</button>
        </article>
      `;
    })
    .join("");

  alerts.forEach(showNotificationIfNeeded);
}

function renderWatchedMovies() {
  if (!watchedMovies.length) {
    $("#watchlistItems").innerHTML = `<p class="watch-empty">Todav&iacute;a no marcaste pel&iacute;culas vistas desde la cartelera.</p>`;
    return;
  }

  $("#watchlistItems").innerHTML = watchedMovies
    .map((item) => {
      const { title, comment, rating = 0, posterUrl, date, time, venue, establishment, sourceUrl } = item;
      const encodedTitle = encodeURIComponent(title);
      const isEditing = titleKey(editingWatchedTitle) === titleKey(title);
      const ratingValue = Math.max(0, Math.min(5, Number(rating) || 0));
      const ratingLabel = Number.isInteger(ratingValue) ? String(ratingValue) : ratingValue.toFixed(1);
      const ratingPercent = `${ratingValue * 20}%`;
      const meta = [date ? `${dateLabel(date, true)} ${time}` : "", establishment || venue].filter(Boolean);
      const poster = posterUrl
        ? `<img src="${posterUrl}" alt="Poster de ${escapeHtml(title)}" loading="lazy" />`
        : `<span>Sin poster</span>`;
      const stars = [0, 1, 2, 3, 4, 5]
        .map(
          (value) => `
            <label class="star-choice ${Number(rating) === value ? "is-selected" : ""}">
              <input type="radio" name="rating-${encodedTitle}" value="${value}" ${Number(rating) === value ? "checked" : ""} ${isEditing ? "" : "disabled"} />
              <span>${value === 0 ? "0" : "★".repeat(value)}</span>
            </label>
          `,
        )
        .join("");

      return `
        <article class="watch-item watched-item">
          <div class="watched-item-head">
            <div class="watched-poster">${poster}</div>
            <div>
              <strong>${sourceUrl ? `<a href="${sourceUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(title)}</a>` : escapeHtml(title)}</strong>
              <span>${escapeHtml(meta.join(" · "))}</span>
            </div>
            <button class="watch-remove" type="button" data-watch-remove="${encodedTitle}" aria-label="Quitar ${escapeHtml(title)}">×</button>
          </div>
          <fieldset class="watched-rating" style="--rating-percent: ${ratingPercent}">
            <div class="rating-title-row">
              <legend>Calificaci&oacute;n</legend>
              <output data-watch-rating-output="${encodedTitle}">${ratingLabel}/5</output>
            </div>
            <div class="rating-slider">
              <span class="rating-track-fill" aria-hidden="true"></span>
              <input class="rating-range" type="range" min="0" max="5" step="0.5" value="${ratingValue}" data-watch-rating="${encodedTitle}" aria-label="Calificaci&oacute;n de ${escapeHtml(title)}" />
              <span class="rating-thumb-star" aria-hidden="true">★</span>
            </div>
            <div class="rating-scale-labels" aria-hidden="true">
              <span>0</span>
              <span>2.5</span>
              <span>5</span>
            </div>
          </fieldset>
          <label class="watched-comment">
            <span>Comentario</span>
            <textarea data-watch-comment="${encodedTitle}" rows="4" placeholder="Escrib&iacute; qu&eacute; te pareci&oacute;..." ${isEditing ? "" : "disabled"}>${escapeHtml(comment)}</textarea>
          </label>
          <button class="secondary-button watched-edit" type="button" data-watch-edit="${encodedTitle}">${isEditing ? "Guardar" : "Editar"}</button>
        </article>
      `;
    })
    .join("");
}

function renderCards(items) {
  if (!items.length) {
    $("#cardsGrid").innerHTML = emptyState("No hay funciones con esos filtros en esta semana.");
    return;
  }

  $("#cardsGrid").innerHTML = items
    .map((show) => {
      const tags = [show.format]
        .filter(Boolean)
        .map((tag) => `<span class="tag">${tag}</span>`)
        .join("");
      const posterUrl = posterFor(show);
      const poster = posterUrl
        ? `<img src="${posterUrl}" alt="Poster de ${show.title}" loading="lazy" onerror="this.closest('.poster').classList.add('is-missing');this.remove()" />
           <button class="poster-action" type="button" data-poster-title="${show.title}">Cambiar</button>`
        : `<button class="poster-missing" type="button" data-poster-title="${show.title}">
             <strong>Poster pendiente</strong>
             <span>Cargar imagen</span>
           </button>`;
      const catalogMatch = catalogTitle(show.title);
      const saved = catalogMatch && isWatched(catalogMatch);
      const encodedShowKey = encodeURIComponent(showKey(show));
      const watchButton = catalogMatch
        ? `<button class="watch-toggle ${saved ? "is-saved" : ""}" type="button" data-watch-title="${catalogMatch}" data-watch-show="${encodedShowKey}" aria-label="${saved ? "Quitar de" : "Marcar como"} pel&iacute;cula vista">✓</button>`
        : "";
      const title = show.sourceUrl
        ? `<a href="${show.sourceUrl}" target="_blank" rel="noopener noreferrer">${show.title}</a>`
        : show.title;

      return `
        <article class="show-card">
          <div class="poster ${posterUrl ? "" : "is-missing"}" style="--poster-a:${show.colors[0]};--poster-b:${show.colors[1]}">${poster}</div>
          <div>
            <div class="card-title-row">
              <h3>${title}</h3>
              ${watchButton}
            </div>
            <div class="card-meta">
              <span>${dateLabel(show.date, true)} · ${show.time}</span>
              <span>${show.venue}</span>
              <span>${show.neighborhood}</span>
            </div>
            <div class="tag-row">
              <span class="tag price">${money(show.price)}</span>
              <span class="tag type">${show.type}</span>
              ${tags}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderView() {
  document.querySelectorAll(".content-view").forEach((view) => view.classList.remove("is-visible"));
  $(`#${state.view}View`).classList.add("is-visible");
  document.querySelectorAll(".side-menu-button").forEach((item) => {
    item.classList.toggle("is-active", item.dataset.mainView === state.view);
  });
}

function render() {
  renderWeek();
  const items = filteredShows();
  renderStats(items);
  renderCards(items);
  renderWatchedMovies();
  renderView();
}

function bindEvents() {
  $("#search").addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
  });

  $("#venueType").addEventListener("change", (event) => {
    state.venueType = event.target.value;
    render();
  });

  $("#neighborhood").addEventListener("change", (event) => {
    state.neighborhood = event.target.value;
    render();
  });

  $("#venue").addEventListener("change", (event) => {
    state.venue = event.target.value;
    render();
  });

  $("#maxPrice").addEventListener("change", (event) => {
    state.maxPrice = event.target.value;
    render();
  });

  $("#sortBy").addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    render();
  });

  $("#prevWeek").addEventListener("click", () => {
    weekOffset -= 1;
    render();
  });

  $("#nextWeek").addEventListener("click", () => {
    weekOffset += 1;
    render();
  });

  document.querySelectorAll("[data-main-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.mainView;
      renderView();
      if (state.view === "map" && leafletMap) {
        setTimeout(() => leafletMap.invalidateSize(), 0);
      }
    });
  });

  if ($("#suggestSource")) {
    $("#suggestSource").addEventListener("click", () => {
      $("#sourceNameInput").value = "";
      $("#sourceUrlInput").value = "";
      $("#sourceDialog").showModal();
    });
  }

  if ($("#saveSource")) {
    $("#saveSource").addEventListener("click", (event) => {
      event.preventDefault();
      const added = addCustomSource($("#sourceNameInput").value, $("#sourceUrlInput").value);
      if (!added) return;

      $("#sourceDialog").close();
      renderSources();
    });
  }

  $("#cardsGrid").addEventListener("click", (event) => {
    const watchButton = event.target.closest("[data-watch-title]");
    if (watchButton) {
      const title = watchButton.dataset.watchTitle;
      if (isWatched(title)) {
        removeFromWatched(title);
      } else {
        const show = findShowByKey(decodeURIComponent(watchButton.dataset.watchShow));
        if (show) addToWatched(show);
      }
      render();
      return;
    }

    const button = event.target.closest("[data-poster-title]");
    if (!button) return;
    activePosterTitle = button.dataset.posterTitle;
    $("#posterDialogTitle").textContent = `Poster: ${activePosterTitle}`;
    $("#posterUrlInput").value = manualPosters[activePosterTitle] || "";
    $("#posterFileInput").value = "";
    $("#posterDialog").showModal();
  });

  $("#savePoster").addEventListener("click", (event) => {
    event.preventDefault();
    const file = $("#posterFileInput").files[0];
    const url = $("#posterUrlInput").value.trim();

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        manualPosters[activePosterTitle] = reader.result;
        saveManualPosters();
        $("#posterDialog").close();
        render();
      };
      reader.readAsDataURL(file);
      return;
    }

    if (url) {
      manualPosters[activePosterTitle] = url;
      saveManualPosters();
      $("#posterDialog").close();
      render();
    }
  });

  $("#watchlistItems").addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-watch-edit]");
    if (editButton) {
      const title = decodeURIComponent(editButton.dataset.watchEdit);
      if (titleKey(editingWatchedTitle) === titleKey(title)) {
        const card = editButton.closest(".watched-item");
        const comment = card.querySelector("[data-watch-comment]").value;
        const rating = card.querySelector("[data-watch-rating]")?.value || 0;
        updateWatchedDetails(title, comment, rating);
        editingWatchedTitle = "";
      } else {
        editingWatchedTitle = title;
      }
      render();
      return;
    }

    const button = event.target.closest("[data-watch-remove]");
    if (!button) return;
    removeFromWatched(decodeURIComponent(button.dataset.watchRemove));
    if (titleKey(editingWatchedTitle) === titleKey(decodeURIComponent(button.dataset.watchRemove))) {
      editingWatchedTitle = "";
    }
    render();
  });

  $("#watchlistItems").addEventListener("input", (event) => {
    const range = event.target.closest("[data-watch-rating]");
    if (!range) return;

    const value = Number(range.value) || 0;
    const rating = range.closest(".watched-rating");
    const output = rating.querySelector("[data-watch-rating-output]");
    rating.style.setProperty("--rating-percent", `${value * 20}%`);
    output.textContent = `${Number.isInteger(value) ? value : value.toFixed(1)}/5`;
    updateWatchedRating(decodeURIComponent(range.dataset.watchRating), value);
  });

  $("#mapList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-map-place]");
    if (!button) return;

    const name = button.dataset.mapPlace;
    const location = establishmentMapItems().find((item) => item.name === name);
    if (!location || location.address === "Dirección pendiente") return;

    document.querySelectorAll(".map-place").forEach((item) => item.classList.remove("is-active"));
    button.closest(".map-place").classList.add("is-active");
    if (leafletMap && mapMarkers[location.name]) {
      leafletMap.setView([location.lat, location.lng], 15);
      mapMarkers[location.name].openPopup();
    }
  });
}

watchedMovies = watchedMovies
  .map((item) => ({
    title: normalizeMovieTitle(item.title),
    comment: item.comment || "",
    rating: Number(item.rating) || 0,
    posterUrl: item.posterUrl || "",
    date: item.date || "",
    time: item.time || "",
    venue: item.venue || "",
    establishment: item.establishment || "",
    format: item.format || "",
    sourceUrl: item.sourceUrl || "",
  }))
  .filter((item, index, items) => {
    const key = titleKey(item.title);
    return (
      movieCatalog.some((movie) => titleKey(movie) === key) &&
      items.findIndex((entry) => titleKey(entry.title) === key) === index
    );
  });
saveWatchedMovies();
customSources = customSources.filter((source) => source && source.name && source.url);
saveCustomSources();
renderNeighborhoodOptions();
renderVenueOptions();
renderSources();
renderMovieCatalog();
renderMap();
bindEvents();
render();
