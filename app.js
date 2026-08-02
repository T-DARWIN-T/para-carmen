
const spinSound = new Audio("assets/audio/ruleta.mp3");

document.addEventListener("DOMContentLoaded", () => {
  const btnEntrar = document.getElementById("btnEntrar");
  const btnMusic = document.getElementById("btnMusic");
  const hero = document.getElementById("hero");
  const contenido = document.getElementById("contenido");
  const ambientAudio = document.getElementById("ambientAudio");
  const petalsContainer = document.getElementById("petals-container");
  const emotionButtons = document.querySelectorAll(".emotion-btn");
  const emotionMessage = document.getElementById("emotionMessage");
  const btnSorpresa = document.getElementById("btnSorpresa");
  const sorpresaBox = document.getElementById("sorpresaBox");

  let musicPlaying = false;

  // Entrar: oculta portada, muestra contenido y arranca música
  btnEntrar.addEventListener("click", () => {
    hero.classList.add("hidden");
    contenido.classList.remove("hidden");
    contenido.scrollIntoView({ behavior: "smooth" });

    if (!musicPlaying) {
      ambientAudio.volume = 0.35;
      ambientAudio.play().catch(() => {});
      btnMusic.textContent = "Pausar música";
      musicPlaying = true;
    }
  });

  // Botón de música
  btnMusic.addEventListener("click", () => {
    if (!musicPlaying) {
      ambientAudio.volume = 0.35;
      ambientAudio.play().catch(() => {});
      btnMusic.textContent = "Pausar música";
      musicPlaying = true;
    } else {
      ambientAudio.pause();
      btnMusic.textContent = "Activar música";
      musicPlaying = false;
    }
  });

  // Emociones
  emotionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const emotion = btn.dataset.emotion;

      if (emotion === "feliz") {
        emotionMessage.textContent =
          "✨ Qué bonito verte así. Que esa energía te dure todo el día.";
      } else if (emotion === "triste") {
        emotionMessage.textContent =
          "🫂 Respira. No todos los días tienen que ser buenos. Mañana también existe.";
      } else if (emotion === "cansada") {
        emotionMessage.textContent =
          "☕ Descansa un poco. No tienes que resolver todo hoy.";
      } else if (emotion === "desanimada") {
        emotionMessage.textContent =
          "🌷 Un paso pequeño también cuenta. No te apures.";
      } else if (emotion === "enojada") {
        emotionMessage.textContent =
          "🌪️ Suelta un poco el peso. Luego seguimos.";
      } else if (emotion === "ansiosa") {
        emotionMessage.textContent =
          "💜 Despacio. Todo se acomoda un poco a la vez.";
      } else if (emotion === "enamorada") {
        emotionMessage.textContent =
          "❤️ Aaaah, ya entendí. El corazón anda haciendo de las suyas.";
      } else if (emotion === "vacia") {
        emotionMessage.textContent =
          "🤍 A veces no sentir mucho también pasa. Respira, aquí estás.";
      }
    });
  });

  // Caja sorpresa: acceso al dado de seis experiencias
  if (btnSorpresa) {
    const surpriseStyles = document.createElement("link");
    surpriseStyles.rel = "stylesheet";
    surpriseStyles.href = "sorpresas-main.css";

    if (!document.querySelector('link[href="sorpresas-main.css"]')) {
      document.head.appendChild(surpriseStyles);
    }

    const surpriseSection = btnSorpresa.closest(".section");

    if (surpriseSection) {
      surpriseSection.classList.add("surprise-launch-section");
    }

    btnSorpresa.classList.add("surprise-dice-launcher");
    btnSorpresa.innerHTML =
      '<span class="dice-icon" aria-hidden="true">🎲</span> Lanzar dado de sorpresas';

    if (sorpresaBox) {
      sorpresaBox.innerHTML = `
        Hay seis resultados posibles: un candado con una fecha,
        un raspa y gana, un rompecabezas, cien razones,
        un juego de memoria y una constelación privada.
      `;
    }

    btnSorpresa.addEventListener("click", () => {
      window.location.href = "sorpresas.html";
    });
  }

  // Mensaje final de la página principal
  const finalFooter = document.querySelector(".footer");

  if (finalFooter) {
    finalFooter.classList.add("final-love-footer");
    finalFooter.innerHTML = `
      <h2>Por qué existe este espacio</h2>
      <p>
        No hice esta página para pedirte una respuesta ni para convertir
        lo que siento en una obligación. La hice porque conocerte despertó
        en mí una manera distinta de prestar atención: recordar tus gustos,
        escuchar tus cansancios, imaginar tus sueños y transformar pequeños
        detalles en palabras, música, código y recuerdos.
      </p>
      <p>
        Todo lo que recorriste nació de algo sencillo y sincero:
        coincidir contigo tuvo significado para mí. Gracias por llegar
        hasta el final y por haber sido la inspiración de este rincón.
      </p>
      <div class="footer-signature">— Darwin</div>
    `;
  }

  // Pétalos
  function createPetal() {
    const petal = document.createElement("div");
    petal.classList.add("petal");

    const size = Math.random() * 12 + 10;

    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.animationDuration = `${Math.random() * 4 + 6}s`;
    petal.style.opacity = `${Math.random() * 0.4 + 0.5}`;

    petalsContainer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 11000);
  }

  // Arranca con algunos pétalos al instante
  for (let i = 0; i < 18; i++) {
    createPetal();
  }

  // Sigue generando pétalos
  setInterval(createPetal, 350);
});

/*=========================================
      PERFIL - PANELES
=========================================*/

const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".panel-content");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Quitar botón activo
    tabButtons.forEach((btn) => btn.classList.remove("active"));

    // Ocultar paneles
    panels.forEach((panel) => {
      panel.classList.remove("active");
      panel.classList.add("hidden");
    });

    // Activar botón seleccionado
    button.classList.add("active");

    // Mostrar panel correspondiente
    const targetId = button.dataset.target;
    const panel = document.getElementById(targetId);

    panel.classList.remove("hidden");
    panel.classList.add("active");

    // Ocultar o mostrar la caja inferior según el panel
    if (targetId === "panel-reasons") {
      detailBox.classList.add("hidden");
    } else {
      detailBox.classList.remove("hidden");
    }
  });
});

/*=========================================
        INFORMACIÓN DE TARJETAS
=========================================*/

const detailBox = document.getElementById("detailBox");

const info = {
  rosa: `
    <h3>🌸 Rosa</h3>
    <p>
      El rosa transmite delicadeza, tranquilidad y cariño.
      Es un color que inevitablemente me recuerda a ti.
    </p>
  `,

  morado: `
    <h3>💜 Morado</h3>
    <p>
      Elegante, misterioso y sereno.
      Uno de esos colores que parecen hechos para describir tu personalidad.
    </p>
  `,

  nublado: `
    <h3>☁️ Día nublado</h3>
    <p>
      No siempre hace falta un cielo completamente azul.
      Los días nublados también tienen una belleza difícil de explicar.
    </p>
  `,

  otono: `
    <h3>🍂 Otoño</h3>
    <p>
      Las hojas caen, pero nunca dejan de verse bonitas.
      Es una estación llena de calma.
    </p>
  `,

  invierno: `
    <h3>❄️ Invierno</h3>
    <p>
      Silencio, frío, cafecito, una manta y tranquilidad.
    </p>
  `,

  campo: `
    <h3>🌾 Campo</h3>
    <p>
      El sonido del viento, los árboles y el olor de la naturaleza
      transmiten una paz difícil de encontrar en otros lugares.
    </p>
  `,

  pastas: `
    <h3>🍝 Pastas</h3>
    <p>
      Toda comida que incluya pastas será de tus favoritas.
    </p>
  `,

  coca: `
    <h3>🥤 Coca-Cola</h3>
    <p>
      No podía faltar. Siempre aparece acompañando una buena comida,
      obviamente de vez en cuando.
    </p>
  `,

  chocolate: `
    <h3>🍫 Chocolate</h3>
    <p>
      Como dices tú: mientras más cacao, mejor.
    </p>
  `,

  rosas: `
    <h3>🌹 Rosas</h3>
    <p>
      Más que flores, son cariño y momentos bonitos.
      Y ese rojo intenso te representa a ti: única e intensa al amar.
    </p>
  `
};

/*=========================================
          CLICK TARJETAS
=========================================*/

const cards = document.querySelectorAll(".info-card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const accion = card.dataset.action;
    detailBox.innerHTML = info[accion];
  });
});

/*=========================================
        TARJETAS RAZONES - FLIP
=========================================*/

const flipCards = document.querySelectorAll("[data-flip-card]");

flipCards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});

/*=========================================
          SECCIÓN DE MÚSICA
=========================================*/

