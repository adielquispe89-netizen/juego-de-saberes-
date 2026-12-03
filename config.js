/* =====================================================
   ✏️  AQUÍ EDITAS TODO EL CONTENIDO (nombre, frases, carta)
   Guarda el archivo y recarga la página para ver los cambios.
   ===================================================== */

window.CONFIG = {
  // Nombre de la persona especial
  nombre: "Marisol",

  // Fecha desde la que cuenta el tiempo juntos (año, mes, día, hora, minuto)
  // OJO: el mes empieza en 0 → enero = 0, febrero = 1, ... diciembre = 11
  fechaInicio: new Date(2024, 0, 14, 20, 0, 0),

  // Texto que aparece antes de tocar la pantalla
  textoInicio: "Toca la pantalla",

  // Frases que van apareciendo una por una (usa {nombre} para poner el nombre)
  // La ÚLTIMA se queda fija en pantalla.
  frases: [
    "{nombre}, te quiero",
    "Eres mi persona favorita",
    "Gracias por existir, {nombre}",
    "Contigo mi universo tiene sentido",
    "Eres mi estrella más brillante",
    "Si el cielo tuviera un centro, serías tú",
    "Eres mi galaxia entera, {nombre}",
    "Mi corazón es completamente tuyo, {nombre}"
  ],

  // Segundos que dura cada frase en pantalla
  segundosPorFrase: 2.8,

  // Botón y contador
  textoBoton: "Leer tu carta",
  textoContador: "Nuestro tiempo juntos...",

  // Tarjetas (emojis) que giran arriba de la carta
  tarjetas: [
    ["🧸", "💖"],
    ["🐼", "🌸"],
    ["🐰", "✨"],
    ["🐧", "⭐"],
    ["🦦", "💘"],
    ["🌌", "💫"],
    ["🪐", "💕"],
    ["🚀", "❤️"]
  ],

  // 🐱 Stickers de gatitos con mensajes (salen en la carta y flotando en pantalla)
  // Puedes cambiar el emoji o el mensaje, y agregar los que quieras. {nombre} = Marisol
  gatitos: [
    { emoji: "😻", mensaje: "Me enamoras, {nombre}" },
    { emoji: "😽", mensaje: "Te mando un besito" },
    { emoji: "🐱", mensaje: "Miau... te extraño" },
    { emoji: "😺", mensaje: "Contigo todo es mejor" },
    { emoji: "🙀", mensaje: "¡Qué linda eres!" },
    { emoji: "😸", mensaje: "Tu sonrisa es mi favorita" },
    { emoji: "🐈", mensaje: "Siempre a tu lado" },
    { emoji: "😹", mensaje: "Eres mi razón de reír" },
    { emoji: "🐈‍⬛", mensaje: "Te quiero hasta la galaxia" }
  ],

  // Cada cuántos segundos cambia el gatito flotante en pantalla
  segundosPorGatito: 3.5,

  // La carta (cada línea es un párrafo). Puedes agregar o quitar las que quieras.
  carta: {
    saludo: "Hola, mi amor... ❤️",
    parrafos: [
      "Marisol, solo quería recordarte lo especial que eres para mí y celebrar cada segundo que hemos compartido.",
      "Dicen que el universo tiene miles de millones de galaxias, pero yo encontré la mía el día que te conocí. Desde entonces, todo gira a tu alrededor: mis días, mis ideas, mis ganas de ser mejor.",
      "Eres mi calma cuando el mundo hace ruido, mi risa cuando todo parece pesado y mi lugar favorito cuando quiero volver a casa.",
      "Gracias por cada abrazo, por cada mirada que dice lo que las palabras no alcanzan, por cada sueño que has hecho más grande solo con creer en él.",
      "Si pudiera elegir mil veces entre todas las estrellas del cielo, mil veces te elegiría a ti, Marisol.",
      "Prometo cuidarte, escucharte, hacerte reír y quedarme a tu lado en todas las órbitas de la vida, incluso cuando la noche sea larga.",
      "Mi corazón es completamente tuyo, hoy, mañana y en todas las galaxias que existan."
    ],
    despedida: "¡Te quiero muchísimo, Marisol! 💫",
    firma: "— Con todo mi amor"
  },

  // Aspecto de la galaxia
  galaxia: {
    particulas: 1100,     // más = más corazones y estrellas (900–1600 va bien)
    brazos: 3,            // número de brazos de la espiral
    giro: 7.5,            // qué tan enroscados están los brazos
    velocidad: 0.22,      // rapidez de giro (radianes por segundo)
    inclinacion: 0.58,    // 1 = vista de frente, 0.3 = muy aplastada
    anguloVista: -0.35,   // giro de la vista (radianes)
    colores: ["#ff4d8d", "#ff8fb8", "#ffd1e3", "#b388ff", "#7c9dff", "#5ee0ff", "#ffd36b", "#ffffff"]
  }
};
