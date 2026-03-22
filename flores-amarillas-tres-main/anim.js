// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Ah, tú y yo Bonnie & Clyde", time: 20 },
  { text: "Con esas Nike's tú te ves tan fly negra", time: 20.1 },
  { text: "Ese tumba'o lo heredaste de tu ma'i negra", time: 25 },
  { text: "Esto está cabrón", time: 26 },
  { text: "Nunca quiero decir bye negra", time: 27 },
  { text: "Todas quieren un canto del", time: 29 },
  { text: "Negrito con actitud", time: 30 },
  { text: "Y yo cada vez mas adicto a", time: 31 },
  { text: "Mi droga que eres tú", time: 33 },
  { text: "Esto esta mal pero se siente tan bien", time: 35 },
  { text: "Si nos juntamos tumbarnos ¿Dime quién?", time: 38 },
  { text: "Si juntos somos como el 23 y Pippen", time: 40 },
  { text: "Puedo ayudarte a borrar esos", time: 42 },
  { text: "Recuerdos que no sirven", time: 44 },
  { text: "Comprar vino y hablar", time: 46 },
  { text: "Podemos ir al strip club a gastar", time: 46.1 },
  { text: "Lo que acabo de cobrar", time: 49 },
  { text: "Puedo quitarte la blusa", time: 50 },
  { text: "El calor como la excusa", time: 52 },
  { text: "Leer tu mirada debajo de las gafas con medusa", time: 54 },
  { text: "Vámonos para donde no nos juzgan ni acusan", time: 56 },
  { text: "Fuck decir que eres mi jeva", time: 57 },
  { text: "Si eres mas, eres mi musa (eres tu musa)", time: 59 },
  { text: "Mi unica mujer, tú", time: 63 },
  { text: "Pueden haber miles de mujeres", time: 66 },
  { text: "Pero ninguna con tu color, ni tu sabor", time: 72 },
  { text: "Con la que quiero todo", time: 77 },
  { text: "La dueña de todo, mi corazón", time: 79 },
  { text: "¿Qué carajo pasó en ese apartamento?", time: 83 },
  { text: "Piso trece porque desde ese momento", time: 85 },
  { text: "Estoy perdido en tus labios", time: 87 },
  { text: "Y solo pienso en hacértelo", time: 88 },
  { text: "Como ninguno de estos cabrones a podido", time: 89 },
  { text: "Ah, vamos a dar una vuelta por mi ciudad", time: 94 },
  { text: "Libertad, si me dieras la oportunidad", time: 95 },
  { text: "Ah, de jugar con mi lengua entre tus piernas", time: 99 },
  { text: "Treparte al frente al rato alternas", time: 100 },
  { text: "Cada ves que vuelves tú nos jodemos la salud", time: 104 },
  { text: "En mi cama donde quiera bajo un cielo azul", time: 107 },
  { text: "Clavarte como nos hace este gobierno", time: 109 },
  { text: "Juntos vamos al cielo", time: 110 },
  { text: "Pues cuando no los estamos en un infierno", time: 113 },
  { text: "Viajar este planeta contigo", time: 116 },
  { text: "Puedo rapearte al oído", time: 117 },
  { text: "Versos que todavía no han salido", time: 118 },
  { text: "Los que no nos quieran", time: 120 },
  { text: "Juntos tienen una opción", time: 121 },
  { text: "Meterse por el culo su opinión", time: 123 },
  { text: "Mi unica mujer, tú", time: 127 },
  { text: "Pueden haber miles de mujeres", time: 131 },
  { text: "Pero ninguna con tu color, ni tu sabor", time: 136 },
  { text: "Con la que quiero todo", time: 141 },
  { text: "La dueña de todo, mi corazón", time: 143 },
  { text: "Te amo, Dana. ❤", time: 150 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 4
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 500);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

function ocultarTitulo() {
  var titulo2 = document.querySelector(".titulo2");
  titulo2.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo2.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);