document.addEventListener("DOMContentLoaded", () => {
  const musicSection = document.getElementById("music");

  const artistButtons = document.querySelectorAll(".artist-btn");
  const featuredSongButtons =
    document.querySelectorAll(".featured-song-btn");

  const artistModal = document.getElementById("artistModal");
  const songModal = document.getElementById("songModal");
  const rouletteModal = document.getElementById("rouletteModal");

  const artistModalImage =
    document.getElementById("artistModalImage");

  const artistModalTitle =
    document.getElementById("artistModalTitle");

  const artistModalStyle =
    document.getElementById("artistModalStyle");

  const artistModalBio =
    document.getElementById("artistModalBio");

  const artistModalFacts =
    document.getElementById("artistModalFacts");

  const artistModalSongs =
    document.getElementById("artistModalSongs");

  const songModalImage =
    document.getElementById("songModalImage");

  const songModalTitle =
    document.getElementById("songModalTitle");

  const songModalArtist =
    document.getElementById("songModalArtist");

  const songModalMeaning =
    document.getElementById("songModalMeaning");

  const songModalInterpretation =
    document.getElementById("songModalInterpretation");

  const closeArtistModal =
    document.getElementById("closeArtistModal");

  const closeSongModal =
    document.getElementById("closeSongModal");

  const closeRouletteModal =
    document.getElementById("closeRouletteModal");

  const btnMeaning =
    document.getElementById("btnMeaning");

  const btnSpotify =
    document.getElementById("btnSpotify");

  const rouletteWheel =
    document.getElementById("rouletteWheel");

  const spinRoulette =
    document.getElementById("spinRoulette");

  const rouletteResult =
    document.getElementById("rouletteResult");

  let rouletteBuilt = false;
  let rouletteRotation = 0;
  let spinning = false;

  /*=========================================
              FUNCIONES AUXILIARES
  =========================================*/

  function escapeXml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&apos;");
  }

  function makeArtwork({
    title,
    subtitle = "",
    from = "#fdf2f8",
    to = "#ddd6fe",
    symbol = "♪"
  }) {
    const safeTitle = escapeXml(title);
    const safeSubtitle = escapeXml(subtitle);
    const safeSymbol = escapeXml(symbol);

    const svg = `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="800"
        height="800"
        viewBox="0 0 800 800"
      >
        <defs>
          <linearGradient
            id="g"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stop-color="${from}" />
            <stop offset="100%" stop-color="${to}" />
          </linearGradient>
        </defs>

        <rect
          width="800"
          height="800"
          rx="72"
          fill="url(#g)"
        />

        <circle
          cx="630"
          cy="160"
          r="140"
          fill="rgba(255,255,255,0.16)"
        />

        <circle
          cx="160"
          cy="620"
          r="180"
          fill="rgba(255,255,255,0.12)"
        />

        <text
          x="400"
          y="320"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-size="120"
          fill="white"
        >
          ${safeSymbol}
        </text>

        <text
          x="400"
          y="430"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-weight="700"
          font-size="42"
          fill="white"
        >
          ${safeTitle}
        </text>

        <text
          x="400"
          y="488"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-size="24"
          fill="rgba(255,255,255,0.92)"
        >
          ${safeSubtitle}
        </text>
      </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  /*=========================================
              INFORMACIÓN ARTISTAS
  =========================================*/

  const artistData = {
    "Justin Bieber": {
      style: "Pop adolescente · R&B · evolución madura",

      bio:
        "Arrancó como estrella adolescente y con los años fue moviéndose hacia un sonido más maduro, con base en el pop, el R&B y momentos de pop cristiano.",

      facts: [
        "Aprendió por su cuenta batería, guitarra, piano y trompeta.",
        "Ha mostrado mucha habilidad resolviendo el cubo Rubik en pocos segundos.",
        "Scooter Braun lo descubrió por accidente mientras buscaba otro video en YouTube."
      ],

      songs: [
        "Anyone",
        "2 Much",
        "Ghost",
        "Peaches"
      ],

      image: "assets/img/justin-bieber.jpg"
    },

    "Romeo Santos": {
      style: "Bachata moderna · R&B · Pop · Hip-Hop",

      bio:
        "Llevó la bachata a una versión más urbana, sensual y global, fusionando emoción romántica con arreglos modernos.",

      facts: [
        "Su nombre real es Anthony Santos.",
        "Al inicio era muy tímido y creó al personaje de Romeo para vencer el pánico escénico.",
        "Tuvo apariciones en producciones de Hollywood, incluida Rápidos y Furiosos 7."
      ],

      songs: [
        "You",
        "Hilito",
        "Eres Mía",
        "Propuesta Indecente"
      ],

      image: "assets/img/romeo-santos.jpg"
    },

    "Fuerza Regida": {
      style: "Corridos tumbados · Trap corrido",

      bio:
        "Fusionan instrumentos de la música regional mexicana con la energía, la jerga y la actitud del hip-hop y el trap.",

      facts: [
        "Se formaron en San Bernardino, California.",
        "Empezaron tocando en fiestas, bodas y eventos locales.",
        "Jesús Ortiz Paz ha dicho que le encanta ver películas repetidas veces."
      ],

      songs: [
        "Tu Sancho",
        "Bebe Dame",
        "Harley Quinn",
        "TQM"
      ],

      image: "assets/img/fuerza-regida.jpg"
    },

    "Aventura": {
      style: "Bachata urbana · Bachata moderna",

      bio:
        "Rompieron el molde tradicional de la bachata al meter guitarras eléctricas, bajo con brillo y una vibra urbana muy propia.",

      facts: [
        "Antes se llamaban Los Teenagers de la Bachata.",
        "En 2009 tocaron en la Casa Blanca.",
        "Obsesión fue un fenómeno que pegó incluso en listas europeas."
      ],

      songs: [
        "Los Infieles",
        "Obsesión",
        "Dile al Amor",
        "Un Beso"
      ],

      image: "assets/img/aventura.jpg"
    },

    "Farruko": {
      style:
        "Reggaetón · Dancehall · Trap latino · giro espiritual",

      bio:
        "Empezó en el reggaetón clásico y con el tiempo fue moviéndose hacia un sonido más consciente y espiritual.",

      facts: [
        "Le encantan los autos, la mecánica y las herramientas.",
        "Fue importante impulsando a otros artistas del género.",
        "Pidió perdón por Pepas y dejó de cantarla en varios conciertos."
      ],

      songs: [
        "Pepas",
        "Chillax",
        "Ganas",
        "La Tóxica"
      ],

      image: "assets/img/farruko.jpg"
    }
  };

  /*=========================================
        CANCIONES IMPORTANTES DESTACADAS
  =========================================*/

  const trackData = {
    "Los Infieles": {
      title: "Los Infieles",

      artist: "Aventura",

      meaning:
        "Habla de una conexión prohibida en la que el deseo, la culpa y el secreto se mezclan. No presenta el amor como algo sencillo: muestra lo intenso que puede sentirse cuando el corazón y las circunstancias apuntan en direcciones distintas.",

      interpretation:
        "Para nosotros la tomo más como un guiño atrevido que como una celebración de la infidelidad. Representa esa tensión que aparece cuando existe química, confianza y ganas de acercarse, aunque alrededor haya historias pasadas, distancia y momentos confusos.",

      why:
        "Me recuerda a ti porque entre nosotros existe una complicidad que a veces se vuelve peligrosa en el buen sentido: bromas y conversaciones que empiezan inocentes y terminan teniendo otra temperatura. No porque quiera esconderte, sino porque contigo hasta lo prohibido suena tentador.",

      image: "assets/img/los-infieles.jpg"
    },

    "You": {
      title: "You",

      artist: "Romeo Santos",

      meaning:
        "Es una declaración de admiración total hacia una persona que se vuelve especial, deseada y difícil de sacar de la mente.",

      interpretation:
        "La canción convierte a la persona amada en el centro emocional de quien canta. Habla de devoción, deseo y de esa sensación de que alguien puede ocupar un espacio enorme sin necesidad de estar físicamente cerca.",

      why:
        "Me recuerda a ti porque, incluso con kilómetros de por medio, has conseguido estar presente en mis días: en una llamada, en un audio, en un buenos días o simplemente en el recuerdo de tu voz. No necesito idealizarte para saber que tienes algo que me atrae, me calma y me hace volver a ti.",

      image: "assets/img/you.jpg"
    }
  };

  /*=========================================
          23 CANCIONES DE LA RULETA
  =========================================*/

  const rouletteSongs = [
    {
      title: "Legendary Lovers",

      artist: "Katy Perry",

      meaning:
        "Habla de dos personas que sienten que su conexión podría convertirse en una historia extraordinaria, intensa y difícil de olvidar.",

      interpretation:
        "No promete que todo será perfecto; juega con la idea de que algunas coincidencias tienen tanta fuerza que parecen destinadas a dejar huella, incluso cuando todavía no se sabe cómo terminarán.",

      why:
      "Me recuerda a ti porque hay personas que no llegan a tu vida como una anécdota cualquiera, sino como una historia que empieza a sentirse más grande de lo que uno planeó. Con ella no pienso en algo común ni simple; pienso en una coincidencia rara, intensa y difícil de olvidar, de esas que parecen escritas para dejar marca aunque nadie sepa todavía el final. Esta canción me recuerda esa sensación de mirar una historia y pensar: tal vez no sea perfecta, pero sí podría volverse legendaria."    },

    {
      title: "Wonderwall",

      artist: "Oasis",

      meaning:
        "Representa a esa persona que se convierte en refugio emocional cuando el mundo pesa demasiado.",

      interpretation:
        "La canción habla de encontrar calma en alguien, aunque no siempre se sepa explicar qué lugar ocupa o hacia dónde se dirige la relación.",

      why:
        "Me recuerda a ti porque, entre el cansancio de la universidad y el ruido de mis propios pensamientos, hablar contigo se volvió una pausa bonita. Tu voz, tus audios y hasta nuestras llamadas de madrugada tienen esa capacidad de cambiarme el ánimo sin que tengas que hacer demasiado."
    },

    {
      title: "Amor Clandestino",

      artist: "Maná",

      meaning:
        "Habla de un amor que no puede mostrarse con completa libertad y que debe vivir entre silencios, tensión y deseo.",

      interpretation:
        "En nuestro caso no la relaciono con engañar ni con esconder una traición. La interpreto como el reflejo de una conexión que todavía no tiene un nombre claro y que debe avanzar con cuidado por la distancia, el momento de vida y las cosas externas que a veces complican lo sencillo.",

      why:
        "Me recuerda a ti porque hay sentimientos que se notan incluso cuando uno intenta llevarlos con calma. A veces lo nuestro parece vivir entre lo que decimos, lo que callamos y esas bromas que esconden un poquito más de verdad de la que admitimos."
    },

    {
      title: "Verte de Cerca",

      artist: "Airbag",

      meaning:
        "Expresa la necesidad de dejar atrás la distancia y tener delante a la persona que despierta tantas emociones.",

      interpretation:
        "Es una canción sobre cansarse de imaginar y querer comprobar qué ocurre cuando las palabras, las llamadas y las pantallas finalmente se convierten en presencia real.",

      why:
       "Me recuerda a ti porque transmite esa desesperación y las ganas locas de descifrar a una persona. No importa lo que otros digan o el misterio que te rodee, me gana la curiosidad de tenerte de cerca. Quiero comprobar por mí mismo qué pasa cuando las pantallas desaparecen, escuchar tu risa sin un teléfono de por medio y descubrir si toda esta química se siente todavía más fuerte en persona."
       },

    {
      title: "Self Aware",

      artist: "Temper City",

      meaning:
        "Habla de reconocer las limitaciones, contradicciones y riesgos de una conexión sin dejar de sentirla.",

      interpretation:
        "Ser consciente no significa ser frío. A veces uno entiende que hay distancia, tiempos distintos, dudas y asuntos sin resolver, pero aun así el vínculo importa.",

      why:
        "Me recuerda a ti porque contigo intento no inventar certezas que todavía no existen. Sé que lo nuestro requiere paciencia y cuidado, pero también sé que ser realista no hace desaparecer lo que siento ni las ganas de seguir conociéndote."
    },

    {
      title: "Friends",

      artist: "Chase Atlantic",

      meaning:
        "Explora el punto en el que la amistad deja de explicar por completo la tensión, el deseo y la intimidad entre dos personas.",

      interpretation:
        "La canción tiene una energía provocadora: habla de una relación en la que las palabras dicen amigos, pero la química, las insinuaciones y la forma de buscarse cuentan otra historia.",

      why:
        "Me recuerda a ti porque entre nosotros hay confianza para hablar bonito, bromear y subir un poco el tono sin perder el cariño. Hay momentos en los que decir solo amigos se queda corto para describir todo lo que se siente en el ambiente."
    },

    {
      title: "Look After You",

      artist: "The Fray",

      meaning:
        "Es una promesa de cuidado, compañía y apoyo hacia alguien que importa de verdad.",

      interpretation:
        "No se trata de salvar a la otra persona ni de controlar su vida, sino de estar presente, escuchar y ofrecer un lugar seguro cuando lo necesite.",

      why:
        "Me recuerda a ti porque una parte de lo que siento no es solamente atracción. También me nace saber cómo estás, acompañarte cuando algo te pesa y recordarte que no tienes que cargar con todo sola. A veces querer bonito es simplemente quedarse y escuchar."
    },

    {
      title: "Die For You",

      artist: "The Weeknd",

      meaning:
        "Habla de un amor intenso que permanece incluso cuando la distancia, el orgullo o las circunstancias vuelven difícil estar juntos.",

      interpretation:
        "No la tomo de manera literal, sino como una forma extrema de expresar lealtad emocional: seguir sintiendo algo por alguien aun cuando la relación no está resuelta.",

      why:
        "Me recuerda a ti porque, incluso en los días de dudas o cuando te siento más distante, no desaparece el cariño que te tengo. No quiero presionarte ni prometer imposibles; solo reconocer que hay vínculos que no se apagan de un día para otro."
    },

    {
      title: "Earned It",

      artist: "The Weeknd",

      meaning:
        "Combina admiración, deseo y entrega hacia una persona cuya confianza se siente valiosa.",

      interpretation:
        "Es una canción sensual, pero también habla de merecer la cercanía del otro. El deseo se vuelve más fuerte cuando existe confianza y cuando ambos se sienten cómodos mostrando una parte más íntima.",

      why:
        "Me recuerda a ti porque nuestra parte coqueta no aparece de la nada: nace de la confianza que hemos construido. Cuando jugamos, nos provocamos o una conversación sube de tono, lo especial no es solo lo picante, sino saber que detrás sigue existiendo cariño, respeto y complicidad."
    },

    {
      title: "Adán y Eva",

      artist: "Paulo Londra",

      meaning:
        "Habla de tentación, coqueteo y de crear un pequeño paraíso privado entre dos personas.",

      interpretation:
        "Usa la imagen del Edén para representar ese momento en el que el mundo exterior pierde importancia y solo quedan las ganas, la curiosidad y la conexión de ambos.",

      why:
      "Me recuerda a ti porque con ella aparece esa sensación de crear un mundo aparte, como si por un momento el ruido de afuera dejara de importar. No la relaciono solo con coqueteo, sino con esa idea de construir un pequeño paraíso privado entre dos personas: un espacio donde hay curiosidad, confianza, tentación y ganas de seguir descubriéndose. Me recuerdas a esa fruta prohibida que no se mira con inocencia, pero tampoco solo con deseo; se mira con fascinación, como algo que sabes que puede cambiarte si te acercas demasiado."    },

    {
      title: "Hilito",

      artist: "Romeo Santos",

      meaning:
        "Representa un vínculo frágil que se sostiene por una pequeña esperanza y por el miedo a perder lo que todavía une a dos personas.",

      interpretation:
        "La canción muestra cómo algo puede sentirse delicado sin dejar de ser importante. Un hilo puede parecer poco, pero mientras exista todavía conecta dos extremos.",

      why:
        "Me recuerda a ti porque hubo momentos en los que sentí que lo nuestro dependía de algo muy fino: una llamada, un mensaje, una decisión o la confianza. Y aun así ese hilo sigue ahí, recordándome que todavía hay una historia que merece ser tratada con cuidado."
    },

    {
      title: "Solo por un Beso",

      artist: "Aventura",

      meaning:
        "Habla del poder de un beso para despertar deseo, ilusión y una emoción que cambia por completo la manera de mirar a alguien.",

      interpretation:
        "El beso funciona como símbolo de todo lo que todavía no ha ocurrido, pero ya se imagina. Es pequeño en apariencia, aunque puede contener una enorme carga emocional y física.",

      why:
        "Me recuerda a ti por todos esos besitos a distancia que han terminado dejándome pensando más de la cuenta. Me da curiosidad saber qué pasaría cuando uno de esos besos deje de ser un sonido o un emoji y se convierta en algo real, cerca y sin una pantalla entre nosotros."
    },

    {
      title: "Anyone",

      artist: "Justin Bieber",

      meaning:
        "Es una declaración de elección y fidelidad hacia una persona que se siente difícil de reemplazar.",

      interpretation:
        "Más que decir que no existe nadie más en el mundo, expresa que hay alguien cuya forma de conectar contigo tiene un valor particular y no se copia fácilmente.",

      why:
        "Me recuerda a ti porque lo que tenemos posee detalles que no encuentro en cualquier conversación: la manera en que podemos pasar de lo tierno a lo serio, de reírnos a quedarnos en silencio y aun así sentirnos cerca. Esa combinación tiene tu nombre."
    },

    {
      title: "2 Much",

      artist: "Justin Bieber",

      meaning:
        "Habla de pensar tanto en alguien que cualquier cantidad de tiempo juntos parece insuficiente.",

      interpretation:
        "La canción refleja una admiración constante: querer escuchar más, saber más y quedarse un poco más, incluso después de una conversación larga.",

      why:
        "Me recuerda a ti porque hemos podido pasar horas hablando y todavía queda la sensación de que faltó tiempo. Incluso después de despedirnos, alguna frase, tu voz o una broma vuelve a mi cabeza y hace que quiera saber un poquito más de ti."
    },

    {
      title: "Eres Mi Religión",

      artist: "Maná",

      meaning:
        "Presenta el amor como fe, refugio y una fuerza capaz de devolver esperanza.",

      interpretation:
        "No significa convertir literalmente a una persona en una religión, sino reconocer que su presencia puede ofrecer calma, orientación y una razón para volver a creer en algo bonito.",

      why:
        "Me recuerda a ti porque has conseguido tranquilizarme en momentos en los que mi cabeza iba demasiado rápido. Hay algo en tu voz y en la manera en que me hablas que a veces se siente como volver a un lugar seguro."
    },

    {
      title: "Bendita Tu Luz",

      artist: "Maná",

      meaning:
        "Celebra la suerte de coincidir con una persona que ilumina la vida de una forma inesperada.",

      interpretation:
        "La canción convierte un encuentro aparentemente casual en algo digno de agradecer. Habla de esa coincidencia que, con el tiempo, empieza a sentirse importante.",

      why:
        "Me recuerda a ti porque todo empezó con una coincidencia en las clases de inglés y terminó convirtiéndose en llamadas, confianza, madrugadas y emociones que ninguno podía imaginar al principio. Entre tantas personas, me alegra haber coincidido precisamente contigo."
    },

    {
      title: "Por Mil Noches",

      artist: "Airbag",

      meaning:
        "Habla de la ausencia, la espera y de cómo el paso de las noches hace más evidente cuánto se extraña a alguien.",

      interpretation:
        "La canción retrata la melancolía de acostumbrarse a una presencia y luego notar su falta. La distancia convierte los pequeños hábitos en recuerdos muy grandes.",

      why:
        "Me recuerda a ti porque después de acostumbrarme a tus mensajes, a tu voz y a dormir alguna vez en llamada, una noche silenciosa se siente diferente. Cuando alguien entra en tu rutina emocional, su ausencia hace más ruido del que uno esperaba."
    },

    {
      title: "Yellow",

      artist: "Coldplay",

      meaning:
        "Es una declaración de cariño sincero y admiración hacia alguien que ilumina el mundo de quien canta.",

      interpretation:
        "El color amarillo representa calidez, esperanza y esa luz que no necesita ser perfecta ni intensa para transformar el paisaje.",

      why:
        "Me recuerda a ti porque tienes una forma muy tuya de iluminar mis días. A veces basta con un mensaje, una risa o escuchar cómo dices algo con esa voz que tanto me gusta para que una jornada común se sienta un poco más bonita."
    },

    {
      title: "Sparks",

      artist: "Coldplay",

      meaning:
        "Habla de una chispa emocional que se mantiene viva a pesar de los errores, la distancia o la incertidumbre.",

      interpretation:
        "Es una canción íntima y vulnerable. No presume un amor perfecto; reconoce que algo importante puede sobrevivir de manera silenciosa incluso cuando hay dudas.",

      why:
        "Me recuerda a ti porque, aunque hubo momentos confusos y conversaciones difíciles, la chispa entre nosotros nunca terminó de apagarse. A veces se nota en una broma, en cómo volvemos a buscarnos o en esa cercanía que reaparece cuando bajamos la guardia."
    },

    {
      title: "Perfect",

      artist: "Ed Sheeran",

      meaning:
        "Habla de mirar a alguien con ternura e imaginar que podría formar parte de un futuro compartido.",

      interpretation:
        "La perfección de la canción no significa ausencia de defectos; significa encontrar belleza en la persona real, en sus gestos, su historia y su manera particular de existir.",

      why:
        "Me recuerda a ti porque, aunque todavía no sé qué forma tendrá nuestra historia, a veces me permito imaginar momentos sencillos contigo: vernos, caminar, conversar sin prisa y descubrir cómo se siente compartir el mismo espacio."
    },

    {
      title: "Just The Way You Are",

      artist: "Bruno Mars",

      meaning:
        "Es una celebración de la belleza y del valor de una persona sin exigirle que cambie para ser querida.",

      interpretation:
        "La canción habla de admirar a alguien tal como es: con su carácter, su pasado, sus días luminosos, sus dudas y sus contradicciones.",

      why:
        "Me recuerda a ti porque no quiero que seas una versión diseñada para gustarme. Me atrae la Carmen real: la que puede ser dulce, fuerte, confundida, divertida, coqueta o seria. Incluso cuando no entiendo todo de ti, sigo queriendo conocerte tal como eres."
    },

    {
      title: "Turning Page",

      artist: "Sleeping At Last",

      meaning:
        "Representa el comienzo de un nuevo capítulo cuando alguien aparece y modifica la forma en que imaginabas tu historia.",

      interpretation:
        "La canción habla de avanzar con vulnerabilidad. Pasar la página no significa borrar el pasado, sino permitir que algo nuevo se escriba con paciencia y verdad.",

      why:
        "Me recuerda a ti porque llegaste en un momento en el que ambos cargábamos historias y preguntas. No sé cuántas páginas escribiremos, pero sí sé que conocerte abrió un capítulo distinto en mí: más sincero, más paciente y también más valiente."
    },

    {
      title: "Tu Sancho",

      artist: "Fuerza Regida",

      meaning:
        "Tiene una energía atrevida, segura y juguetona; habla de deseo, complicidad y de entrar en escena sin demasiada timidez.",

      interpretation:
        "No la relaciono literalmente con ser el otro ni con una infidelidad. Para mí funciona como el personaje pícaro de la playlist: esa versión confiada que aparece cuando la conversación deja de ser inocente y ambos sabemos perfectamente qué estamos insinuando.",

      why:
        "Me recuerda a ti porque suena a esa parte de mí que deja de pedir permiso cuando siente química. No habla de amor tranquilo ni de ternura; habla del deseo con sonrisa de culpable, de la tentación que aparece aunque uno intente portarse bien, y de esa seguridad peligrosa que nace cuando alguien te provoca lo suficiente como para querer entrar en escena."
    },

        {
      title: "MAMMAMIA",

      artist: "Måneskin",

      meaning:
        "Representa una atracción inmediata, descontrolada y llena de magnetismo. La canción transmite la sensación de que una persona entra en tu vida y, sin pedir permiso, altera tu forma de pensar, de hablar y hasta de comportarte.",

      interpretation:
        "No la interpreto únicamente como deseo físico. También habla de esa fascinación provocadora que hace que uno pierda un poco la compostura y se permita ser más atrevido. Es una energía rebelde, juguetona e intensa, donde ambas personas saben que existe química y deciden no fingir demasiada inocencia.",

      why:
      "Me recuerda a ti porque tiene esa energía de ‘me desarmas y encima lo sabes’. No habla de una ternura suave, sino de ese magnetismo que vuelve difícil comportarse con calma. Contigo esta canción representa la parte más rebelde y provocadora de lo que siento: esa sensación de querer acercarme, jugar con el peligro y admitir que hay personas que no necesitan tocarte para hacerte perder el control."    },

    {
      title: "I WANNA BE YOUR SLAVE",

      artist: "Måneskin",

      meaning:
        "Habla de los contrastes que pueden existir dentro del deseo y de una relación: ser fuerte y vulnerable, dulce y provocador, protector y necesitado, obediente y dominante. La persona no quiere mostrar una sola versión de sí misma, sino entregarse con todas sus contradicciones.",

      interpretation:
        "Las metáforas extremas no deben tomarse literalmente. Expresan la necesidad de ser aceptado en todas las facetas posibles. Amar y desear a alguien también implica permitir que vea la parte segura, la parte insegura, la ternura, el orgullo, el fuego y aquello que normalmente uno intenta esconder.",

      why:
        "Me recuerda a Carmen porque con ella no aparece una sola versión de mí. A veces me nace cuidarla y hablarle con ternura; otras veces soy yo quien queda vulnerable ante su voz, sus palabras o la posibilidad de que se aleje. Y también existe esa parte traviesa en la que ambos podemos provocar, jugar y cambiar de papel sin perder la confianza ni el respeto."
    },

    {
      title: "The First Time",

      artist: "Damiano David",

      meaning:
        "Habla de cómo conocer a una persona puede devolverle intensidad a una vida que antes se sentía automática, invisible o sin rumbo. Ese primer encuentro emocional se convierte en una experiencia tan fuerte que ninguna distracción anterior logra compararse con ella.",

      interpretation:
        "La canción no se limita al primer encuentro físico. Puede representar la primera conversación que realmente despierta algo, la primera llamada que dura demasiado, el primer momento en que alguien deja de sentirse como una persona cualquiera y empieza a ocupar un lugar inesperado en tus pensamientos.",

      why:
        "Me recuerda a Carmen porque apareció de una manera que no parecía destinada a convertirse en algo tan grande. Empezamos con preguntas, conversaciones y llamadas, pero terminó despertando en mí ganas de escribir, crear, dedicar canciones y construir toda esta página. No fue solamente conocerla; fue volver a sentir inspiración a través de alguien."
    },

    {
      title: "Zombie Lady",

      artist: "Damiano David",

      meaning:
        "Es una fantasía romántica de estética gótica sobre amar a alguien incluso más allá de la vida. Utiliza imágenes oscuras, corazones, tumbas y referencias a Emily y Victor para convertir el amor eterno en algo extraño, teatral y al mismo tiempo profundamente tierno.",

      interpretation:
        "No habla literalmente de morir por alguien. Presenta una devoción que reconoce las sombras, las heridas y las partes imperfectas de una persona, pero que aun así desea permanecer. Su oscuridad no elimina el romanticismo; lo vuelve más dramático, intenso y distinto al amor perfecto de los cuentos tradicionales.",

      why:
        "Me recuerda a Carmen porque mi manera de relacionarla con el amor no siempre nace de imágenes suaves. También aparece entre fuego, pecado, fe, ruinas, ángeles y oscuridad. Ella despertó en mí esa clase de romanticismo que puede ser tierno y, al mismo tiempo, un poco peligroso. No se trata de idealizarla, sino de sentir que incluso sus partes complejas podrían inspirar algo hermoso."
    },

  ];

  /*=========================================
          ABRIR Y CERRAR MODALES
  =========================================*/

  function setOverlayVisible(overlay, visible) {
    overlay.classList.toggle("show", visible);
    overlay.classList.toggle("hidden", !visible);
  }

  function openArtistModal(artistName) {
    const data = artistData[artistName];

    if (!data) {
      return;
    }

    artistModalImage.src = data.image;
    artistModalTitle.textContent = artistName;
    artistModalStyle.textContent = data.style;
    artistModalBio.textContent = data.bio;

    artistModalFacts.innerHTML = data.facts
      .map((fact) => `<li>${fact}</li>`)
      .join("");

    artistModalSongs.innerHTML = data.songs
      .map((song) => `<li>${song}</li>`)
      .join("");

    setOverlayVisible(artistModal, true);
  }

  function openSongModal(trackName) {
    const data = trackData[trackName];

    if (!data) {
      return;
    }

    songModalImage.src = data.image;
    songModalTitle.textContent = data.title;
    songModalArtist.textContent = data.artist;
    songModalMeaning.textContent = data.meaning;

    /*
      Se incluye "por qué me recuerda a Carmen"
      dentro del mismo campo de interpretación.
      Así no tienes que modificar el HTML.
    */

    songModalInterpretation.innerHTML = `
      ${data.interpretation}

      <br><br>

      <strong>¿Por qué me recuerda a Carmen?</strong>

      <br>

      ${data.why}
    `;

    setOverlayVisible(songModal, true);
  }

  /*=========================================
              CONSTRUIR RULETA
  =========================================*/

  function buildRouletteWheel() {
    if (rouletteBuilt) {
      return;
    }

    const segmentAngle =
      360 / rouletteSongs.length;

    const gradientStops =
      rouletteSongs.map((_, index) => {
        const from = index * segmentAngle;
        const to = (index + 1) * segmentAngle;

        const shade =
          index % 2 === 0
            ? "#fdf2f8"
            : "#e9d5fe";

        return `${shade} ${from}deg ${to}deg`;
      });

    rouletteWheel.style.background = `
      conic-gradient(
        from -${segmentAngle / 2}deg,
        ${gradientStops.join(", ")}
      )
    `;

    rouletteWheel.innerHTML = "";

    rouletteSongs.forEach((song, index) => {
      const label = document.createElement("div");

      label.className = "roulette-label";

      const angle = index * segmentAngle;

      label.style.left = "50%";
      label.style.top = "50%";
      label.style.transformOrigin = "0% 50%";

      label.style.transform = `
        rotate(${angle}deg)
        translateX(140px)
      `;

      label.style.background = "transparent";
      label.style.boxShadow = "none";

      label.innerHTML = `
        <span>
          ${index + 1}. ${song.title}
        </span>
      `;

      rouletteWheel.appendChild(label);
    });

    rouletteBuilt = true;
  }

  function openRouletteModal() {
    buildRouletteWheel();

    rouletteResult.classList.add("hidden");
    rouletteResult.innerHTML = "";

    setOverlayVisible(rouletteModal, true);
  }

  function closeAllModals() {
    setOverlayVisible(artistModal, false);
    setOverlayVisible(songModal, false);
    setOverlayVisible(rouletteModal, false);
  }

  /*=========================================
              EVENTOS DE BOTONES
  =========================================*/

  artistButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openArtistModal(btn.dataset.artist);
    });
  });

  featuredSongButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openSongModal(btn.dataset.track);
    });
  });

  btnMeaning.addEventListener(
    "click",
    openRouletteModal
  );

  btnSpotify.addEventListener("click", () => {
    window.location.href = "playlist.html";
  });

  closeArtistModal.addEventListener("click", () => {
    setOverlayVisible(artistModal, false);
  });

  closeSongModal.addEventListener("click", () => {
    setOverlayVisible(songModal, false);
  });

  closeRouletteModal.addEventListener("click", () => {
    setOverlayVisible(rouletteModal, false);
  });

  [
    artistModal,
    songModal,
    rouletteModal
  ].forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) {
        setOverlayVisible(overlay, false);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllModals();
    }
  });

  /*=========================================
                  GIRAR RULETA
  =========================================*/

  spinRoulette.addEventListener("click", () => {
    if (spinning) {
      return;
    }

    spinning = true;

    // Reinicia y reproduce el sonido
    spinSound.currentTime = 0;

    spinSound
      .play()
      .catch(() => {});

    rouletteResult.classList.add("hidden");
    rouletteResult.innerHTML = "";

    const index =
      Math.floor(
        Math.random() * rouletteSongs.length
      );

    const spins =
      5 + Math.floor(Math.random() * 3);

    const segmentAngle =
      360 / rouletteSongs.length;

    const targetRotation =
      spins * 360 -
      (
        index * segmentAngle +
        segmentAngle / 2
      );

    rouletteRotation += targetRotation;

    rouletteWheel.style.transition =
      "transform 4s cubic-bezier(0.15, 0.85, 0.15, 1)";

    rouletteWheel.style.transform =
      `rotate(${rouletteRotation}deg)`;

    setTimeout(() => {
      // Pausa el sonido cuando termina de girar
      spinSound.pause();

      const song = rouletteSongs[index];

      rouletteResult.innerHTML = `
        <div class="roulette-result-card">

          <img
            src="${makeArtwork({
              title: song.title,
              subtitle: song.artist,
              from: "#fef2f2",
              to: "#e9d5ff",
              symbol: "♪"
            })}"
            alt="${song.title}"
          />

          <div>

            <h3 class="roulette-result-title">
              ${song.title}
            </h3>

            <p class="modal-tag">
              ${song.artist}
            </p>

            <h4>Significado</h4>

            <p>
              ${song.meaning}
            </p>

            <h4>Interpretación</h4>

            <p>
              ${song.interpretation}
            </p>

            <h4>¿Por qué me recuerda a Carmen?</h4>

            <p>
              ${song.why}
            </p>

            <div class="roulette-result-actions">

              <button
                id="rouletteAgain"
                class="result-mini-btn"
                type="button"
              >
                Otra canción
              </button>

            </div>

          </div>

        </div>
      `;

      rouletteResult.classList.remove("hidden");

      const rouletteAgain =
        document.getElementById("rouletteAgain");

      rouletteAgain.addEventListener("click", () => {
        rouletteResult.classList.add("hidden");
        rouletteResult.innerHTML = "";
      });

      spinning = false;
    }, 4100);
  });

  const segmentAngle = 360 / rouletteSongs.length;
});

/*=========================================
      CINE, SERIES Y SUEÑOS
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

  /*=========================================
              CINE Y SERIES
  =========================================*/

  const screenData = {

    conjuro: {

      title: "El Conjuro",

      type: "Terror sobrenatural",

      icon: "🕯️",

      description:
        "Una historia donde el miedo no depende solamente de lo que aparece en la oscuridad, sino de todo lo que podría estar escondiéndose detrás de ella.",

      carmen:
        "Que no te conformas con historias suaves. Te gustan aquellas que generan tensión, despiertan curiosidad y consiguen mantenerte atenta hasta el final.",

      plan:
        "Verla juntos alguna noche. Tú eliges la película y yo finjo que no me asusté."

    },

    insidious: {

      title: "Insidious",

      type: "Miedo psicológico",

      icon: "🚪",

      description:
        "Una historia que convierte lo familiar en algo inquietante. Juega con aquello que no se puede explicar y con la sensación de que existe algo al otro lado.",

      carmen:
        "Que tu curiosidad suele ser más fuerte que el miedo. Incluso cuando algo te asusta, también quieres saber qué está pasando y qué se esconde detrás.",

      plan:
        "Una maratón con algo de comer, la luz apagada y el derecho de pausar cuando cualquiera de los dos quiera hacerse el valiente."

    },

    camino: {

      title: "Camino hacia el Terror",

      type: "Tensión y supervivencia",

      icon: "🌲",

      description:
        "Una historia donde una decisión equivocada puede convertir un camino común en una situación de la que parece imposible escapar.",

      carmen:
        "Que disfrutas las historias intensas, aquellas que obligan a imaginar qué harías tú y hasta dónde serías capaz de llegar para sobrevivir.",

      plan:
        "Verla juntos y discutir después todas las decisiones absurdas de los personajes, como si nosotros hubiéramos actuado perfectamente."

    },

    euphoria: {

      title: "Euphoria",

      type: "Drama emocional",

      icon: "✨",

      description:
        "Una historia de personajes imperfectos que sienten demasiado, se equivocan y buscan una forma de entenderse dentro de un mundo emocionalmente complejo.",

      carmen:
        "Que no solamente te interesan los sustos. También te llaman la atención las historias intensas, sensibles y humanas, incluso cuando muestran partes incómodas de las personas.",

      plan:
        "Elegir un capítulo importante, verlo juntos y después quedarnos conversando sobre quién tenía razón y quién necesitaba tomar mejores decisiones."

    },

    reasons: {

      title: "13 Reasons Why",

      type: "Drama y consecuencias",

      icon: "🎧",

      description:
        "Una historia sobre aquello que las personas callan, el peso de las decisiones y cómo una acción aparentemente pequeña puede afectar profundamente a alguien.",

      carmen:
        "Que puedes conectar con historias que no se quedan solamente en la superficie. Te interesan los personajes que cargan emociones difíciles y los relatos que dejan preguntas después de terminar.",

      plan:
        "Volver a verla desde una mirada más madura y conversar sin juzgar rápidamente a cada personaje."

    },

    patrick: {

      title: "Patrick Wilson",

      type: "Actor recurrente",

      icon: "🎬",

      description:
        "Un rostro que aparece en varios de los universos de terror que más te gustan y que terminó convirtiéndose en una presencia familiar dentro de esas historias.",

      carmen:
        "Que también recuerdas los pequeños elementos que conectan tus películas favoritas: actores, ambientes, detalles y sensaciones que hacen que una historia tenga una identidad propia.",

      plan:
        "Hacer una pequeña maratón de sus películas y comprobar cuántas escenas podemos ver antes de que alguno empiece a mirar detrás de la puerta."

    }

  };


  const screenCards =
    document.querySelectorAll(".screen-card");

  const screenDetail =
    document.getElementById("screenDetail");

  const screenDetailIcon =
    document.getElementById("screenDetailIcon");

  const screenDetailType =
    document.getElementById("screenDetailType");

  const screenDetailTitle =
    document.getElementById("screenDetailTitle");

  const screenDetailDescription =
    document.getElementById("screenDetailDescription");

  const screenDetailCarmen =
    document.getElementById("screenDetailCarmen");

  const screenDetailPlan =
    document.getElementById("screenDetailPlan");

  const pickMovieBtn =
    document.getElementById("pickMovieBtn");

  const pickMovieText =
    document.getElementById("pickMovieText");


  function showScreenDetail(key) {

    const data = screenData[key];

    if (!data) {
      return;
    }

    screenCards.forEach((card) => {

      card.classList.toggle(
        "active",
        card.dataset.screen === key
      );

    });

    screenDetailIcon.textContent =
      data.icon;

    screenDetailType.textContent =
      data.type;

    screenDetailTitle.textContent =
      data.title;

    screenDetailDescription.textContent =
      data.description;

    screenDetailCarmen.textContent =
      data.carmen;

    screenDetailPlan.textContent =
      data.plan;

    /*
      Reinicia la animación del panel.
    */

    screenDetail.style.animation = "none";

    screenDetail.offsetHeight;

    screenDetail.style.animation =
      "softReveal .45s ease";

  }


  screenCards.forEach((card) => {

    card.addEventListener("click", () => {

      showScreenDetail(
        card.dataset.screen
      );

    });

  });


  let lastScreenChoice = "";

  pickMovieBtn.addEventListener("click", () => {

    const keys =
      Object.keys(screenData);

    let randomKey;

    do {

      randomKey =
        keys[
          Math.floor(
            Math.random() * keys.length
          )
        ];

    } while (
      randomKey === lastScreenChoice &&
      keys.length > 1
    );

    lastScreenChoice = randomKey;

    const choice =
      screenData[randomKey];

    pickMovieText.textContent =
      `Hoy toca: ${choice.title}. Ya no se aceptan cambios.`;

    showScreenDetail(randomKey);

    screenDetail.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  });


  /*=========================================
                  SUEÑOS
  =========================================*/

  const dreamData = {

    independencia: {

      title: "Tener tu propio espacio",

      icon: "🏡",

      description:
        "Independizarte no sería solamente cambiar de casa. Sería construir un lugar en el que puedas tomar tus propias decisiones, descansar y sentir que cada rincón te pertenece.",

      message:
        "Deseo que algún día abras la puerta de tu propio hogar, mires todo lo que conseguiste y recuerdes que cada esfuerzo realmente valió la pena."

    },

    clinica: {

      title: "Construir tu propia clínica",

      icon: "🩺",

      description:
        "Tener tu propia clínica significaría transformar tu vocación y tus conocimientos en algo construido por ti, con tu estilo, tus decisiones y tu manera particular de cuidar.",

      message:
        "Deseo que algún día veas tu nombre en la entrada de ese lugar y sientas orgullo por cada noche difícil que tuviste que superar para llegar hasta allí."

    },

    paises: {

      title: "Conocer al menos cinco países",

      icon: "✈️",

      description:
        "Viajar sería descubrir paisajes, personas, comidas y versiones de ti que todavía no conoces. Cada destino podría convertirse en una historia nueva para contar.",

      message:
        "Deseo que tu pasaporte termine lleno de sellos, que tengas cientos de fotografías y que nunca dejes de sentir curiosidad por todo lo que existe fuera de lo conocido."

    },

    mexico: {

      title: "Llegar finalmente a México",

      icon: "🇲🇽",

      description:
        "México no aparece en tu lista como un destino cualquiera. Es uno de esos lugares que ya ocupan un espacio en tu imaginación incluso antes de haberlos conocido.",

      message:
        "Deseo que algún día estés allí, tomes una fotografía y puedas decir con una sonrisa: por fin cumplí este sueño."

    }

  };


  const dreamSteps =
    document.querySelectorAll(".dream-step");

  const dreamDetail =
    document.getElementById("dreamDetail");

  const dreamDetailIcon =
    document.getElementById("dreamDetailIcon");

  const dreamDetailTitle =
    document.getElementById("dreamDetailTitle");

  const dreamDetailDescription =
    document.getElementById(
      "dreamDetailDescription"
    );

  const dreamDetailMessage =
    document.getElementById(
      "dreamDetailMessage"
    );

  const dreamWishBtn =
    document.getElementById("dreamWishBtn");

  const dreamWish =
    document.getElementById("dreamWish");


  function showDreamDetail(key) {

    const data = dreamData[key];

    if (!data) {
      return;
    }

    dreamSteps.forEach((step) => {

      step.classList.toggle(
        "active",
        step.dataset.dream === key
      );

    });

    dreamDetailIcon.textContent =
      data.icon;

    dreamDetailTitle.textContent =
      data.title;

    dreamDetailDescription.textContent =
      data.description;

    dreamDetailMessage.textContent =
      data.message;

    dreamWish.classList.add("hidden");
    dreamWish.textContent = "";

    dreamDetail.style.animation = "none";

    dreamDetail.offsetHeight;

    dreamDetail.style.animation =
      "softReveal .45s ease";

  }


  dreamSteps.forEach((step) => {

    step.addEventListener("click", () => {

      showDreamDetail(
        step.dataset.dream
      );

    });

  });


  const futureWishes = [

    "Deseo que nunca tengas que hacerte más pequeña para caber en los planes o en la vida de otra persona.",

    "Deseo que encuentres un lugar donde puedas sentirte tranquila, segura y orgullosa de la mujer en la que te estás convirtiendo.",

    "Deseo que tus logros nunca te hagan olvidar todo lo que tuviste que superar para conseguirlos.",

    "Deseo que conozcas lugares nuevos, pero que siempre exista un sitio al que puedas llamar hogar.",

    "Deseo que la vida te devuelva, de maneras inesperadas, toda la dedicación y el cuidado que entregas a los demás.",

    "Deseo que no abandones un sueño solamente porque tarda más de lo que imaginabas."

  ];


  let wishIndex = 0;


  dreamWishBtn.addEventListener("click", () => {

    dreamWish.textContent =
      futureWishes[wishIndex];

    dreamWish.classList.remove("hidden");

    wishIndex =
      (wishIndex + 1) %
      futureWishes.length;

  });

});

/* =====================================================
   REFUGIO EMOCIONAL + CARTAS + POEMAS
   Pega este bloque al final de app.js
====================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const sanctuary = document.getElementById("emotionalSanctuary");

  if (!sanctuary) {
    return;
  }

  const emotionButtons = sanctuary.querySelectorAll(".sanctuary-emotion-btn");
  const experience = document.getElementById("sanctuaryExperience");
  const moodIcon = document.getElementById("sanctuaryMoodIcon");
  const moodTitle = document.getElementById("sanctuaryMoodTitle");
  const phraseBox = document.getElementById("sanctuaryPhrase");
  const anotherPhraseBtn = document.getElementById("sanctuaryAnotherPhrase");
  const companionButtons = sanctuary.querySelectorAll(".sanctuary-companion-btn");
  const supportContent = document.getElementById("sanctuarySupportContent");
  const letterName = document.getElementById("sanctuaryLetterName");
  const openRelatedLetterBtn = document.getElementById("sanctuaryOpenLetter");
  const emotionGarden = document.getElementById("emotionGarden");

  const letterModal = document.getElementById("letterModal");
  const letterModalDate = document.getElementById("letterModalDate");
  const letterModalTitle = document.getElementById("letterModalTitle");
  const letterModalSubtitle = document.getElementById("letterModalSubtitle");
  const letterModalBody = document.getElementById("letterModalBody");
  const letterModalMedia = document.getElementById("letterModalMedia");
  const envelopeButtons = document.querySelectorAll(".antique-envelope");

  const poetryShelf = document.getElementById("poetryShelf");
  const poetryFilters = document.querySelectorAll(".poetry-filter");
  const poetryModal = document.getElementById("poetryModal");
  const poetryModalTheme = document.getElementById("poetryModalTheme");
  const poetryModalTitle = document.getElementById("poetryModalTitle");
  const poetryModalAuthor = document.getElementById("poetryModalAuthor");
  const poetryModalWhy = document.getElementById("poetryModalWhy");
  const poetryModalBridge = document.getElementById("poetryModalBridge");
  const poetryModalText =document.getElementById("poetryModalText");

  let currentEmotion = "";
  let currentSupport = "words";
  let currentLetterKey = "";

  const emotionalContent = {
    feliz: {
      label: "Feliz",
      icon: "😊",
      flower: "🌼",
      letterKey: "feliz",
      phrases: [
        "Me gusta imaginarte así: ligera, sonriente y con esa energía bonita que hace que todo alrededor parezca un poco más amable.",
        "Guarda este instante, Carmen. Los días buenos también merecen quedarse y convertirse en recuerdos a los que puedas volver.",
        "Ojalá hoy haya muchas razones para esa sonrisa, y ojalá alguna pequeña parte de mí también haya ayudado a provocarla.",
        "No minimices tu alegría. Después de todo lo que trabajas, cuidas y resistes, también mereces celebrar sin sentir culpa.",
        "Si hoy estás feliz, disfrútalo completo. No le busques un problema al momento bonito: déjalo existir y abrázalo."
      ],
      support: {
        words: {
          title: "Quiero celebrar contigo",
          text: "Cuéntate a ti misma qué hizo especial este día. A veces la felicidad parece pequeña hasta que la nombramos: una buena noticia, una conversación, una comida rica, un descanso o simplemente sentir paz."
        },
        calm: {
          title: "Guarda la sensación",
          text: "Cierra los ojos durante unos segundos y recuerda cómo se siente este momento en tu cuerpo. Respira y guárdalo como una fotografía invisible para los días que necesiten un poco de luz."
        },
        near: {
          title: "Una sonrisa que atraviesa la distancia",
          text: "Me gusta pensar que, aunque no esté a tu lado, puedo imaginar esa sonrisa. Y sí: si hoy estás radiante, seguramente me quedarían ganas de molestarte un poco, hacerte reír más y pedirte uno de esos besitos que tanto me gustan."
        }
      }
    },

    triste: {
      label: "Triste",
      icon: "🥺",
      flower: "🪻",
      letterKey: "triste",
      phrases: [
        "No voy a pedirte que sonrías ni que estés bien enseguida. Puedes quedarte aquí un momento sin fingir nada.",
        "Lo que sientes no se vuelve menos importante porque todavía no sepas explicarlo. Tu tristeza también merece espacio.",
        "Hoy no tienes que ser fuerte para todos. Puedes bajar la guardia, respirar y dejar que el día avance más despacio.",
        "No puedo borrar aquello que te duele, pero sí puedo dejarte estas palabras para que no tengas que atravesarlo sintiéndote completamente sola.",
        "Un mal día no dice quién eres ni cancela todo lo bueno que existe en ti. Es solo un día difícil, no tu historia completa."
      ],
      support: {
        words: {
          title: "No tienes que justificarlo",
          text: "Puedes sentirte mal sin preparar una explicación perfecta. A veces el corazón llega cansado antes de que la cabeza entienda por qué. Date permiso para sentir, llorar o guardar silencio."
        },
        calm: {
          title: "Solo por este minuto",
          text: "Suelta los hombros. Apoya los pies. Inhala lentamente durante cuatro segundos, mantén dos y exhala durante seis. No intentes resolver toda tu vida: vuelve únicamente a esta respiración."
        },
        near: {
          title: "Me quedaría contigo sin exigir palabras",
          text: "Si estuviera cerca, no intentaría darte un discurso. Probablemente te abrazaría, dejaría que apoyaras la cabeza donde quisieras y me quedaría contigo hasta que el peso se hiciera un poco más llevadero."
        }
      }
    },

    cansada: {
      label: "Cansada",
      icon: "😴",
      flower: "💜",
      letterKey: "dormir",
      phrases: [
        "Descansa, Carmen. No todo lo pendiente tiene que ser resuelto hoy, y tu cuerpo no debería pagar el precio de querer poder con todo.",
        "Has sostenido bastante por hoy. Ahora también mereces que el mundo espere un momento mientras tú recuperas fuerzas.",
        "Estar cansada no significa que seas débil; significa que has estado dando de ti durante mucho tiempo y necesitas volver a cuidarte.",
        "Comer algo, tomar agua, apagar el ruido y dormir también son tareas importantes. No las dejes siempre para el final.",
        "Después de un turno largo o de un día pesado, no tienes que demostrar nada. Tu única obligación ahora puede ser descansar."
      ],
      support: {
        words: {
          title: "Tu esfuerzo ya fue suficiente por hoy",
          text: "No midas tu valor por la cantidad de cosas que todavía faltan. Eres enfermera, trabajas, cuidas y también tienes tus propios sueños. Descansar no te aleja de ellos; te permite seguir construyéndolos."
        },
        calm: {
          title: "Baja el ritmo",
          text: "Afloja la mandíbula, suelta las manos y respira lento. Pon el teléfono a un lado durante cinco minutos. No tienes que responder, organizar ni anticipar nada ahora."
        },
        near: {
          title: "Una voz para cerrar el día",
          text: "Recuerdo lo tranquila que podía sentirse una llamada cuando ya no quedaba energía para hablar demasiado. A veces bastaba con saber que el otro seguía ahí. Por eso esta emoción está conectada con la carta para cuando no puedas dormir."
        }
      }
    },

    desanimada: {
      label: "Desanimada",
      icon: "😔",
      flower: "🌱",
      letterKey: "dudas",
      phrases: [
        "Que hoy no puedas ver el camino completo no significa que no estés avanzando. Algunos progresos ocurren en silencio.",
        "No te compares con la versión de otra persona que solo conoces por fuera. Tu proceso tiene su propio tiempo y su propia dificultad.",
        "Has sobrevivido a días en los que también pensaste que no podías más. No olvides todas las veces que continuaste aun con miedo.",
        "Un paso pequeño sigue siendo movimiento. Hoy no necesitas conquistar el mundo; basta con no abandonarte a ti misma.",
        "Tus sueños no dejan de pertenecerte porque tarden. La clínica, los viajes y tu independencia también se construyen con días lentos."
      ],
      support: {
        words: {
          title: "Mira todo lo que ya existe en ti",
          text: "Tienes sensibilidad para cuidar, disciplina para trabajar y la capacidad de seguir deseando un futuro propio. No necesitas sentirte invencible para continuar; solo necesitas recordar que tu historia no termina en un día gris."
        },
        calm: {
          title: "Reduce el mundo a una sola cosa",
          text: "Elige una tarea sencilla: ducharte, comer, ordenar algo pequeño o descansar veinte minutos. Haz únicamente eso. Después decides el siguiente paso, no antes."
        },
        near: {
          title: "Yo también veo lo que quizá hoy no ves",
          text: "Veo a una mujer que trabaja turnos difíciles, que quiere independizarse, conocer países y construir algo suyo. Puede que hoy dudes, pero tus sueños dicen mucho sobre la fuerza que existe en ti."
        }
      }
    },

    enojada: {
      label: "Enojada",
      icon: "😠",
      flower: "🌺",
      letterKey: "enojada",
      phrases: [
        "Tu enojo también merece ser escuchado. No tienes que esconderlo para resultar más cómoda para los demás.",
        "No respondas desde el instante más intenso si sabes que después podría dolerte. Primero respira; luego decide qué merece una conversación.",
        "Puedes estar molesta y seguir siendo una persona buena. Una emoción fuerte no borra todo lo demás que eres.",
        "No conviertas el enojo en una guerra contra ti misma. Identifica qué límite se cruzó y qué necesitas proteger.",
        "Hay cosas que se solucionan hablando y otras alejándose un momento. Elegir una pausa también puede ser una forma de cuidarte."
      ],
      support: {
        words: {
          title: "Tu molestia tiene una razón",
          text: "Antes de pensar en responder, intenta nombrar lo que realmente te dolió: ¿fue la acción, la falta de consideración, el miedo o sentir que no te escucharon? Saberlo puede ayudarte a pedir lo que necesitas."
        },
        calm: {
          title: "Suelta la primera reacción",
          text: "Respira, camina un poco o escribe lo que quisieras decir sin enviarlo. Espera hasta que tus palabras puedan proteger tu verdad sin convertirse en algo que después te pese."
        },
        near: {
          title: "Incluso si el enojo es conmigo",
          text: "No quisiera defenderme antes de escucharte. Si hice algo que te lastimó, preferiría comprenderlo y asumir mi parte. Tu tranquilidad vale más que ganar una discusión."
        }
      }
    },

    ansiosa: {
      label: "Ansiosa",
      icon: "😰",
      flower: "🪷",
      letterKey: "abrazo",
      phrases: [
        "No tienes que resolver ahora todo lo que podría pasar mañana. En este instante solo existe el lugar donde estás y tu siguiente respiración.",
        "Tu mente está intentando protegerte imaginando demasiados escenarios. Agradécele el intento y vuelve lentamente a lo que sí es real.",
        "No todo pensamiento urgente necesita una respuesta inmediata. Algunos solo necesitan pasar sin que los conviertas en una orden.",
        "Mira a tu alrededor: nombra tres cosas que ves, dos sonidos que escuchas y una sensación física. Vuelve aquí.",
        "Respira conmigo: entra el aire, quédate un instante y suéltalo despacio. No estás obligada a tener todas las respuestas hoy."
      ],
      support: {
        words: {
          title: "Lo que imaginas no es una sentencia",
          text: "La ansiedad puede hacer que una posibilidad se sienta como una certeza. Intenta separar lo que sabes, lo que temes y lo que todavía no ha ocurrido. Son cosas diferentes."
        },
        calm: {
          title: "Vuelve al presente",
          text: "Observa tres cosas a tu alrededor. Escucha dos sonidos. Siente un punto de apoyo de tu cuerpo. Luego haz tres respiraciones lentas. No necesitas ir más lejos que eso."
        },
        near: {
          title: "Déjame ser un punto quieto",
          text: "No puedo prometerte que todo saldrá exactamente como quieres, pero sí puedo ofrecerte palabras sin prisa. Si pudiera, te tomaría de la mano y te recordaría que no tienes que atravesar cada miedo sola."
        }
      }
    },

    enamorada: {
      label: "Enamorada",
      icon: "❤️",
      flower: "🌹",
      letterKey: "extranar",
      phrases: [
        "Entonces hoy el corazón anda haciendo ruido… y yo no voy a fingir que no me da curiosidad saber quién lo tiene así.",
        "Estar enamorada también es descubrir que una voz, una canción o un mensaje pueden cambiar el ritmo completo de un día.",
        "Ojalá ese sentimiento te haga sentir libre, cuidada y segura; nunca más pequeña, culpable o escondida.",
        "El amor bonito no necesita apagar tu personalidad. Debería hacerte sentir todavía más tú.",
        "Si hoy estás enamorada, disfruta la ternura, la emoción y también ese fuego travieso que aparece cuando existe confianza."
      ],
      support: {
        words: {
          title: "Que el amor también te cuide",
          text: "No te conformes únicamente con sentir mucho. Mereces reciprocidad, claridad, respeto y tranquilidad. El corazón puede ser intenso sin dejar de ser consciente."
        },
        calm: {
          title: "No corras delante de la historia",
          text: "Disfruta lo que existe sin obligarlo a convertirse inmediatamente en una promesa. A veces lo más bonito es descubrir a la otra persona con paciencia y verdad."
        },
        near: {
          title: "La parte que no es tan inocente",
          text: "Hay afectos que se sienten suaves y otros momentos en los que la confianza cambia la temperatura de una conversación. Besitos, bromas, silencios y esa sensación de que ambos entendieron algo sin decirlo completo."
        }
      }
    },

    vacia: {
      label: "Vacía",
      icon: "🤍",
      flower: "🤍",
      letterKey: "sola",
      phrases: [
        "No voy a exigirte que sientas algo ahora. A veces quedarse en silencio también es una manera de sobrevivir al cansancio emocional.",
        "Sentirte vacía no significa que no haya nada dentro de ti. Tal vez llevas demasiado tiempo sosteniendo cosas sin descanso.",
        "No llenes el silencio con cualquier persona, pensamiento o decisión solo para escapar de él. Puedes permanecer aquí un momento.",
        "Hoy quizá no necesites motivación, sino suavidad. Comer algo, descansar y dejar de exigirte también cuenta.",
        "Incluso cuando no logras sentir mucho, sigues siendo tú. Tu valor no depende de estar brillante, productiva o cariñosa todo el tiempo."
      ],
      support: {
        words: {
          title: "No tienes que fabricar una emoción",
          text: "Puedes reconocer este estado sin apresurarte a cambiarlo. Pregúntate con calma qué necesita tu cuerpo: sueño, comida, silencio, compañía o simplemente dejar de rendir por un rato."
        },
        calm: {
          title: "Quédate en lo sencillo",
          text: "Siente el peso de tu cuerpo donde estás. Respira sin contar. Mira un objeto cercano y describe mentalmente su forma y su color. No intentes sentir mejor; solo intenta estar presente."
        },
        near: {
          title: "La presencia no siempre necesita conversación",
          text: "Si estuviera cerca, no te obligaría a contarme nada. Podríamos compartir el mismo espacio en silencio, con música baja o una película, hasta que estar acompañada dejara de sentirse como una obligación."
        }
      }
    }
  };

  const letters = {
    triste: {
      title: "Ábreme cuando estés triste",
      subtitle: "No para obligarte a estar bien, sino para quedarme un momento contigo.",
      paragraphs: [
        "Carmen, si abriste esta carta, quizá hoy algo pesa más de lo normal. No sé si fue una noticia, una discusión, el cansancio acumulado o una tristeza que apareció sin avisar. Tampoco voy a pedirte que me expliques todo. Hay emociones que primero necesitan ser sentidas antes de poder convertirse en palabras.",
        "No quiero decirte que dejes de llorar ni repetirte que todo estará bien como si una frase pudiera resolverlo. Quiero recordarte algo más sencillo: no tienes que ser fuerte durante cada minuto del día. Puedes descansar de sostener a los demás. Puedes admitir que algo te dolió. Puedes guardar silencio sin sentir que estás decepcionando a nadie.",
        "Me gustaría poder estar cerca para darte un abrazo largo, de esos que no exigen una conversación inmediata. Me quedaría allí hasta que tu respiración bajara un poco y hasta que el mundo dejara de sentirse tan grande. Como no puedo atravesar la distancia en este instante, te dejo estas palabras y un pequeño espacio para mi voz.",
        "No eres menos valiosa por tener un día difícil. Sigues siendo la mujer que trabaja, cuida, sueña con su propia clínica, imagina viajes y conserva ternura incluso después de experiencias complicadas. Hoy quizá no puedas verlo, así que déjame recordártelo yo.",
        "No necesitas responder esta carta. Solo respira, toma agua y ve despacio. Mañana no tiene que resolverse esta noche."
      ],
      audio: {
        enabled: true,
        src: "assets/audio/cartas/triste.mp3",
        title: "Un abrazo con mi voz"
      }
    },

    dormir: {
      title: "Ábreme cuando no puedas dormir",
      subtitle: "Para esas noches en las que la cabeza sigue despierta aunque el cuerpo ya esté cansado.",
      paragraphs: [
        "Hola, Carmen. Si llegaste hasta aquí, probablemente la noche está demasiado silenciosa o tu mente decidió recordar, imaginar y preocuparse por todo al mismo tiempo. Antes que nada, no luches contra el sueño como si fuera una competencia. Cuanto más te exiges dormir, más lejos parece irse.",
        "Acuéstate como estés más cómoda. Suelta los hombros. Afloja la mandíbula. No tienes que ordenar toda tu vida antes de cerrar los ojos. Las conversaciones pendientes, el trabajo, los planes y los temores pueden esperar unas horas. No desaparecerán por descansar, pero tú podrás mirarlos mañana con un poco más de fuerza.",
        "Recuerdo la intimidad tranquila de quedarnos en llamada cuando ya no había demasiado que decir. A veces la compañía no consistía en hablar, sino en saber que la otra persona seguía allí, respirando al otro lado. Por eso quise dejarte un audio: no como una solución mágica, sino como una presencia pequeña para una noche difícil.",
        "Ponlo con volumen bajo. Cierra los ojos y deja que mi voz ocupe solo el espacio necesario. No tienes que contestar, sonreír ni pensar en algo bonito. Solo descansar. Y si el sueño tarda, no te castigues. Incluso permanecer acostada y respirar es una forma de cuidar tu cuerpo.",
        "Buenas noches, Carmen. Ojalá esta página consiga hacer por ti una parte de aquello que tantas veces deseé a la distancia: acompañarte hasta que el mundo se vuelva un poco más silencioso."
      ],
      audio: {
        enabled: true,
        src: "assets/audio/cartas/no-puedas-dormir.mp3",
        title: "Escuchar antes de dormir"
      }
    },

    abrazo: {
      title: "Ábreme cuando necesites un abrazo",
      subtitle: "Un abrazo pendiente, guardado hasta que la distancia deje de interponerse.",
      paragraphs: [
        "Hay días en los que ninguna explicación sirve y lo único que uno quisiera es sentir unos brazos alrededor, sin preguntas y sin prisa. Si hoy es uno de esos días, imagina por un momento que la distancia se hizo pequeña y que este sobre consiguió guardar algo más que palabras.",
        "Mi abrazo no llegaría para decirte que todo está bien cuando no lo está. Llegaría para permitirte descansar un poco del mundo. Te sostendría con cuidado, sin apretar demasiado y sin soltarte antes de tiempo. Si quisieras hablar, te escucharía. Si prefirieras guardar silencio, no intentaría llenarlo.",
        "Quizá apoyarías la cabeza en mi pecho o en mi hombro. Tal vez yo te acariciaría el cabello y haría alguna broma tonta cuando sintiera que la tristeza comienza a aflojar. No para quitar importancia a lo que sientes, sino porque también me gusta esa forma nuestra de pasar de lo serio a una sonrisa inesperada.",
        "Sé que una carta no reemplaza el contacto real. Por eso no quiero fingir que este abrazo digital es suficiente. Prefiero llamarlo una promesa sencilla: cuando algún día podamos encontrarnos frente a frente, te deberé uno de verdad. Uno que no dependa de una pantalla, de una llamada ni de imaginar cómo sería tenerte cerca.",
        "Mientras tanto, guarda este. No caduca y no exige nada a cambio."
      ]
    },

    dudas: {
      title: "Ábreme cuando dudes de ti",
      subtitle: "Para cuando tus miedos hablen más fuerte que todo lo que ya has demostrado.",
      paragraphs: [
        "Carmen, sé que hay días en los que uno mira sus metas y solamente ve la distancia que falta. La independencia parece lejana, la clínica parece enorme, viajar parece costoso y el cansancio hace que cualquier sueño se sienta demasiado ambicioso. Pero tus dudas no son una evaluación objetiva de tu capacidad; son la voz de una versión agotada de ti.",
        "Quiero recordarte a la mujer que trabaja turnos difíciles, que cuida a otras personas incluso cuando también necesita descanso, que ha atravesado cambios y aun conserva deseos propios. No eres solamente lo que todavía no lograste. También eres cada decisión, cada madrugada, cada esfuerzo y cada vez que continuaste aunque no te sintieras preparada.",
        "No tienes que compararte con nadie. No conoces las ventajas, las pérdidas ni el ritmo de la vida de los demás. Tu camino puede demorarse y seguir siendo válido. Un sueño no pierde valor porque necesite años, pausas o una ruta diferente a la que imaginaste al principio.",
        "Cuando dudes, vuelve a lo concreto: ya tienes una profesión, experiencia, sensibilidad para cuidar y una idea del futuro que quieres construir. Eso no garantiza que todo sea fácil, pero demuestra que no estás empezando desde cero.",
        "Yo no te admiro porque seas perfecta. Te admiro porque eres real, porque a veces te cansas y aun así sigues imaginando un lugar propio. No abandones a esa Carmen del futuro solamente porque hoy no puedas verla con claridad."
      ]
    },

    enojada: {
      title: "Ábreme cuando estés enojada conmigo",
      subtitle: "Para que mi orgullo nunca hable más fuerte que el respeto que te debo.",
      paragraphs: [
        "Si abriste esta carta porque hice algo que te molestó, no quiero comenzar defendiéndome. Antes de explicar mis intenciones, debería ser capaz de escuchar el efecto que tuvieron mis acciones. A veces uno puede herir incluso sin haber querido hacerlo, y decir ‘no fue mi intención’ no borra automáticamente lo que la otra persona sintió.",
        "No quiero que ocultes tu enojo para protegerme ni que finjas tranquilidad para evitar una conversación incómoda. Prefiero que me digas qué límite crucé, qué palabra te dolió o en qué momento sentiste que no te estaba tomando en cuenta. Puede que necesite tiempo para procesarlo, pero no quiero responder convirtiendo tu emoción en un ataque contra mí.",
        "También prometo respetar una pausa. Si necesitas distancia, no debería perseguirte por otros medios ni exigir una respuesta inmediata. La confianza no se cuida solamente hablando; también se cuida sabiendo cuándo detenerse y permitir que la otra persona respire.",
        "No puedo prometer que nunca me equivocaré. Sí puedo prometer que no quiero usar el cariño como excusa para ignorar tus límites. Si debo pedir perdón, quiero hacerlo sin manipularte para que me tranquilices. Si hay algo que reparar, prefiero demostrarlo con cambios y no con discursos perfectos.",
        "Tu tranquilidad vale más que ganar una discusión. Y si alguna vez volvemos a conversar después de un conflicto, deseo que sea porque ambos lo elegimos desde la calma, no desde la culpa o el miedo a perder al otro."
      ]
    },

    sola: {
      title: "Ábreme cuando te sientas sola",
      subtitle: "Para recordarte que la soledad no siempre significa que nadie haya pensado en ti.",
      paragraphs: [
        "Sentirse sola no siempre depende de cuántas personas haya alrededor. A veces ocurre en medio del trabajo, de una conversación o incluso al lado de alguien. Es esa sensación de no saber dónde dejar lo que sientes o de pensar que nadie entendería completamente lo que pasa dentro de ti.",
        "No quiero decirte que nunca estás sola como si una frase pudiera borrar esa experiencia. Quiero decirte que has dejado una huella real. Tu voz, tus audios, tus bromas, tus palabras cariñosas y hasta tus silencios han formado parte de mis días. Existes en recuerdos pequeños que aparecen sin que yo los llame.",
        "También quiero que recuerdes algo más amplio que nuestra historia: eres importante para más personas de las que quizá alcanzas a ver cuando estás mal. Tu trabajo toca vidas. Tu manera de cuidar, escuchar y estar presente tiene consecuencias que muchas veces nadie te dice.",
        "Si hoy necesitas compañía, busca a alguien seguro. Escribe, llama, acércate a quien pueda estar realmente contigo. No conviertas esta página en el único lugar donde pides ayuda. Yo quise dejarte palabras, pero también deseo que tu vida esté llena de vínculos reales que te sostengan.",
        "Y mientras encuentras esa presencia, quédate aquí un rato. No tienes que hacer nada para merecer este espacio."
      ]
    },

    feliz: {
      title: "Ábreme cuando estés feliz",
      subtitle: "Porque también quiero acompañar tus días luminosos, no solamente aparecer cuando algo duele.",
      paragraphs: [
        "Carmen, si hoy estás feliz, quiero que leas esto sin buscar una tristeza escondida. Este sobre no contiene una advertencia ni un ‘aprovecha porque todo pasa’. Contiene una celebración sencilla: me alegra saber que existe un día en el que te sientes bien.",
        "Me gusta imaginar tu sonrisa, esa forma en la que seguramente cambia tu voz cuando estás emocionada y las ganas que te dan de contar algo de golpe. Ojalá hayas recibido una buena noticia, descansado después de un turno, comido algo que te gusta o simplemente despertado con el corazón más ligero.",
        "No disminuyas ese momento por miedo a que termine. Disfrutar no es tentar a la mala suerte. Mereces días tranquilos, viajes, proyectos que funcionen, una casa que se sienta tuya, una clínica con tu nombre y muchas historias que todavía no puedes imaginar.",
        "También me gusta pensar que quizá alguna conversación nuestra consiguió hacerte reír. Si fue así, lo guardo como un pequeño privilegio. Siempre me ha parecido especial poder pasar de algo serio a una broma, de un silencio a un ‘besito’, y sentir que la distancia se reduce durante unos minutos.",
        "Celebra. Toma una foto, escribe lo que ocurrió o cuéntaselo a alguien. Los días felices también necesitan memoria."
      ]
    },

    extranar: {
      title: "Ábreme cuando me extrañes",
      subtitle: "Una pequeña forma de verme y escucharme cuando la distancia se sienta más grande.",
      paragraphs: [
        "Si abriste esta carta porque me extrañas, confieso que una parte de mí sonríe al pensar que conseguí quedarme en algún rincón de tus días. No porque quiera que estés triste, sino porque extrañar significa que algo compartido tuvo suficiente valor como para dejar ausencia.",
        "Yo también he recordado nuestras llamadas, la confianza que fue creciendo, los momentos en los que el tiempo pasó más rápido de lo esperado y esa manera tan nuestra de alternar ternura, bromas y conversaciones que subían un poco de temperatura. Hay voces que uno escucha y olvida; la tuya aprendió a aparecer en mi cabeza incluso cuando el teléfono estaba en silencio.",
        "Me habría gustado que este apartado pudiera atravesar kilómetros. Que al abrirlo apareciera de verdad frente a ti, no como una promesa enorme, sino como un momento sencillo: sentarnos, mirarnos sin cámara, reírnos de los nervios y comprobar si toda esa química también sabe existir fuera de una pantalla.",
        "Por eso aquí puede ir un video mío. No necesito hacer algo espectacular. Bastaría con mirarte desde la cámara, hablarte con calma y dejarte un saludo real. Algo que puedas reproducir cuando quieras recordar mi rostro, mi voz y la forma en que digo tu nombre.",
        "Mientras ese encuentro no exista, te dejo esto: un pedacito de mí guardado en una página. Sin exigirte una respuesta, sin pedirte que sientas algo específico. Solo para acompañar la distancia durante unos minutos."
      ],
      audio: {
        enabled: true,
        src: "assets/audio/cartas/me-extranes.mp3",
        title: "Escuchar mi voz"
      },
      video: {
        enabled: false,
        src: "assets/video/para-cuando-me-extranes.mp4",
        poster: "assets/img/fondo-portada.jpg",
        title: "Un mensaje para cuando quieras verme"
      }
    }
  };

  const poetryData = [
    {
      author: "Mario Benedetti",
      title: "Táctica y estrategia",
      category: "complicidad",
      theme: "Acercarse poco a poco",
      why: "Porque nuestra conexión no apareció completa desde el primer día: fue creciendo con conversaciones, confianza y pequeños gestos que terminaron ocupando un lugar importante.",
      bridge: "Lo relaciono con esa forma lenta de conocer a alguien hasta que, sin hacer ruido, ya forma parte de tu rutina emocional."
    },
    {
      author: "Mario Benedetti",
      title: "Hagamos un trato",
      category: "ternura",
      theme: "Apoyo y presencia",
      why: "Porque querer también puede significar ofrecer compañía sin exigir que la otra persona esté siempre bien.",
      bridge: "Me recuerda a la intención de estar, preguntar si comiste, si descansaste y si necesitas hablar, sin convertir el cuidado en control."
    },
    {
      author: "Mario Benedetti",
      title: "Te quiero",
      category: "complicidad",
      theme: "Amor construido en equipo",
      why: "Porque la complicidad puede ser más íntima que cualquier declaración grandiosa.",
      bridge: "Lo conecto con nuestras bromas, llamadas, confianza y con esa forma de pasar de lo cotidiano a algo profundamente personal."
    },
    {
      author: "Mario Benedetti",
      title: "Viceversa",
      category: "deseo",
      theme: "Nervios y contradicción",
      why: "Porque sentir algo por alguien también puede traer miedo, deseo, dudas y ganas de acercarse al mismo tiempo.",
      bridge: "Se parece a esos momentos en los que la cabeza pide prudencia, pero una voz, un mensaje o un besito vuelve a encender la conexión."
    },
    {
      author: "Jaime Sabines",
      title: "Llegaste a tiempo",
      category: "ternura",
      theme: "La coincidencia correcta",
      why: "Porque algunas personas aparecen en una etapa inesperada y aun así logran sentirse oportunas.",
      bridge: "Me lleva a las clases de inglés y a cómo una coincidencia terminó convirtiéndose en conversaciones que ninguno había planeado."
    },
    {
      author: "Jaime Sabines",
      title: "Me tienes en tus manos",
      category: "deseo",
      theme: "Vulnerabilidad",
      why: "Porque confiar en alguien es permitirle conocer partes que normalmente mantenemos protegidas.",
      bridge: "Lo relaciono con la intimidad emocional de contar miedos, deseos y cosas que no se comparten con cualquier persona."
    },
    {
      author: "Jaime Sabines",
      title: "Te amo",
      category: "deseo",
      theme: "Intensidad directa",
      why: "Porque a veces el sentimiento no cabe en explicaciones demasiado cuidadosas.",
      bridge: "Representa la parte impulsiva del cariño: esa que quiere decir mucho aun cuando todavía intenta entender qué lugar ocupa."
    },
    {
      author: "Jaime Sabines",
      title: "No es que muera de amor",
      category: "ausencia",
      theme: "Dolor e intensidad",
      why: "Porque la ausencia puede sentirse enorme sin necesidad de convertirla en una promesa dramática.",
      bridge: "Me recuerda a cómo una llamada, un mensaje o una voz pueden hacer falta cuando se vuelven parte de la rutina."
    },
    {
      author: "Jaime Sabines",
      title: "Tu nombre",
      category: "ternura",
      theme: "Una presencia en pocas palabras",
      why: "Porque hay nombres que terminan cargando recuerdos, tonos de voz y momentos completos.",
      bridge: "Carmen dejó de ser solamente un nombre cuando comenzó a significar llamadas, rosas, días nublados y una historia particular."
    },
    {
      author: "Gustavo Adolfo Bécquer",
      title: "Rima XXI",
      category: "ternura",
      theme: "La persona amada como poesía",
      why: "Porque algunas personas no solo inspiran palabras: parecen convertirse en la razón por la que uno quiere escribirlas.",
      bridge: "Esta página existe precisamente por eso: por intentar traducir en imágenes, música y texto todo lo que una persona provoca."
    },
    {
      author: "Gustavo Adolfo Bécquer",
      title: "Rima XXIII",
      category: "deseo",
      theme: "Una mirada y un beso",
      why: "Porque un gesto pequeño puede contener una promesa enorme cuando existe atracción.",
      bridge: "Lo relaciono con la curiosidad de descubrir qué pasaría cuando los besitos a distancia se conviertan en uno real."
    },
    {
      author: "Federico García Lorca",
      title: "Soneto de la dulce queja",
      category: "ausencia",
      theme: "Miedo a perder la presencia",
      why: "Porque querer también expone el miedo de que la otra persona se aleje o deje de mirar de la misma manera.",
      bridge: "Lo conecto con la fragilidad que aparece cuando un vínculo importa y no existe certeza sobre cuánto durará."
    },
    {
      author: "Julio Cortázar",
      title: "Los amantes",
      category: "complicidad",
      theme: "Un mundo compartido",
      why: "Porque dos personas pueden crear códigos y espacios que solo ellas entienden.",
      bridge: "Me recuerda a las bromas privadas, los apodos y la sensación de que algunas conversaciones pertenecen únicamente a quienes las vivieron."
    },
    {
      author: "Julio Cortázar",
      title: "El futuro",
      category: "ausencia",
      theme: "Lo que pudo ser",
      why: "Porque imaginar el mañana también significa aceptar que no todo está asegurado.",
      bridge: "Lo relaciono con esa mezcla de ilusión y prudencia que aparece cuando uno quiere conocer a alguien más allá de las pantallas."
    },
    {
      author: "Julio Cortázar",
      title: "Una carta de amor",
      category: "ternura",
      theme: "Decir por escrito",
      why: "Porque algunas emociones encuentran mejor su forma cuando se convierten en carta.",
      bridge: "Toda esta sección nace de eso: dejar palabras que puedan abrirse en otro momento, cuando una conversación no sea suficiente."
    },
    {
      author: "Alejandra Pizarnik",
      title: "Presencia",
      category: "ausencia",
      theme: "Alguien que permanece",
      why: "Porque una persona puede seguir presente incluso cuando no está físicamente cerca.",
      bridge: "Me recuerda a cómo una voz o un recuerdo puede quedarse acompañando después de terminar una llamada."
    },
    {
      author: "Ángel González",
      title: "Mientras tú existas",
      category: "ternura",
      theme: "La existencia como certeza",
      why: "Porque a veces basta saber que la otra persona existe en el mundo para sentir que algo tiene sentido.",
      bridge: "Lo conecto con la gratitud sencilla de haber coincidido, aunque la historia no pueda definirse con facilidad."
    },
    {
      author: "Luis Cernuda",
      title: "Te quiero",
      category: "deseo",
      theme: "Decirlo de muchas formas",
      why: "Porque el afecto intenta encontrar distintas maneras de expresarse cuando una sola frase parece insuficiente.",
      bridge: "Esta página es precisamente una acumulación de formas: colores, canciones, cartas, sueños y pequeños detalles."
    },
    {
      author: "Luis Cernuda",
      title: "Contigo",
      category: "ternura",
      theme: "La compañía elegida",
      why: "Porque algunas presencias cambian la forma en que se siente el tiempo.",
      bridge: "Me recuerda a las conversaciones que debían durar poco y terminaron robándonos parte de la madrugada."
    },
    {
      author: "José Ángel Buesa",
      title: "Poema del renunciamiento",
      category: "ausencia",
      theme: "Querer y saber soltar",
      why: "Porque amar no siempre significa retener; a veces implica respetar una decisión aunque duela.",
      bridge: "Lo relaciono con la necesidad de cuidar también los límites de la otra persona y no convertir el cariño en presión."
    },
    {
      author: "José Ángel Buesa",
      title: "Canción del amor prohibido",
      category: "deseo",
      theme: "Atracción y límite",
      why: "Porque existen conexiones intensas que aparecen dentro de circunstancias complicadas.",
      bridge: "Me lleva a esa tensión entre lo que se siente, lo que se desea y lo que debe manejarse con responsabilidad."
    },
    {
      author: "Rabindranath Tagore",
      title: "Amor infinito",
      category: "ternura",
      theme: "Un sentimiento que atraviesa el tiempo",
      why: "Porque algunas emociones parecen reconocer algo antiguo incluso dentro de una historia reciente.",
      bridge: "Lo relaciono con la sensación de familiaridad que puede nacer en conversaciones sinceras, aunque dos personas todavía tengan mucho por descubrir."
    },
    {
      author: "Rainer Maria Rilke",
      title: "Canción de amor",
      category: "complicidad",
      theme: "Dos almas que se rozan",
      why: "Porque la intimidad también aparece cuando dos mundos interiores empiezan a escucharse.",
      bridge: "Me recuerda a esas llamadas donde la conversación dejó de ser superficial y comenzó a revelar miedos, deseos y contradicciones."
    },
    {
      author: "Rainer Maria Rilke",
      title: "Las rosas",
      category: "ternura",
      theme: "Belleza y fragilidad",
      why: "Porque las rosas pueden ser delicadas, intensas y protegerse con espinas al mismo tiempo.",
      bridge: "Por eso terminan recordándome a Carmen: por el color, la fuerza y la sensibilidad que no se entrega a cualquiera."
    },
    {
      author: "E. E. Cummings",
      title: "i carry your heart with me",
      category: "ternura",
      theme: "Llevar a alguien dentro",
      why: "Porque una persona puede acompañarte en pensamientos y decisiones aunque no esté a tu lado.",
      bridge: "Lo relaciono con esa presencia silenciosa que permanece después de una llamada, una canción o un mensaje."
    },

        /*=========================================
          DEVOCIONES DE FUEGO
    =========================================*/

      {
        author: "Autor por identificar",
        title: "Condena hecha misericordia",
        category: "fuego",
        theme: "Pecado convertido en gloria",

        text: `
  Eres mi condena hecha misericordia
  y mi pecado convertido en gloria.
        `,

        why:
          "Porque representa esa contradicción de encontrar algo luminoso dentro de una conexión que también puede sentirse peligrosa.",

        bridge:
          "La relaciono contigo por esa mezcla entre ternura, deseo y circunstancias que no siempre hacen sencillo lo que se siente."
      },

      {
        author: "Autor por identificar",
        title: "La fe de tu nombre",
        category: "fuego",
        theme: "Devoción y deseo",

        text: `
  Mi corazón no sabe rezar,
  pero reconoce tu nombre
  sin siquiera preguntar.

  Entre tus ojos y los míos nació la fe.

  Veo tu cuerpo como quien toma
  la Eucaristía por primera vez.
        `,

        why:
          "Porque convierte la atracción en una experiencia casi sagrada, como si conocer a alguien pudiera despertar una fe inesperada.",

        bridge:
          "Me lleva a la manera en que tu mirada imaginada, tu voz y tu presencia terminaron adquiriendo un significado especial para mí."
      },

      {
        author: "Autor por identificar",
        title: "Déjame arder",
        category: "fuego",
        theme: "Renacer entre llamas",

        text: `
  Si amarte significara quemarme,
  entonces déjame arder.

  Déjame bailar en tus llamas
  como polvo de ceniza
  que intenta renacer.
        `,

        why:
          "Porque habla de aceptar la intensidad de un sentimiento aun sabiendo que puede transformar o doler.",

        bridge:
          "Lo relaciono con esa parte de mí que prefiere sentir algo verdadero antes que protegerse detrás de la indiferencia."
      },

      {
        author: "Autor por identificar",
        title: "Fundirme en tu fuego",
        category: "fuego",
        theme: "Entrega sin reservas",

        text: `
  Contigo entendí
  el significado de arder.

  Y aunque me convierta en ceniza,
  decido fundirme en tu fuego.
        `,

        why:
          "Porque presenta el amor como una transformación profunda, no como una emoción ligera o pasajera.",

        bridge:
          "Me recuerda a cómo una persona puede alterar la rutina, la inspiración y hasta la forma de entender lo que uno desea."
      },

      {
        author: "Autor por identificar",
        title: "El reino inclinado",
        category: "fuego",
        theme: "Rendirse ante alguien",

        text: `
  Yo, que reinaba sobre todo,
  no supe gobernarme ante ti.

  Tus ojos me cautivaron;
  tu sonrisa bastó
  para inclinar mi reino ante tu nombre.

  No supe negarme.

  Y es que ante tu voz,
  ¿cómo no rendirme?
        `,

        why:
          "Porque muestra cómo hasta una persona orgullosa o segura puede perder el control ante alguien que realmente le importa.",

        bridge:
          "Lo relaciono especialmente con tu voz, porque consiguió volverse una de esas cosas capaces de suavizarme y desarmarme."
      },

      {
        author: "Autor por identificar",
        title: "No quiero salvarme",
        category: "fuego",
        theme: "Elegir la condena",

        text: `
  Sé que eres el fuego
  y podrías consumirme,
  pero no quiero salvarme
  si tú eres mi condena.
        `,

        why:
          "Porque expresa la decisión de acercarse incluso cuando existe conciencia del riesgo emocional.",

        bridge:
          "Representa la tensión entre saber que algo puede complicarte y, aun así, no poder fingir que no lo deseas."
      },

      {
        author: "Autor por identificar",
        title: "Pecado en silencio",
        category: "fuego",
        theme: "Tiempo, deseo y secreto",

        text: `
  Bailemos al compás del tiempo
  como un pecado
  que aprendió a arder en silencio.

  Y si el tiempo se detiene,
  que sea para condenarnos en un beso.
        `,

        why:
          "Porque convierte el deseo en un baile secreto que existe aunque el mundo exterior continúe avanzando.",

        bridge:
          "Me recuerda a esas conversaciones donde el tiempo parecía detenerse y el tono podía cambiar con una sola palabra o un besito."
      },

      {
        author: "Autor por identificar",
        title: "Humo divino",
        category: "fuego",
        theme: "Deseo y delirio",

        text: `
  Enséñame a arder contigo
  o déjame ahogarme
  en tu humo divino.

  No quiero salvarme;
  solo quiero ser tu delirio.
        `,

        why:
          "Porque habla de una atracción capaz de nublar la razón y convertir el deseo en una especie de delirio compartido.",

        bridge:
          "Lo relaciono con la parte más coqueta de nuestra confianza, esa que aparece cuando dejamos de fingir demasiada inocencia."
      },

      {
        author: "Autor por identificar",
        title: "Oración concedida",
        category: "fuego",
        theme: "Entrega y plegaria",

        text: `
  Me entrego a ti
  como el siervo a Dios.

  Quiero ser tu oración perfecta
  y la plegaria
  que el cielo decidió concederte.
        `,

        why:
          "Porque transforma la entrega amorosa en una plegaria que desea ser escuchada y recibida.",

        bridge:
          "Me lleva a la idea de querer convertirme en algo bonito dentro de tu vida, no por obligación, sino porque tú quieras conservarlo."
      },

      {
        author: "Autor por identificar",
        title: "El cuerpo del pecado",
        category: "fuego",
        theme: "Correr hacia lo prohibido",

        text: `
  Iría corriendo hacia ti
  sin importar las consecuencias
  ni el castigo
  que el Altísimo tenga sobre mí.

  Si tú eres el pecado,
  yo seré el cuerpo
  que vive para llevarlo a cabo.
        `,

        why:
          "Porque representa el impulso de acercarse incluso cuando la prudencia recomienda mantenerse lejos.",

        bridge:
          "Lo relaciono con esa lucha entre lo correcto, lo complicado y aquello que el corazón sigue queriendo."
      },

      {
        author: "Autor por identificar",
        title: "Salvación vacía",
        category: "fuego",
        theme: "Perderse con alguien",

        text: `
  No quiero el perdón de Dios
  si eso significa alejarme de ti.

  Prefiero una condena a tu lado
  y perderme en tu oscuridad,
  a una salvación vacía
  en mi inmensa eternidad.
        `,

        why:
          "Porque confronta la idea de una vida aparentemente correcta pero emocionalmente vacía.",

        bridge:
          "La interpreto como una metáfora extrema sobre preferir una verdad intensa antes que una tranquilidad construida desde la ausencia."
      },

      {
        author: "Autor por identificar",
        title: "Templo de tus besos",
        category: "fuego",
        theme: "Adoración íntima",

        text: `
  Y si amarte fuera templo,
  yo viviría de rodillas
  ante tus besos,
  aunque me consuma en ellos.
        `,

        why:
          "Porque convierte el beso en altar y el deseo en una forma de reverencia.",

        bridge:
          "Me recuerda a todos esos besitos a distancia y a la curiosidad de saber cómo se sentirían cuando dejen de existir detrás de una pantalla."
      },

      {
        author: "Autor por identificar",
        title: "El dolor que escribe",
        category: "fuego",
        theme: "Amar también desde la dificultad",

        text: `
  Amo lo doloroso que es amarte.

  Y aunque sea difícil quedarme contigo,
  el dolor no es problema
  para unas manos que necesitan escribir.

  Y qué mejor
  si se trata de ti.
        `,

        why:
          "Porque muestra cómo incluso una emoción difícil puede convertirse en inspiración y escritura.",

        bridge:
          "Lo relaciono con esta página: una forma de transformar lo que siento, lo bonito y lo complicado, en algo que pueda permanecer."
      },

      {
        author: "Autor por identificar",
        title: "Estar bien contigo",
        category: "fuego",
        theme: "Amor detrás del incendio",

        text: `
  Te amo incluso
  si tu fuego acaba conmigo.

  Te amo,
  y yo solo quiero
  estar bien contigo.
        `,

        why:
          "Porque después de toda la intensidad reduce el deseo a algo sencillo: estar en paz con la persona que importa.",

        bridge:
          "Me recuerda que, más allá del fuego y las palabras grandes, lo que verdaderamente deseo es que podamos tratarnos bien."
      },

      {
        author: "Autor por identificar",
        title: "Ceniza sin ti",
        category: "fuego",
        theme: "Miedo a la ausencia",

        text: `
  No temo a ser fuego;
  temo a ser ceniza sin ti.

  Sin tu cálida presencia,
  ¿qué será de mí?
        `,

        why:
          "Porque el verdadero temor no está en sentir demasiado, sino en quedarse únicamente con las cenizas de lo vivido.",

        bridge:
          "Lo relaciono con el miedo de perder la comunicación y con el silencio que queda cuando uno se acostumbra a la presencia de alguien."
      },

      {
        author: "Autor por identificar",
        title: "Te obsequio mi voz",
        category: "fuego",
        theme: "Voz, destino y entrega",

        text: `
  Te obsequio mi voz,
  aunque me guste gritarle al mundo
  lo que me provocas.

  Porque yo por ti
  aceptaría mi destino,
  incluso si se llama derrota.
        `,

        why:
          "Porque la voz se convierte en regalo, confesión y testimonio de aquello que alguien provoca.",

        bridge:
          "Este fragmento tiene un significado especial porque la voz forma parte de nuestras llamadas y de la intimidad que nació al escucharnos."
      },

      {
        author: "Autor por identificar",
        title: "El más bello fulgor",
        category: "fuego",
        theme: "Incendios románticos",

        text: `
  Has provocado en mí
  incendios sin fin.

  Y no de mala manera,
  sino en la forma más romántica
  que puede existir.

  Por ti iría
  donde la llama me guíe,
  aun con ardor,
  porque tu flama es para mí
  el más bello fulgor.
        `,

        why:
          "Porque describe una intensidad que no destruye solamente: también ilumina, inspira y vuelve hermoso el camino.",

        bridge:
          "Me recuerda a cómo pensar en ti consiguió devolverme inspiración y ganas de crear algo tan grande como esta página."
      },

      {
        author: "Autor por identificar",
        title: "Lujuria hecha carne",
        category: "fuego",
        theme: "Deseo sin inocencia",

        text: `
  Eres mi pecado más grande,
  mi lujuria hecha carne.

  Ante ti me rindo;
  por ti, en sombras, me ilumino.

  Y si un día te lo preguntas:
  sí, muero de amor por ti.
        `,

        why:
          "Porque une deseo físico, rendición emocional y una confesión que ya no pretende esconderse.",

        bridge:
          "Representa la parte más intensa y provocadora de la colección, donde la atracción deja de hablar mediante insinuaciones."
      },

      {
        author: "Autor por identificar",
        title: "El juicio final",
        category: "fuego",
        theme: "Elegir sin arrepentimiento",

        text: `
  Si he de enfrentar el juicio final
  por elegirte,
  lo haría sin temor.

  Porque rendirme a tus pies
  sería suficiente
  para morir en paz.
        `,

        why:
          "Porque expresa una elección asumida completamente, sin buscar excusas ni negar sus consecuencias.",

        bridge:
          "Lo relaciono con la idea poética de no arrepentirse de haber sentido algo verdadero, aunque la historia no resulte sencilla."
      },

      {
        author: "Autor por identificar",
        title: "Templo entre ruinas",
        category: "fuego",
        theme: "Encontrar algo sagrado en lo roto",

        text: `
  Te encontré entre ruinas
  y, aun así,
  te hice mi templo.

  Soy santificado
  cuando reconozco tus brazos.

  Soy un ángel que teme caer,
  pero, si es por ti,
  descendería al infierno
  solo para verte una última vez.
        `,

        why:
          "Porque habla de hallar refugio y belleza incluso cuando ambas personas cargan historias, heridas o dudas.",

        bridge:
          "Me lleva a pensar que una conexión no necesita nacer dentro de circunstancias perfectas para sentirse profundamente significativa."
      },

      {
        author: "Autor por identificar",
        title: "Devoción sagrada",
        category: "fuego",
        theme: "Inspiración recuperada",

        text: `
  No tenía inspiración,
  pero al pensar en ti
  todo volvió.

  Fui vela ahogada
  en su propio ser,
  y al escribir
  logré encenderme de nuevo
  como algo que el alma anhela.

  Ahora ya no basta
  escribir con cuarenta palabras.

  Quiero alargar esta historia
  y convertirla
  en una devoción sagrada.
        `,

        why:
          "Porque describe exactamente cómo una persona puede convertirse en el origen de una obra mucho más grande de lo previsto.",

        bridge:
          "Es uno de los fragmentos que más se relacionan con esta página: empezó como un detalle y terminó convirtiéndose en una historia completa."
      },

      {
        author: "Autor por identificar",
        title: "Ángel o demonio",
        category: "fuego",
        theme: "Dualidad y elección",

        text: `
  No busco que me elijas;
  solo que quieras
  ser parte de mí.

  Si tú quieres,
  me puedo dividir:

  puedo ser ángel
  y caer por ti,
  o puedo ser tu demonio
  y entregarme a ti.
        `,

        why:
          "Porque muestra dos versiones de una misma entrega: la dulce y la atrevida, la luz y la sombra.",

        bridge:
          "Me recuerda a cómo nuestra comunicación podía pasar de la ternura y la calma a una complicidad mucho más coqueta."
      },

      {
        author: "Autor por identificar",
        title: "No te alejes",
        category: "fuego",
        theme: "Miedo a perder la voz del otro",

        text: `
  Te pido, por favor,
  no te alejes sin razón.

  No sabes lo feliz que me siento
  con solo oír tu voz.

  Cada palabra tuya
  trasciende mi corazón.
        `,

        why:
          "Porque expresa el miedo de perder una comunicación que se volvió emocionalmente importante.",

        bridge:
          "La relaciono con la importancia que tuvieron las llamadas y tu voz, pero no como una exigencia: querer a alguien también implica respetar cuando necesita distancia."
      },

      {
        author: "Autor por identificar",
        title: "Mi mayor ofrenda",
        category: "fuego",
        theme: "Amar incluso desde la partida",

        text: `
  Amarte ha sido
  mi mayor ofrenda.

  Lo hago de la forma
  más sincera.

  Si vine al mundo para sufrir,
  bendito sea el dolor
  que me causas
  al huir de mí.
        `,

        why:
          "Porque convierte el dolor de una posible ausencia en la prueba de que el sentimiento fue auténtico.",

        bridge:
          "Lo interpreto no como una glorificación del sufrimiento, sino como el reconocimiento de que algunas personas dejan huella incluso cuando se alejan."
      },
    /* ESPACIOS PARA TUS POEMAS — COMPLETADOS */
{
      author: "Darwin Torres",
      title: "Donde descansa tu voz",
      category: "ternura",
      theme: "Cuidarte después del cansancio",
      text: `
