document.addEventListener('DOMContentLoaded', function () {
  const mostrarDeseosBtn = document.getElementById('mostrarDeseosBtn');
  const sobresSection = document.getElementById('sobres');
  const sobresContainer = document.getElementById('sobres-container');
  const mensajeFinal = document.getElementById('mensajeFinal');
  const reiniciarBtn = document.getElementById('reiniciarBtn');

  // Crear overlay
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  document.body.appendChild(overlay);

  // Música
  const musica = document.getElementById('musica');
  const playPauseBtn = document.getElementById('playPauseBtn');
  let musicaReproduciendo = false;

  playPauseBtn.addEventListener('click', () => {
    if (musica.paused) {
      musica.play();
      playPauseBtn.textContent = '⏸️ Pausar música';
      musicaReproduciendo = true;
    } else {
      musica.pause();
      playPauseBtn.textContent = '🔊 Música';
      musicaReproduciendo = false;
    }
  });

  // 84 mensajes amorosos únicos
  const mensajesAmorosos = [
      "Mi amor, cada instante a tu lado es una bendición que el universo me regala sin merecer. Feliz cumpleaños a la razón de mi existencia, mi sol eterno. 💖",
  "Si me dieran a elegir entre respirar o amarte, elegiría amarte con cada respiro hasta que mi alma se funda con la tuya en un último 'te amo'. 🌹",
  "Eres la luz que atraviesa mis días más grises, la chispa que encendió mi mundo apagado. Feliz cumpleaños, mi faro inquebrantable. ☀️",
  "Contigo supe que el amor verdadero no es una fantasía, sino un latido constante que lleva tu nombre. Gracias por ser mi siempre. 🚀",
  "Eres el pensamiento que me despierta con esperanza y el suspiro que me arrulla al dormir. Te amo más de lo que las palabras pueden expresar. 🌙",
  "Feliz cumpleaños a la musa que convirtió mi existencia en poesía, en arte, en un milagro que se pronuncia con tu sonrisa. 🎨",
  "Ni el cielo más estrellado se compara al brillo de tus ojos cuando sonríes. Eres la constelación que guía mi vida. ✨",
  "Eres mi ahora más hermoso y mi porvenir más anhelado. Te amo con la certeza de mil futuros posibles. 🌅",
  "Feliz cumpleaños a mi mitad perfecta, a la fruta dulce que completó el jardín de mi corazón. 🍊",
  "Tu amor es un tesoro que ni el tiempo, ni el mundo, ni la muerte podrán arrebatar de mi pecho. 💎",
  "Eres la melodía que da sentido a cada acorde de mi vida. Feliz cumpleaños, mi niña hermosa. 🎶",
  "No importa dónde esté el mundo, mi lugar favorito siempre será en tus brazos.",
  "A tu lado, el tiempo se convierte en un suspiro, y cada segundo contigo es un universo de amor. ⏳",
  "Cuando el mundo se desmorona, tu abrazo es el refugio donde mi alma vuelve a nacer. Eres mi paz y mi tranquilidad. ⛈️",
  "Feliz cumpleaños al sueño más dulce del que jamás quiero despertar, porque eres una realidad que supera toda fantasía. 🌠",
  "Tu sonrisa no solo ilumina mi día, sino que enciende mi esperanza. Te amo con todo mi ser. 💡",
  "Eres el final feliz que todos buscan en sus cuentos, y yo tengo la suerte de vivirlo contigo cada día. Feliz cumpleaños, mi princesa. 🏰",
  "Mi amor por ti no entiende límites, razones ni barreras. Solo sabe crecer con cada latido. 💘",
  "Juntos no solo somos fuertes… somos invencibles. Feliz cumpleaños al amor que me hace sentir eterno. 💪",
  "Eres la calma que mi alma necesitaba. Gracias por ser la respuesta a mis preguntas más profundas. 🌪️",
  "Feliz cumpleaños a mi compañera de vida, de sueños y travesías; contigo cada día es una nueva aventura escrita con amor infinito. 👩‍❤️‍👨",
  "El mejor regalo que me ha dado la vida no vino envuelto, vino sonriendo con tu voz, con tu mirada, con tu amor. Te amo. 🎁",
  "Eres mi dulce adicción, la locura más hermosa que recorre mis pensamientos y habita mi alma sin pedir permiso. 💭",
  "Feliz cumpleaños a la dueña absoluta de mis pensamientos, mis anhelos y mi corazón, que late solo por ti. ❤️",
  "Contigo hasta que las estrellas se apaguen y el mar se evapore, porque mi amor por ti es inmortal e inagotable. 🌟",
  "Eres la razón por la que creo que el destino existe, porque de todos los caminos posibles, la vida me llevó directo a ti. 🧲",
  "Tu amor es el motor que impulsa mis días, la energía que me hace soñar más alto y amar más fuerte. 🚗",
  "Feliz cumpleaños a la mujer que me enseña que el amor no se dice, se demuestra, y tú lo haces con cada gesto, cada mirada. 🌈",
  "Eres mi puerto en medio de la tormenta, el faro que guía mis emociones cuando la marea del mundo intenta ahogarme. ⚓",
  "No hay poder ni fuerza capaz de romper lo que construimos con amor, confianza y entrega. Estamos hechos para estar juntos. 💞",
  "Feliz cumpleaños a la mujer que basta con respirar para hacerme sonreír, sin razón, sin esfuerzo, solo con su existencia. 😊",
  "Eres el hogar que mi corazón buscó en tantas historias y que al fin encontró en tu mirada. 🏠",
  "Feliz cumpleaños a la pieza que completó mi alma incompleta. Desde que llegaste, todo encaja. 🧩",
  "Contigo hasta que los relojes se detengan, porque contigo el tiempo no importa, solo el amor que nos une. ⏰",
  "Eres como un pastel dulce y tierno: imposible de resistir, necesario en mi vida y perfecto en cada detalle. 🍰",
  "Feliz cumpleaños a mi cómplice en esta hermosa locura llamada amor, donde tú y yo somos los protagonistas eternos. 🤪",
  "Tu amor es como una vitamina que revive mi alma, sana mis heridas y me hace más fuerte cada día. 💊",
  "Eres el capítulo más hermoso que he leído en el libro de mi vida. Mi historia favorita eres tú. 📖",
  "Feliz cumpleaños a mi sueño de colores, ese que hace que mi vida se pinte con cada caricia, cada beso, cada mirada tuya. 🌈",
  "Contigo quiero envejecer sin miedo, reír sin pausa y vivir mil aventuras más sin soltar jamás tu mano. 👵👴",
  "Eres mi nota perfecta en esta sinfonía llamada vida. Sin ti, todo suena incompleto. 🎼",
  "Feliz cumpleaños a mi dosis diaria de felicidad, la que entra por mis ojos y se queda abrazando mi corazón. 💉",
  "Tu amor es mi superpoder. A tu lado siento que puedo conquistar el mundo sin temer a nada. 🦸‍♂️🦸‍♀️",
  "Eres mi refugio en medio del caos, el lugar al que siempre quiero regresar, sin importar cuán lejos me encuentre. 🛡️",
  "Feliz cumpleaños a mi antídoto contra la tristeza, a quien cura mis días grises solo con su sonrisa. 💊",
  "Contigo hasta que el amor deje de escribirse en los libros y los poetas se queden sin palabras, porque lo nuestro es la definición más pura de eternidad. 💌",
  "Eres mi pensamiento más constante, ese que aparece sin avisar y me llena el alma de ternura. 💭",
  "Feliz cumpleaños a la mujer que hace magia con tan solo existir. En tu presencia, el mundo se transforma. 🎩",
  "Tu amor es la gasolina que me impulsa, que me motiva a ser mejor para ti, por ti y contigo. ⛽",
  "Eres mi premio mayor, la ganancia más valiosa que la vida me otorgó sin necesidad de apuestas. 🎰",
  "Feliz cumpleaños a mi pedacito de cielo, que cayó a la Tierra para convertir mi vida en un paraíso. ☁️",
  "Contigo quiero perderme mil veces, porque sé que en tu abrazo siempre me volveré a encontrar. 🗺️",
  "Eres esa canción que no me canso de escuchar, la melodía que me enamora con cada acorde. 🎵",
  "Feliz cumpleaños a mi chispa de locura cotidiana, la que hace que cada día tenga sentido. 🤪",
  "Tu amor es mi ancla firme en medio de este mar agitado llamado vida. ⚓",
  "Eres la prueba de que los milagros existen, y yo tengo la suerte de amarte uno cada día. ✨",
  "Feliz cumpleaños a mi mejor terapia, a quien escucha mi alma incluso cuando mis labios callan. 🛋️",
  "Contigo hasta que las palabras se queden cortas y el silencio hable por nosotros, porque nuestro amor trasciende palabras, redes y pantallas. 💞",
  "Eres mi luz en los túneles más oscuros, la esperanza que me levanta cuando todo parece desvanecerse. 💡",
  "Feliz cumpleaños al medicamento perfecto contra la monotonía. Contigo cada día es diferente. 💊",
  "Tu amor es el escudo que me protege de todo lo que la vida lanza sin avisar. 🛡️",
  "Eres mi aventura favorita, esa que no cambiaría por nada en el mundo. 🗺️",
  "Feliz cumpleaños a mi certeza más profunda: que el amor real existe y tiene tu nombre. 💘",
  "Contigo hasta que las risas se conviertan en suspiros y los chistes en promesas, porque lo nuestro es más que diversión: es amor que trasciende todo. 💗",
  "Eres mi paz en un mundo caótico, el susurro que silencia todas mis tormentas. 🌪️",
  "Feliz cumpleaños a mi cómplice de sueños, de secretos, de travesuras que solo el amor verdadero entiende. 🤫",
  "Tu amor es mi brújula. Contigo nunca estoy perdido, porque tú eres mi norte. 🧭",
  "Eres el sueño que toco despierto, la fantasía que se volvió mi realidad más hermosa. 🌠",
  "Feliz cumpleaños a mi dosis diaria de ternura, de caricias que abrigan hasta mi alma. 🧸",
  "Contigo hasta que el mundo se quede en silencio y la tecnología se apague, porque tu alma es la única conexión que necesito para sentirme completo. 🌌",
  "Eres mi pensamiento más dulce, la dulzura que mi vida necesitaba para florecer. 🍭",
  "Feliz cumpleaños a la razón por la que me esfuerzo cada día por ser mejor: tú. 📈",
  "Tu amor es mi fortaleza, el refugio que me sostiene en cada tempestad. 💪",
  "Eres el destino final en el mapa de mis emociones. Cada ruta me lleva hacia ti. 🗺️",
  "Feliz cumpleaños a mi porción de locura más hermosa, mi caos favorito. 🤪",
  "Tu amor es el regalo más valioso que la vida me ha dado, y cada día contigo es un cumpleaños eterno. 🎁",
  "Eres mi sueño más hermoso hecho realidad. No necesito dormir para seguir amándote. 🌙",
  "Feliz cumpleaños al antídoto que cura mis días grises con abrazos llenos de magia. 💊",
  "Tu amor es el refugio donde quiero quedarme toda la vida. Feliz cumpleaños, mi hogar eterno. 🏠",
  "Eres la canción que no borro de mi playlist, el himno de amor que no deja de sonar en mi corazón. 🎧",
  "Feliz cumpleaños a mi guía silenciosa, la que me enseñó que el destino tiene sentido si se camina contigo. 🧲",
  "Contigo hasta que el último suspiro escape de mi cuerpo, porque mi último pensamiento siempre serás tú. 💋",
  "Eres el pensamiento que se queda cuando todo se va, el eco suave de un amor infinito. Feliz cumpleaños. 💭",
  "Feliz cumpleaños a mi dosis eterna de amor incondicional, la que abraza sin medida y ama sin condiciones. 💝",
  ];

  // Crear sobres
  for (let i = 1; i <= 84; i++) {
    const sobre = document.createElement('div');
    sobre.className = 'sobre';
    sobre.dataset.imagen = `img/${i}.jpg`;
    sobre.dataset.mensaje = mensajesAmorosos[i - 1];

    const numero = document.createElement('div');
    numero.className = 'numero-sobre';
    numero.textContent = i;
    sobre.appendChild(numero);

    const icono = document.createElement('div');
    icono.className = 'icono-sobre';
    icono.textContent = '💌';
    sobre.appendChild(icono);

    sobre.addEventListener('click', function () {
      mostrarTarjeta(this.dataset.imagen, this.dataset.mensaje, i);
    });

    sobresContainer.appendChild(sobre);
  }

  // Mostrar/ocultar sobres
  mostrarDeseosBtn.addEventListener('click', function () {
    sobresSection.classList.toggle('oculto');
    this.textContent = sobresSection.classList.contains('oculto') ?
      'Abre mis 84 regalos para ti 💝' : 'Ocultar mensajes 👆';

    if (!sobresSection.classList.contains('oculto')) {
      lanzarConfeti();
    }
  });

  // Mostrar tarjeta
  function mostrarTarjeta(imagenSrc, mensaje, numeroSobre) {
    const tarjetaExistente = document.querySelector('.tarjeta');
    if (tarjetaExistente) tarjetaExistente.remove();

    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta';
    tarjeta.innerHTML = `
      <button class="cerrar-tarjeta">×</button>
      <div class="contenedor-imagen">
        <img src="${imagenSrc}" alt="Mensaje de amor" onerror="this.onerror=null;this.src='img/1.jpg'">
      </div>
      <div class="contenedor-mensaje">
        <p>${mensaje}</p>
      </div>
    `;

    document.body.appendChild(tarjeta);
    overlay.classList.add('mostrar');

    const img = tarjeta.querySelector('img');
    img.onload = function () {
      ajustarImagen(img);
    };

    tarjeta.querySelector('.cerrar-tarjeta').addEventListener('click', cerrarTarjeta);
    overlay.addEventListener('click', cerrarTarjeta);

    function cerrarTarjeta() {
      tarjeta.classList.add('ocultando');
      overlay.classList.remove('mostrar');
      setTimeout(() => tarjeta.remove(), 300);

      // Mostrar mensaje final si es el último sobre
      if (numeroSobre === 84) {
        setTimeout(() => {
          mensajeFinal.classList.remove('oculto');
        }, 500);
      }
    }
  }

  // Ajustar imagen al contenedor
  function ajustarImagen(img) {
    const contenedor = img.parentElement;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const contenedorRatio = contenedor.offsetWidth / contenedor.offsetHeight;

    if (imgRatio > contenedorRatio) {
      img.style.width = '100%';
      img.style.height = 'auto';
    } else {
      img.style.height = '100%';
      img.style.width = 'auto';
    }
  }

  // Efecto confeti
  function lanzarConfeti() {
    const colores = ['#ff1493', '#ff69b4', '#00bfff', '#ffd700', '#9370db'];

    for (let i = 0; i < 150; i++) {
      const confeti = document.createElement('div');
      confeti.className = 'confeti';
      confeti.style.left = Math.random() * 100 + 'vw';
      confeti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
      confeti.style.width = (Math.random() * 10 + 5) + 'px';
      confeti.style.height = (Math.random() * 10 + 5) + 'px';
      confeti.style.animationDuration = (Math.random() * 3 + 2) + 's';
      confeti.style.animationDelay = (Math.random() * 2) + 's';
      document.body.appendChild(confeti);

      setTimeout(() => confeti.remove(), 5000);
    }
  }

  // Confeti inicial
  setTimeout(lanzarConfeti, 1000);

  // Reiniciar experiencia
  reiniciarBtn.addEventListener('click', () => {
    mensajeFinal.classList.add('oculto');
    sobresSection.classList.add('oculto');
    mostrarDeseosBtn.textContent = 'Abre mis 84 regalos para ti 💝';

    // Vuelve al inicio suavemente
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Reinicia música si estaba activa
    if (musicaReproduciendo) {
      musica.currentTime = 0;
      musica.play();
    }
  });
});