Carmen,

después de veinticuatro horas
el cuerpo debe hablarte en un idioma pesado:
los párpados tiran hacia abajo,
los hombros guardan nombres, pasos, responsabilidades,
y aun así una parte de ti
se resiste a entregarse al sueño.

Te imagino llegando a casa
con esa guerra pequeña y agotadora:
querer dormir y no poder,
poder dormir y no querer todavía,
como si descansar fuera abandonar por unas horas
todo lo que sostuviste durante el día.

Yo no quisiera preguntarte demasiado.

Quisiera recogerte
antes de que el cansancio termine de alcanzarte,
llevarte a un lugar donde nadie te pida nada,
hacer realidad tus caprichos más pequeños:
la comida exacta,
la almohada correcta,
la luz apagada,
el silencio a la medida de tu respiración.

Y si mi voz te ayuda,
hablaría solo lo necesario.

Porque tu voz también cambia
como cambian las estaciones:
a veces llega firme,
reclamante,
altanera como una tormenta que conoce su rumbo;
otras veces se vuelve dulce,
aniñada,
gentil,
y pide cariño
como quien extiende las manos sin admitir que tiene frío.

Todas esas voces son tuyas.

Y a todas quisiera cuidarlas.

Cuidaría el cansancio de tu cuerpo,
el ruido de tu cabeza,
la parte de ti que se obliga a continuar
cuando ya no queda fuerza para continuar.
Haría silencio para no interrumpir tu sueño
y me quedaría atento,
no para vigilarte,
sino para que tu cuerpo comprenda
que por fin puede bajar la guardia.

No sé decir con exactitud
qué me provoca saber
que mi voz puede tranquilizarte.

Felicidad es una palabra demasiado pequeña.

Es como descubrir un mundo
en algo que para otros sería mínimo:
una respiración que se vuelve lenta,
una frase que ya no terminas,
tu manera de decir “cariño”
antes de que el sueño te gane.

Me enternecen también tus reclamos,
cuando me corriges por mi propio bien,
cuando me tomas desprevenido
con esa forma juguetona
de decir algo serio sin dejar de sonreír.

Y si alguna noche apoyaras tu cabeza sobre mí,
podría ser en una habitación de tarde,
cuando el silencio solo tuviera el ruido de los dos;
o en medio de la naturaleza,
rodeados de hojas, animales y viento,
como si el mundo también quisiera abrazarte.

Mis manos no buscarían nada más
que acariciarte despacio,
hacerte sentir que no tienes que defenderte del descanso,
que por una vez puedes dejar de ser
la que resuelve,
la que trabaja,
la que cuida,
la que sigue.

Sé que llevas una batalla silenciosa:
quieres viajar,
construir tus cosas,
alcanzar tus sueños,
y sabes que cada uno exige sacrificios.
A veces el futuro también cansa
antes de llegar.

Por eso, cuando el mundo te canse,
yo no quiero salvarte.

Quiero sentarme a tu lado.
Quiero cansarme contigo.
Quiero que pongamos ambos el peso en el suelo
y salgamos juntos,
sin héroes,
sin rescates,
solo acompañándonos.

No puedo prometer una eternidad perfecta.

Puedo prometer algo más humano:
que, pase lo que pase,
voy a recordar la curiosa belleza
de haberte encontrado,
la forma en que una voz
puede convertirse en refugio
sin tocar una sola pared.

Y cuando al fin te duermas,
no terminaré este poema.

Lo dejaré hablando cada vez más bajo,
hasta que mis palabras se vuelvan respiración,
hasta que la noche cierre tus ojos
y el amanecer nos encuentre así:

tú, descansando por fin;

y mi voz,
apagándose con cuidado
para no despertarte.
      `,
      why: "Nació de imaginar a Carmen después de una jornada de veinticuatro horas: agotada, dividida entre querer dormir y no poder hacerlo, y de mi deseo de acompañarla sin tratarla como alguien que necesita ser salvada.",
      bridge: "Para mí, cuidar aquí no significa resolverle la vida, sino crear las condiciones para que pueda bajar la guardia y descansar."
    },

    {
      author: "Darwin Torres",
      title: "La rosa que también merece cuidados",
      category: "ternura",
      theme: "Admiración, sueños y futuro",
      text: `
Hay personas que aprenden a cuidar
antes de aprender a dejarse cuidar.

Tú conoces el lenguaje de las heridas,
la paciencia de los turnos largos,
la precisión con la que una mano
puede devolver calma a un cuerpo asustado.

Has aprendido a curar a otros,
pero todavía hay rincones de ti
que merecen la misma delicadeza
con la que atiendes el dolor ajeno.

No lo digo para señalar tus cicatrices.

Lo digo porque incluso una rosa
necesita agua,
aunque tenga espinas suficientes
para convencer al mundo
de que puede defenderse sola.

Una vez me dijiste
que las rosas te recuerdan a ti.

Lo entiendo.

Rojo intenso:
porque amas con fuerza,
porque cuando entregas algo
no sabes hacerlo a medias.

Espinas abajo:
porque el amor no te volvió ingenua,
porque aprendiste a protegerte,
porque abrir el corazón
no significa dejar la puerta sin cuidado.

No eres menos tierna por defenderte.

Eres una rosa que descubrió
que la belleza también necesita límites.

Cuando hablas de viajar,
de tener tus propias cosas,
de construir una clínica,
tu rostro cambia.

Se enciende.

Como si por un momento
ya pudieras verte allí:
caminando por un espacio que lleva tu nombre,
decidiendo cada detalle,
mirando todo lo que levantaste
y reconociendo que el cansancio tuvo un destino.

En mi imaginación,
tu clínica no sería completamente rosa ni morada.

Tendría pequeños rastros de ambos colores:
una línea discreta en la recepción,
una flor sobre un escritorio,
un detalle que nadie entendería del todo,
pero que diría, sin explicarlo:
“Carmen estuvo aquí;
esto también nació de sus gustos,
de su esfuerzo
y de aquello que alguna vez imaginó.”

Te imagino viajando,
mirando México con esa expresión
de quien por fin entra
en un lugar que visitó muchas veces con la mente.

Te imagino comprando tus cosas,
construyendo independencia,
aprendiendo que cumplir un sueño
no siempre se siente como una celebración:
a veces se siente como llegar cansada
y aun así sonreír porque llegaste.

Yo deseo para ti
todo lo que pueda hacerte bien,
incluso aquello en lo que yo no aparezca.

Deseo que te amen sin disminuirte,
que te cuiden sin encerrarte,
que respeten tus planes,
que celebren tu inteligencia,
tu compasión,
tu capacidad de comprender
lo que otros no saben explicar.

Deseo que, si alguna vez eliges formar una familia,
encuentres un hogar donde no tengas que hacerlo todo sola.

Deseo que la Carmen del futuro
no mire con desprecio a la Carmen del pasado.

Porque también ella te trajo hasta aquí.

La que se equivocó,
la que confió,
la que se protegió,
la que tuvo miedo,
la que siguió amando aun después de aprender
que amar también puede doler.

Yo podría hablar durante horas
de tus virtudes:
de tu corazón,
de tu bondad,
de esa sabiduría que no vino de los libros,
sino de haber vivido,
caído,
comprendido
y vuelto a levantarte con otra mirada.

No sé qué parte de ti
todavía no valoras lo suficiente.

Pero sé esto:

si existe,
yo la miraría con atención
hasta encontrar la belleza que tú no ves.

No para convencerte con palabras vacías,
sino para recordarte
que incluso lo que llamas defecto
puede ser una parte de la historia
que te hizo más humana.

Dentro de diez años,
cuando quizá hayas cruzado países,
abierto puertas,
cerrado heridas
y cumplido sueños que hoy parecen lejanos,
quisiera que este poema te encuentre
sin pedirte que recuerdes mi nombre.

Quisiera que te recuerde el tuyo.

Que te mire desde el pasado
y te diga:

mira tus manos.

Han sostenido a otros,
han trabajado cansadas,
han aprendido a cuidar,
han construido incluso cuando temblaban.

Esas mismas manos
sabrán levantar tu propia vida.

Y cuando dudes,
no necesitarás escuchar
“yo creo en ti”.

Bastará con mirar la rosa
que creció alrededor de sus espinas
sin dejar que las espinas
decidieran hasta dónde podía llegar.
      `,
      why: "Nació de admirar su vocación, su compasión y la forma en que se ilumina al hablar de independizarse, viajar, conocer México y tener su propia clínica.",
      bridge: "La rosa representa su intensidad y también sus defensas: no como contradicciones, sino como partes de una misma mujer que ama y se protege."
    },

    {
      author: "Darwin Torres",
      title: "Cinco minutos, cinco horas",
      category: "complicidad",
      theme: "Las llamadas que hicieron relativo el tiempo",
      text: `
No recuerdo la fecha.

Soy malo guardando calendarios,
pero hay momentos que no necesitan un número
para quedarse exactamente donde ocurrieron.

Recuerdo una de las primeras llamadas.

No sé si fui yo quien dijo primero “te quiero”,
no sé qué frase abrió la puerta,
pero sí recuerdo el final:

me dijiste que te gustaba mucho.

Y el mundo,
ese mundo que suelo analizar
como si todo pudiera medirse,
se movió sin pedirme permiso.

Desde entonces empecé a demostrar,
poco a poco,
como quien prueba la profundidad del agua
antes de admitir que ya está nadando.

Creo que supe que no eras una conversación cualquiera
desde el instante en que el cariño
dejó de parecer una palabra peligrosa
y empezó a sonar natural en tu voz.

También estaban nuestras bromas.

Los seis años de diferencia
convertidos en argumento,
provocación,
reclamo juguetón.

Tú, recordándome la distancia entre edades
como si fuera un abismo;
yo, intentando convencer al tiempo
de que seis años podían caber
en la risa de una sola llamada.

Nuestros silencios tampoco eran iguales.

Algunos llegaban incómodos,
cargados de asuntos que dolían
y de cosas externas que ninguno podía resolver.

Otros eran tranquilos,
como dos personas compartiendo una habitación
sin la obligación de entretenerse.

Otros se volvían íntimos.

Y algunos eran tan absurdamente cómodos
que terminábamos durmiendo,
cada uno en su lugar,
pero con la sensación extraña
de haber compartido la misma noche.

Yo podría decir que al dormirme no sentía nada.

Sería mentira.

Mi parte consciente se apagaba,
pero algo dentro de mí
seguía pendiente de tu respiración,
de un movimiento,
de si despertabas,
de si todavía estabas allí.

Soy una persona fría,
o al menos eso me gusta creer.

Contigo esa teoría pierde rigor científico.

Tú pedías besitos
y yo sonreía antes de dártelos.

Yo los pedía
y tú, con una injusticia digna de estudio,
a veces no me los dabas.

Así funcionaba nuestra diplomacia:
tú administrabas el cariño
como si tuvieras aduana propia,
y yo seguía solicitando permiso
para cruzar la frontera.

No recuerdo quién volvió menos inocentes
algunas conversaciones.

Tal vez ambos.

Tal vez ninguno quiso ser el primero
y por eso terminamos siéndolo al mismo tiempo:
una frase tuya,
una respuesta mía,
otra palabra que parecía broma
hasta que dejaba de parecerlo.

Había cosas que me desarmaban:

que dijeras que te gusto,
que te encanto,
que pronunciaras “cariño”
con esa voz capaz de pasar
de firme a dulce
en cuestión de segundos.

Si las horas de nuestras llamadas fueran personas,
seguramente serían cómplices.

Habrían escondido el reloj,
silenciado las alarmas
y cambiado de lugar la madrugada
para que ninguno notara cuánto tiempo había pasado.

Decíamos que serían cinco minutos.

Pero alguien dijo alguna vez
que el tiempo es relativo,
y nosotros,
sin entender completamente la física,
lo demostramos:

cinco minutos se convertían en cinco horas,
cinco horas parecían un instante,
y un instante bastaba
para quedarse conmigo el resto del día.

No todo era poético.

Había sueño,
batería baja,
señal inestable,
preguntas repetidas,
uno de los dos diciendo “¿sigues ahí?”
cuando el otro llevaba rato en silencio.

Había momentos en que ya no sabíamos
si seguíamos conversando
o simplemente acompañándonos.

Quizá esa era la respuesta.

No necesitábamos llenar cada espacio.

A veces bastaba con permanecer.

Por eso este poema no termina
con una despedida
ni con uno de los dos negándose a colgar.

Termina como terminaban nuestras mejores llamadas:

con una risa que se vuelve bostezo,
con una palabra incompleta,
con el teléfono todavía encendido
y con la madrugada,
agotada de esperarnos,
apagando lentamente la conversación
porque ninguno de los dos
quiso hacerlo primero.
      `,
      why: "Nació de una de las primeras llamadas, del momento en que Carmen me dijo que le gustaba mucho, de las bromas sobre la diferencia de edad, los silencios compartidos y los besitos pedidos de manera desigual.",
      bridge: "Aquí la complicidad no depende solamente de hablar: también vive en los silencios, el sueño, las bromas y la forma en que cinco minutos podían convertirse en cinco horas."
    },

    {
      author: "Darwin Torres",
      title: "Liturgia de la distancia",
      category: "deseo",
      theme: "Atracción, consentimiento y fuego",
      text: `
Cuando te vea sin una pantalla,
mis ojos cometerán dos sinceridades.

La primera:
buscarán los tuyos,
porque allí imagino el lugar
donde tu alma deja pistas.

La segunda:
descenderán hasta tus caderas,
porque hay bellezas que no sé explicar
sin admitir que el cuerpo también piensa.

No voy a fingir inocencia.

Me atrae tu forma,
tu sonrisa cuando se vuelve pícara,
la manera en que tu voz,
convertida por fin en presencia,
podría hacerme olvidar
todas las respuestas que preparé antes de verte.

Lo que más nervios me provoca
no es tocarte.

Es escucharte decir mi nombre
estando frente a mí.

Que la voz que conocí atravesando kilómetros
nazca de un cuerpo real,
que el sonido llegue sin teléfono,
sin demora,
sin la protección de una pantalla.

Entonces sabría que la distancia
no era el único lugar donde existíamos.

Imagino el primer abrazo.

Mis manos llegarían a tu cintura,
firmes,
pero cuidadosas,
como quien sostiene algo deseado
sin confundir deseo con derecho.

Te acercaría a mí
lo suficiente para comprobar
que también tienes temperatura,
que tu respiración no era un sonido lejano,
que el espacio entre los dos
por fin puede cerrarse.

Desearte no es solamente querer tu cuerpo.

Pero sería mentira decir
que tu cuerpo no forma parte del deseo.

Deseo tus ojos y tus caderas,
tu sonrisa y tus contradicciones,
tu carácter firme,
tu voz dulce cuando pide cariño,
la mujer que cuida
y la mujer que también quiere ser cuidada.

Deseo lo visible
y todo lo que todavía no conozco.

Pecado,
porque hay circunstancias
que vuelven prohibido incluso aquello
que nace sincero.

Fe,
porque una parte de mí todavía cree
que algunas distancias no fueron hechas
para durar para siempre.

Condena,
porque acercarme a este fuego
podría dejarme ardiendo
aunque la historia no termine
como mi deseo imagina.

Y aun así,
no quiero hablarte desde la cobardía.

Tú despiertas una parte de mí
que normalmente mantengo bajo análisis:
esa parte carnal,
impulsiva,
capaz de olvidar por un momento
la estrategia, la prudencia y el cálculo.

Hay una forma del deseo
que no necesita pronunciarse vulgarmente.

Se reconoce en la sangre que acelera,
en la respiración que cambia,
en la mirada que tarda demasiado
en abandonar un lugar de tu cuerpo.

Quisiera que te sintieras deseada,
admirada,
provocada,
pero también segura.

Porque el fuego sin cuidado
solo sabe destruir.

El mío tendría que aprender tu ritmo.

Antes de cruzar cualquier frontera,
me detendría.

No para apagar lo que siento,
sino para mirarte.

Para preguntarte sin imponer,
para escuchar incluso aquello
que dijeras sin palabras.

Si tu mirada dijera sí,
el mundo podría acercarse.

Si dijera todavía no,
mis manos sabrían quedarse quietas
y el incendio se volvería una vela:
presente,
encendida,
pero respetando la distancia que eligieras.

No deseo poseerte
como se posee un objeto.

Deseo ser parte de ti
tanto como tú decidas ser parte de mí.

Y sí:
existe una zona menos correcta de mi deseo,
una que imagina tu cuerpo contra el mío,
que quiere perderse en tu cintura,
conocer la geografía que la pantalla
solo pudo insinuar.

No voy a negarla.

Solo quiero que incluso esa parte
sepa pronunciar tu libertad.

Imagino una habitación
donde la tarde se vuelve noche
sin que ninguno mire la hora.

Tu nombre en mi boca,
mi respiración cerca de la tuya,
el silencio haciendo más ruido
que cualquier palabra.

No diré “beso”.

Diré:
dos respiraciones abandonan la distancia,
una boca encuentra la respuesta
que la otra todavía no había formulado,
y por un instante
nadie recuerda qué parte del aire
pertenecía a quién.

Entonces el pecado ya no sería culpa,
sino metáfora.

La fe no sería promesa,
sino presencia.

La condena no sería castigo,
sino aceptar que después de conocerte así
ninguna indiferencia podría salvarme.

Quiero que este poema termine en fuego.

No en un fuego que te consuma
ni que me vuelva dueño de nada.

En uno que ambos reconozcamos,
que avance solo cuando los dos lo alimentemos,
que ilumine el cuerpo,
la confianza,
la parte prohibida
y la parte tierna del deseo.

Y cuando todo alrededor parezca arder,
quiero mirarte una vez más,
esperar tu respuesta
y comprender que no estoy cayendo solo:

somos dos personas
entrando voluntariamente en la llama,
sin salvadores,
sin víctimas,
sin pertenencias,

solo tú,
yo,
y el fuego aprendiendo nuestros nombres.
      `,
      why: "Nació de la atracción física y emocional que siento por Carmen: sus ojos, sus caderas, su sonrisa, su voz y la imaginación de verla por primera vez sin una pantalla.",
      bridge: "El deseo aparece con intensidad máxima, pero no como posesión: el centro del poema es que el fuego solo avanza cuando ambos lo eligen."
    },

    {
      author: "Darwin Torres",
      title: "Cuando el silencio aprende tu nombre",
      category: "ausencia",
      theme: "Extrañar sin convertir el amor en presión",
      text: `
Cuando termina una llamada contigo
la habitación no cambia de forma.

La cama sigue en su lugar,
la luz continúa encendida,
el teléfono pesa exactamente lo mismo.

Lo que cambia ocurre adentro.

Mi mente,
tan acostumbrada a explicarlo todo,
dice que estás ocupada,
que tienes responsabilidades,
que el silencio no siempre significa distancia,
que una persona puede tardar
sin estar alejándose.

Mi alma escucha la explicación
y aun así te busca.

Esa es la batalla:

la razón sabe esperar;

el deseo pronuncia tu nombre
cada vez que la pantalla permanece quieta.

Tu ausencia no vive en un solo lugar.

Está en la cama que alguna vez compartimos
sin estar realmente juntos,
cada uno desde su distancia,
pero acompañados por la misma noche.

Está en el mensaje que no llega,
en el silencio que puede significar tantas cosas,
en mis pensamientos haciendo espacio
para imaginar cómo estás,
qué hiciste,
si comiste,
si descansaste,
si algo te hizo reír.

Y está también en mi pecho,
en ese deseo sencillo e imposible
de sentirte físicamente cerca
cuando la mente ya no se conforma
con recordarte.

No extraño únicamente la atención que me dabas.

Te extraño a ti.

Quiero saber de ti
incluso cuando lo que tengas que contar
no me incluya.

Quiero conocer el detalle trivial,
la molestia pequeña,
la meta enorme,
la tontería que viste,
el cansancio que no dijiste.

No porque cada cosa tenga que hacerme sentir especial,
sino porque proviene de ti.

Basta que seas tú
para que algo dentro de mí responda.

Me asusta que el tiempo
pueda volver insignificante
lo que para mí tuvo peso.

Me asusta convertirme
en una conversación antigua,
en un nombre que aparece
y ya no mueve nada.

No porque quiera obligarte a recordarme,
sino porque sé cuánto espacio ocupaste
sin darte cuenta.

También entiendo la distancia.

Entiendo que existen circunstancias,
decisiones,
historias anteriores,
lealtades y límites
que no desaparecen solo porque dos personas
se quieran cerca.

Comprenderlo no elimina lo que siento.

Solo evita que lo convierta en una exigencia.

No quiero que este poema te produzca culpa.

No quiero que regreses por lástima,
por miedo,
por obligación
ni porque mis palabras pesen sobre ti.

Quiero que, si alguna vez me extrañas,
entres aquí como quien entra
en una habitación conocida.

Que encuentres una silla,
una luz tenue,
una canción que todavía recuerda,
y no una puerta cerrándose detrás de ti.

No quiero pedirte que regreses.

Quiero que sepas
que mi recuerdo no va a perseguirte.

Va a quedarse quieto,
como una lámpara encendida
para cuando tú decidas mirar hacia este lado.

Te agradezco todo.

Lo insignificante y lo enorme,
lo trivial y lo complejo,
las palabras cuidadas
y las que salieron sin pensar,
la ternura,
las contradicciones,
las rosas,
el detalle grabado en un video,
las canciones que ahora pronuncian tu nombre
aunque nunca lo hayan conocido.

Te agradezco por ser tú,
no solamente por lo que me diste.

Soltar a alguien
no es necesariamente dejar de quererlo.

A veces es retirar las manos
sin arrancar la raíz.

A veces es respetar el espacio
y descubrir que el cariño
puede permanecer sin convertirse en cadena.

Pero este no es un poema de despedida.

No estoy escribiendo un final.

Estoy escribiendo para esa noche
en la que tú también notes mi ausencia
y quieras sentir que sigo cerca
sin que eso te pida tomar ninguna decisión.

Cuando me extrañes,
vuelve a estas líneas.

Yo estaré en la pausa entre dos versos,
en la canción que relacionamos,
en la memoria de una rosa,
en el momento exacto
en que una llamada debía terminar
y ninguno quiso colgar.

No sé qué forma tendrá el futuro.

No voy a prometer
que nada cambiará.

Solo sé que lo vivido
no se vuelve falso
porque el tiempo avance.

Y si alguna vez el silencio
aprende demasiado bien tu nombre,
recuerda esto:

en algún lugar de mi memoria
sigues siendo una presencia completa,
no una ausencia.

No hay una despedida al final de este poema.

Hay una puerta entreabierta,
una habitación tranquila
y una luz que no exige que vuelvas,

pero que tampoco se apaga
solo porque hoy estés lejos.
      `,
      why: "Nació de la diferencia entre comprender racionalmente que Carmen tiene su vida y, aun así, sentir su ausencia en la rutina, el silencio, la cama compartida a distancia y el deseo de saber de ella.",
      bridge: "No es una despedida ni una petición para que regrese. Es un lugar al que puede volver cuando me extrañe, sin culpa, presión ni obligación."
    }
  ];

  const gardenStorageKey = "carmen_emotion_garden_v1";

  function shuffle(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  }

  function safeReadJson(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch (error) {
      console.warn(`No se pudo leer ${key} de localStorage.`, error);
      return fallback;
    }
  }

  function safeWriteJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`No se pudo guardar ${key} en localStorage.`, error);
    }
  }

  function nextPhrase(emotionKey) {
    const content = emotionalContent[emotionKey];
    const storageKey = `carmen_phrase_queue_${emotionKey}`;
    let queue = safeReadJson(storageKey, []);

    if (!Array.isArray(queue) || queue.length === 0) {
      queue = shuffle(content.phrases.map((_, index) => index));
    }

    const phraseIndex = queue.shift();
    safeWriteJson(storageKey, queue);

    return content.phrases[phraseIndex];
  }

  function addEmotionToGarden(emotionKey) {
    const today = new Date().toISOString().slice(0, 10);
    const entries = safeReadJson(gardenStorageKey, []);
    const alreadySaved = entries.some(
      (entry) => entry.emotion === emotionKey && entry.day === today
    );

    if (!alreadySaved) {
      entries.push({
        emotion: emotionKey,
        day: today,
        createdAt: Date.now()
      });

      safeWriteJson(gardenStorageKey, entries.slice(-56));
    }

    renderGarden();
  }

  function renderGarden() {
    const entries = safeReadJson(gardenStorageKey, []);

    if (!Array.isArray(entries) || entries.length === 0) {
      emotionGarden.innerHTML = `
        <p class="garden-empty">
          El jardín todavía está esperando su primera emoción.
        </p>
      `;
      return;
    }

    emotionGarden.innerHTML = entries
      .map((entry, index) => {
        const data = emotionalContent[entry.emotion];
        const readableDate = new Date(`${entry.day}T12:00:00`).toLocaleDateString("es-PE", {
          day: "2-digit",
          month: "short"
        });

        return `
          <button
            class="garden-flower"
            type="button"
            title="${data.label} · ${readableDate}"
            style="animation-delay:${Math.min(index * 25, 450)}ms"
          >
            ${data.flower}
          </button>
        `;
      })
      .join("");
  }

  function supportMarkup(data, supportType) {
    const support = data.support[supportType];

    if (supportType === "calm") {
      return `
        <div class="breathing-guide">
          <div class="breathing-orb" aria-hidden="true"></div>
          <div>
            <h4>${support.title}</h4>
            <p>${support.text}</p>
            <small>Inhala 4 segundos · mantén 2 · exhala 6</small>
          </div>
        </div>
      `;
    }

    return `
      <h4>${support.title}</h4>
      <p>${support.text}</p>
    `;
  }

  function renderSupport() {
    if (!currentEmotion) {
      return;
    }

    const data = emotionalContent[currentEmotion];
    supportContent.innerHTML = supportMarkup(data, currentSupport);
  }

  function selectEmotion(emotionKey, shouldScroll = false) {
    const data = emotionalContent[emotionKey];

    if (!data) {
      return;
    }

    currentEmotion = emotionKey;
    currentLetterKey = data.letterKey;
    currentSupport = "words";

    sanctuary.dataset.mood = emotionKey;

    emotionButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.emotion === emotionKey);
    });

    companionButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.support === "words");
    });

    moodIcon.textContent = data.icon;
    moodTitle.textContent = `Hoy te sientes ${data.label.toLowerCase()}`;
    phraseBox.textContent = nextPhrase(emotionKey);
    letterName.textContent = letters[currentLetterKey].title;

    experience.classList.remove("hidden");
    experience.style.animation = "none";
    void experience.offsetHeight;
    experience.style.animation = "sanctuaryReveal .45s ease";

    renderSupport();
    addEmotionToGarden(emotionKey);

    if (shouldScroll) {
      experience.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function renderLetterMedia(letter) {
    const pieces = [];

    if (letter.audio?.enabled) {
      pieces.push(`
        <div class="letter-media-card">
          <h4>🎧 ${letter.audio.title}</h4>
          <audio controls preload="metadata" src="${letter.audio.src}">
            Tu navegador no puede reproducir este audio.
          </audio>
        </div>
      `);
    }

    if (letter.video?.enabled) {
      pieces.push(`
        <div class="letter-media-card">
          <h4>🎥 ${letter.video.title}</h4>
          <video controls preload="metadata" poster="${letter.video.poster || ""}" src="${letter.video.src}">
            Tu navegador no puede reproducir este video.
          </video>
        </div>
      `);
    }

    letterModalMedia.innerHTML = pieces.join("");
  }

  function openLetter(letterKey) {
    const letter = letters[letterKey];

    if (!letter) {
      return;
    }

    const now = new Date();

    letterModalDate.textContent = now.toLocaleDateString("es-PE", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    letterModalTitle.textContent = letter.title;
    letterModalSubtitle.textContent = letter.subtitle;
    letterModalBody.innerHTML = letter.paragraphs
      .map((paragraph) => `<p>${paragraph}</p>`)
      .join("");

    renderLetterMedia(letter);

    letterModal.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeLetter() {
    letterModal.classList.add("hidden");
    document.body.classList.remove("modal-open");

    letterModalMedia.querySelectorAll("audio, video").forEach((media) => {
      media.pause();
    });
  }

  function renderPoetry(filter = "todos") {
    const filtered = poetryData.filter(
      (poem) => filter === "todos" || poem.category === filter
    );

    poetryShelf.innerHTML = filtered
      .map((poem) => {
        const originalIndex = poetryData.indexOf(poem);

        return `
          <button
            class="poetry-card ${poem.placeholder ? "placeholder" : ""}"
            data-poetry-index="${originalIndex}"
            data-category="${poem.category}"
            type="button"
          >
            <span class="poetry-card-author">${poem.author}</span>
            <h4>${poem.title}</h4>
            <span class="poetry-card-theme">${poem.theme}</span>
          </button>
        `;
      })
      .join("");
  }

  function openPoetry(index) {
    const poem = poetryData[index];

    if (!poem) {
      return;
    }

    poetryModalTheme.textContent = poem.theme;
    poetryModalTitle.textContent = poem.title;
    poetryModalAuthor.textContent = poem.author;
    poetryModalText.textContent =
      poem.text ||
      "Este poema se conserva aquí mediante una interpretación personal.";
    poetryModalWhy.textContent = poem.why;
    poetryModalBridge.textContent = poem.bridge;
    poetryModal.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closePoetry() {
    poetryModal.classList.add("hidden");
    document.body.classList.remove("modal-open");
  }

  emotionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectEmotion(button.dataset.emotion, true);
    });
  });

  anotherPhraseBtn.addEventListener("click", () => {
    if (!currentEmotion) {
      return;
    }

    phraseBox.textContent = nextPhrase(currentEmotion);
    phraseBox.style.animation = "none";
    void phraseBox.offsetHeight;
    phraseBox.style.animation = "sanctuaryReveal .35s ease";
  });

  companionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentSupport = button.dataset.support;

      companionButtons.forEach((candidate) => {
        candidate.classList.toggle("active", candidate === button);
      });

      renderSupport();
    });
  });

  openRelatedLetterBtn.addEventListener("click", () => {
    if (currentLetterKey) {
      openLetter(currentLetterKey);
    }
  });

  envelopeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.letter;
      button.classList.add("is-opening");

      window.setTimeout(() => {
        openLetter(key);
        button.classList.remove("is-opening");
      }, 520);
    });
  });

  document.querySelectorAll("[data-close-letter]").forEach((button) => {
    button.addEventListener("click", closeLetter);
  });

  poetryFilters.forEach((button) => {
    button.addEventListener("click", () => {
      poetryFilters.forEach((candidate) => {
        candidate.classList.toggle("active", candidate === button);
      });

      renderPoetry(button.dataset.poetryFilter);
    });
  });

  poetryShelf.addEventListener("click", (event) => {
    const card = event.target.closest(".poetry-card");

    if (!card) {
      return;
    }

    openPoetry(Number(card.dataset.poetryIndex));
  });

  document.querySelectorAll("[data-close-poetry]").forEach((button) => {
    button.addEventListener("click", closePoetry);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    if (!letterModal.classList.contains("hidden")) {
      closeLetter();
    }

    if (!poetryModal.classList.contains("hidden")) {
      closePoetry();
    }
  });

  renderGarden();
  renderPoetry();
});