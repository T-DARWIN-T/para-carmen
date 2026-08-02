/* =========================================================
   EL DADO DE LAS SORPRESAS — CARMEN
   Sin librerías externas. Funciona en GitHub Pages.

   PERSONALIZACIÓN OBLIGATORIA:
   Cambia CONFIG.startDate por la fecha exacta en que
   Darwin y Carmen comenzaron a hablar.
========================================================= */

const CONFIG = {
  startDate: "12/05/2026",
  unlockedStorageKey: "carmen_fecha_secreta_desbloqueada_v1",
  roseImage:
    "https://images.unsplash.com/photo-1502808684125-329759129e35?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000"
};

const REASONS = [
  {
    "category": "Esencia",
    "text": "Porque tu corazón conserva bondad incluso después de haber aprendido que el mundo no siempre responde con la misma delicadeza."
  },
  {
    "category": "Esencia",
    "text": "Porque no eres una sola versión: puedes ser firme, dulce, juguetona, cansada, intensa y ser tú en todas ellas."
  },
  {
    "category": "Esencia",
    "text": "Porque tu compasión no parece una pose; nace de una forma real de mirar lo que otros sienten."
  },
  {
    "category": "Esencia",
    "text": "Porque tienes carácter sin perder por completo la ternura."
  },
  {
    "category": "Esencia",
    "text": "Porque sabes protegerte y aun así no renuncias del todo a sentir."
  },
  {
    "category": "Esencia",
    "text": "Porque tu intensidad no necesita disculparse por existir."
  },
  {
    "category": "Esencia",
    "text": "Porque posees una sabiduría construida con experiencia, no solamente con palabras bonitas."
  },
  {
    "category": "Esencia",
    "text": "Porque puedes comprender dolores que otras personas ni siquiera saben explicar."
  },
  {
    "category": "Esencia",
    "text": "Porque tu manera de cuidar dice mucho de quién eres cuando nadie te está mirando."
  },
  {
    "category": "Esencia",
    "text": "Porque incluso tus contradicciones te hacen humana y no menos valiosa."
  },
  {
    "category": "Voz",
    "text": "Porque tu voz puede cambiar como una estación: firme en un momento y suave al siguiente."
  },
  {
    "category": "Voz",
    "text": "Porque cuando dices «cariño» una palabra cotidiana parece tener otra temperatura."
  },
  {
    "category": "Voz",
    "text": "Porque tu tono dulce consigue desarmar una parte de mí que casi siempre se mantiene seria."
  },
  {
    "category": "Voz",
    "text": "Porque hasta tus reclamos pueden guardar preocupación detrás de la firmeza."
  },
  {
    "category": "Voz",
    "text": "Porque una frase tuya puede quedarse en mi cabeza mucho después de terminar la conversación."
  },
  {
    "category": "Voz",
    "text": "Porque sabes decir cosas juguetonas con una inocencia que a veces no engaña a nadie."
  },
  {
    "category": "Voz",
    "text": "Porque tu risa altera el ambiente sin pedir permiso."
  },
  {
    "category": "Voz",
    "text": "Porque tus silencios también hablan: unos piden espacio y otros simplemente acompañan."
  },
  {
    "category": "Voz",
    "text": "Porque escuchar que estás bien puede cambiar el peso de mi día."
  },
  {
    "category": "Voz",
    "text": "Porque oírte pronunciar mi nombre frente a mí sería una de esas realidades que todavía parecen imaginación."
  },
  {
    "category": "Fortaleza",
    "text": "Porque atraviesas jornadas largas incluso cuando el cuerpo ya te pide detenerte."
  },
  {
    "category": "Fortaleza",
    "text": "Porque has sostenido responsabilidades que pocas personas alcanzan a ver completas."
  },
  {
    "category": "Fortaleza",
    "text": "Porque sigues construyendo planes aun sabiendo que cada sueño exige sacrificios."
  },
  {
    "category": "Fortaleza",
    "text": "Porque no confundiste sensibilidad con debilidad."
  },
  {
    "category": "Fortaleza",
    "text": "Porque tus espinas no borran la rosa: cuentan lo que tuviste que aprender para protegerla."
  },
  {
    "category": "Fortaleza",
    "text": "Porque puedes estar cansada y aun así conservar una parte que piensa en los demás."
  },
  {
    "category": "Fortaleza",
    "text": "Porque has seguido avanzando incluso cuando cerrar ciertos ciclos no era sencillo."
  },
  {
    "category": "Fortaleza",
    "text": "Porque no eres solamente lo que soportaste, sino todo lo que decidiste hacer después."
  },
  {
    "category": "Fortaleza",
    "text": "Porque tus metas tienen el peso de alguien que quiere cambiar realmente su vida."
  },
  {
    "category": "Fortaleza",
    "text": "Porque incluso cuando dudas, ya has demostrado muchas veces que eres capaz de continuar."
  },
  {
    "category": "Sueños",
    "text": "Porque tu rostro se ilumina cuando hablas de viajar."
  },
  {
    "category": "Sueños",
    "text": "Porque imaginas México como algo más que un destino: como una promesa personal pendiente."
  },
  {
    "category": "Sueños",
    "text": "Porque querer tu propia clínica demuestra que no deseas solamente trabajar, sino construir algo tuyo."
  },
  {
    "category": "Sueños",
    "text": "Porque deseas independencia y no solamente comodidad."
  },
  {
    "category": "Sueños",
    "text": "Porque tus planes me permiten imaginar una versión futura de ti orgullosa de lo que levantó."
  },
  {
    "category": "Sueños",
    "text": "Porque no quieres quedarte mirando el mundo desde lejos; quieres conocerlo."
  },
  {
    "category": "Sueños",
    "text": "Porque cada país que sueñas visitar parece una nueva versión de ti esperando ser descubierta."
  },
  {
    "category": "Sueños",
    "text": "Porque puedes convertir el cansancio de hoy en los cimientos de lo que deseas mañana."
  },
  {
    "category": "Sueños",
    "text": "Porque la idea de verte cumplir tus metas me alegra incluso cuando yo no sea el centro de ellas."
  },
  {
    "category": "Sueños",
    "text": "Porque tus ambiciones no te quitan humanidad; le dan dirección a tu esfuerzo."
  },
  {
    "category": "Detalles",
    "text": "Porque te gustan las rosas y entiendo por qué: intensas, hermosas y capaces de defenderse."
  },
  {
    "category": "Detalles",
    "text": "Porque el rosa y el morado terminaron teniendo para mí una asociación inevitable contigo."
  },
  {
    "category": "Detalles",
    "text": "Porque un día nublado puede parecer más bonito al recordar que a ti te gustan."
  },
  {
    "category": "Detalles",
    "text": "Porque el otoño y el invierno combinan con esa mezcla tuya de calma, misterio y abrigo."
  },
  {
    "category": "Detalles",
    "text": "Porque disfrutas la naturaleza como quien necesita respirar lejos del ruido."
  },
  {
    "category": "Detalles",
    "text": "Porque una comida con pasta puede convertirse en una pequeña celebración si sé que te gusta."
  },
  {
    "category": "Detalles",
    "text": "Porque recuerdas que el chocolate sabe mejor mientras más cacao tiene."
  },
  {
    "category": "Detalles",
    "text": "Porque hasta una Coca-Cola de vez en cuando puede convertirse en un detalle que me hace pensar en ti."
  },
  {
    "category": "Detalles",
    "text": "Porque tus gustos cotidianos me enseñaron que prestar atención también es una forma de cariño."
  },
  {
    "category": "Detalles",
    "text": "Porque no necesito que todo sobre ti sea extraordinario; también me importan tus pequeñas preferencias."
  },
  {
    "category": "Complicidad",
    "text": "Porque cinco minutos contigo han sabido transformarse en horas sin pedir autorización al reloj."
  },
  {
    "category": "Complicidad",
    "text": "Porque nuestros silencios podían ser incómodos, tranquilos, íntimos o simplemente acompañados."
  },
  {
    "category": "Complicidad",
    "text": "Porque nuestras bromas sobre la diferencia de edad adquirieron un idioma propio."
  },
  {
    "category": "Complicidad",
    "text": "Porque tú pedías besitos con más facilidad de la que luego los concedías."
  },
  {
    "category": "Complicidad",
    "text": "Porque contigo mi teoría de ser una persona fría pierde bastante rigor."
  },
  {
    "category": "Complicidad",
    "text": "Porque algunas conversaciones empezaron inocentes y ninguno recuerda exactamente quién cambió la dirección."
  },
  {
    "category": "Complicidad",
    "text": "Porque hubo noches en las que no sabíamos si seguíamos hablando o solamente permaneciendo."
  },
  {
    "category": "Complicidad",
    "text": "Porque una batería baja o una señal inestable no borraban las ganas de continuar."
  },
  {
    "category": "Complicidad",
    "text": "Porque decir «¿sigues ahí?» podía significar mucho más que comprobar una conexión."
  },
  {
    "category": "Complicidad",
    "text": "Porque hay momentos nuestros que no necesitan una fecha exacta para mantenerse vivos."
  },
  {
    "category": "Cuidado",
    "text": "Porque me nace preguntarme si comiste, descansaste o tuviste un día demasiado pesado."
  },
  {
    "category": "Cuidado",
    "text": "Porque quisiera que no siempre tuvieras que ser la persona que sostiene a los demás."
  },
  {
    "category": "Cuidado",
    "text": "Porque me haría feliz saber que mi voz puede ayudarte a bajar la guardia y dormir."
  },
  {
    "category": "Cuidado",
    "text": "Porque no quiero salvarte; quiero acompañarte sin tratarte como alguien incapaz."
  },
  {
    "category": "Cuidado",
    "text": "Porque cuando el mundo te canse, me nace sentarme a tu lado antes que darte un discurso."
  },
  {
    "category": "Cuidado",
    "text": "Porque deseo que te cuiden sin encerrarte y te amen sin hacerte más pequeña."
  },
  {
    "category": "Cuidado",
    "text": "Porque mereces un hogar donde no tengas que resolverlo todo sola."
  },
  {
    "category": "Cuidado",
    "text": "Porque hasta tus caprichos pequeños me parecen una forma de conocerte mejor."
  },
  {
    "category": "Cuidado",
    "text": "Porque respetar tus límites también forma parte de quererte."
  },
  {
    "category": "Cuidado",
    "text": "Porque tu tranquilidad vale más que ganar una discusión."
  },
  {
    "category": "Atracción",
    "text": "Porque tus ojos me producen la curiosidad de quien quiere descubrir lo que una persona no dice."
  },
  {
    "category": "Atracción",
    "text": "Porque tu sonrisa pícara tiene la capacidad de cambiar por completo una escena."
  },
  {
    "category": "Atracción",
    "text": "Porque tus caderas forman parte de una belleza que mi lado analítico no sabe explicar."
  },
  {
    "category": "Atracción",
    "text": "Porque me atrae la mujer completa, no una colección aislada de rasgos físicos."
  },
  {
    "category": "Atracción",
    "text": "Porque puedes hacerme perder un poco la compostura sin estar físicamente cerca."
  },
  {
    "category": "Atracción",
    "text": "Porque contigo el deseo no elimina la ternura; ambos pueden existir al mismo tiempo."
  },
  {
    "category": "Atracción",
    "text": "Porque me provocas y, al mismo tiempo, me nace que te sientas segura."
  },
  {
    "category": "Atracción",
    "text": "Porque imaginar el primer abrazo convierte la distancia en algo que por fin tendría final."
  },
  {
    "category": "Atracción",
    "text": "Porque deseo acercarme sin confundir deseo con derecho."
  },
  {
    "category": "Atracción",
    "text": "Porque incluso mi parte más impulsiva tendría que aprender a pronunciar tu libertad."
  },
  {
    "category": "Presencia",
    "text": "Porque no extraño solamente la atención que me das: extraño saber de ti."
  },
  {
    "category": "Presencia",
    "text": "Porque me interesan tanto tus grandes noticias como la tontería cotidiana que viste durante el día."
  },
  {
    "category": "Presencia",
    "text": "Porque basta que algo provenga de ti para despertar mi curiosidad."
  },
  {
    "category": "Presencia",
    "text": "Porque una habitación puede seguir igual y, sin embargo, sentirse distinta después de terminar una llamada."
  },
  {
    "category": "Presencia",
    "text": "Porque tu ausencia puede convertir un silencio común en algo con forma propia."
  },
  {
    "category": "Presencia",
    "text": "Porque las canciones aprendieron a recordarme tu nombre sin haberlo escuchado."
  },
  {
    "category": "Presencia",
    "text": "Porque algunos recuerdos tuyos se sienten más como compañía que como pasado."
  },
  {
    "category": "Presencia",
    "text": "Porque lo vivido no se vuelve falso solamente porque el tiempo avance."
  },
  {
    "category": "Presencia",
    "text": "Porque haberte conocido abrió en mí ganas de escribir, programar y crear."
  },
  {
    "category": "Presencia",
    "text": "Porque esta página existe como prueba material de todo lo que tu presencia inspiró."
  },
  {
    "category": "Amor",
    "text": "Porque quiero a la Carmen actual sin necesitar despreciar a la Carmen que existió antes."
  },
  {
    "category": "Amor",
    "text": "Porque deseo que te vaya bien incluso en escenarios donde mis planes no sean los protagonistas."
  },
  {
    "category": "Amor",
    "text": "Porque no necesito llamarte perfecta para encontrar belleza en la mujer real."
  },
  {
    "category": "Amor",
    "text": "Porque puedo admirar tus virtudes sin fingir que no existen heridas o contradicciones."
  },
  {
    "category": "Amor",
    "text": "Porque quererte también significa no convertir mis sentimientos en una deuda para ti."
  },
  {
    "category": "Amor",
    "text": "Porque me importaría que recordaras tu propio valor incluso si un día no recuerdas estas palabras."
  },
  {
    "category": "Amor",
    "text": "Porque me enamora la manera en que cuidas y también la parte de ti que merece dejarse cuidar."
  },
  {
    "category": "Amor",
    "text": "Porque me fascina que un detalle minúsculo tuyo pueda sentirse como descubrir un mundo nuevo."
  },
  {
    "category": "Amor",
    "text": "Porque coincidir contigo tuvo suficiente significado como para no querer tratarlo como una anécdota cualquiera."
  },
  {
    "category": "Amor",
    "text": "Porque, entre todas las razones, la más honesta es sencilla: te quiero por ser tú, no solamente por lo que provocas en mí."
  }
];

const EXPERIENCES = [
  {
    title: "La fecha que guarda el comienzo",
    intro:
      "Existe una memoria capaz de abrir este candado. No pide una contraseña cualquiera: pide el día exacto en que una conversación empezó a convertirse en historia.",
    render: renderDateLock
  },
  {
    title: "Raspa y descubre",
    intro:
      "La superficie solo muestra brillo. Debajo hay un premio escrito para uno de esos días en que hace falta encontrar algo bonito sin buscarlo demasiado.",
    render: renderScratchCard
  },
  {
    title: "La imagen que quiere volver",
    intro:
      "Cada pieza conserva una parte del mismo paisaje. Muévelas con paciencia hasta que las rosas vuelvan a recordar su forma.",
    render: renderPuzzle
  },
  {
    title: "Cien razones, cien miradas",
    intro:
      "No son cien variaciones de «porque eres bonita». Son detalles, virtudes, contradicciones, recuerdos, sueños y maneras distintas de explicar por qué te quiero, te admiro y te adoro.",
    render: renderReasons
  },
  {
    title: "Memoria de pequeños símbolos",
    intro:
      "Rosas, nubes, chocolate, viajes y otros detalles se escondieron en parejas. Encuéntralas antes de que vuelvan a darse la vuelta.",
    render: renderMemoryGame
  },
  {
    title: "Una constelación privada",
    intro:
      "Las estrellas están dispersas. Tócalas una por una: cada punto guarda una parte del mensaje y el cielo solo lo dirá completo cuando hayas unido todas.",
    render: renderConstellation
  }
];

const DICE_FACES = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const dramaticErrors = [
  "El candado tembló, pero la memoria no coincidió. Hay fechas que no aceptan aproximaciones.",
  "La puerta se negó a abrirse. Hasta los recuerdos tienen una llave exacta.",
  "La fecha rozó el mecanismo, pero no encontró su lugar. El comienzo todavía reconoce su verdadero día.",
  "Algo brilló durante un segundo y volvió a apagarse. La memoria sabe que esa no fue la fecha.",
  "Casi parecía correcto… pero el tiempo es terco cuando se trata de señalar dónde comenzó una historia."
];

const scratchPrizes = [
  {
    icon: "🌹",
    title: "Premio: una pausa sin obligaciones",
    text:
      "Hoy tienes permiso para no resolverlo todo. Descansa, come algo que te guste y deja que el mundo espere un momento."
  },
  {
    icon: "💜",
    title: "Premio: un recordatorio",
    text:
      "No tienes que estar brillante, fuerte o productiva para seguir siendo valiosa. También mereces cariño en tus días grises."
  },
  {
    icon: "✈️",
    title: "Premio: una escena del futuro",
    text:
      "Te imagino llegando a uno de esos países que sueñas conocer, tomando una fotografía y pensando: al final sí pude."
  },
  {
    icon: "☕",
    title: "Premio: compañía tranquila",
    text:
      "No hace falta llenar cada silencio. A veces basta compartir el mismo momento y saber que alguien sigue allí."
  },
  {
    icon: "✨",
    title: "Premio: una verdad sencilla",
    text:
      "Hay algo en ti que inspira atención. No por ser perfecta, sino por la mezcla irrepetible de fuerza, ternura, carácter y sueños."
  },
  {
    icon: "🫂",
    title: "Premio: un abrazo pendiente",
    text:
      "Un abrazo firme, cuidadoso y sin preguntas inmediatas, guardado para el día en que la distancia deje de interponerse."
  }
];

const constellationLines = [
  "Te encontré en una coincidencia que parecía pequeña.",
  "Después llegaron las conversaciones que olvidaban mirar la hora.",
  "Tu voz aprendió a ocupar espacios que antes eran solamente silencio.",
  "Tus sueños me hicieron imaginar futuros que ni siquiera eran míos.",
  "Tus contradicciones no borraron tu belleza; la volvieron humana.",
  "Y así, sin planearlo, inspiraste canciones, cartas, poemas y código.",
  "La constelación completa dice esto: coincidir contigo tuvo significado para mí."
];

document.addEventListener("DOMContentLoaded", () => {
  const rollDiceBtn = document.getElementById("rollDiceBtn");
  const rollAgainBtn = document.getElementById("rollAgainBtn");
  const diceFace = document.getElementById("diceFace");
  const diceStatus = document.getElementById("diceStatus");
  const resultShell = document.getElementById("resultShell");
  const resultNumber = document.getElementById("resultNumber");
  const resultTitle = document.getElementById("resultTitle");
  const resultIntro = document.getElementById("resultIntro");
  const experienceRoot = document.getElementById("experienceRoot");
  const diceAudio = document.getElementById("diceAudio");

  let rolling = false;
  let lastResult = -1;

  createAmbientParticles();
  setupDeveloperMenu();

  function rollDice(forcedIndex = null) {
    if (rolling) {
      return;
    }

    rolling = true;
    rollDiceBtn.classList.remove("rolling");
    void rollDiceBtn.offsetWidth;
    rollDiceBtn.classList.add("rolling");

    if (diceAudio) {
      diceAudio.currentTime = 0;
      diceAudio.volume = 0.38;
      diceAudio.play().catch(() => {});
    }

    diceStatus.textContent = "El dado está decidiendo…";

    let ticks = 0;
    const ticker = window.setInterval(() => {
      diceFace.textContent = DICE_FACES[Math.floor(Math.random() * 6)];
      ticks += 1;

      if (ticks >= 11) {
        window.clearInterval(ticker);
      }
    }, 65);

    window.setTimeout(() => {
      let index =
        Number.isInteger(forcedIndex) && forcedIndex >= 0 && forcedIndex < 6
          ? forcedIndex
          : Math.floor(Math.random() * 6);

      if (forcedIndex === null && index === lastResult) {
        index = (index + 1 + Math.floor(Math.random() * 5)) % 6;
      }

      lastResult = index;
      const value = index + 1;
      diceFace.textContent = DICE_FACES[index];
      diceStatus.textContent = `Salió ${value}: ${EXPERIENCES[index].title}`;
      rollDiceBtn.classList.remove("rolling");

      showExperience(index);
      rolling = false;
    }, 920);
  }

  function showExperience(index) {
    const experience = EXPERIENCES[index];

    resultNumber.textContent = `Resultado ${index + 1} de 6`;
    resultTitle.textContent = experience.title;
    resultIntro.textContent = experience.intro;
    experienceRoot.innerHTML = "";

    resultShell.classList.remove("hidden");
    experience.render(experienceRoot);

    window.setTimeout(() => {
      resultShell.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 80);
  }

  rollDiceBtn.addEventListener("click", () => rollDice());
  rollAgainBtn.addEventListener("click", () => rollDice());

  function setupDeveloperMenu() {
    const params = new URLSearchParams(window.location.search);

    if (params.get("modo") !== "prueba") {
      return;
    }

    const menu = document.getElementById("developerMenu");
    menu.classList.remove("hidden");
    menu.innerHTML = "<strong>Modo de prueba:</strong>";

    EXPERIENCES.forEach((experience, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `${index + 1}. ${experience.title}`;
      button.addEventListener("click", () => rollDice(index));
      menu.appendChild(button);
    });
  }
});

function createAmbientParticles() {
  const container = document.getElementById("floatingParticles");
  const symbols = ["🌸", "✦", "·", "♡", "✧"];

  function spawn() {
    if (!container || document.hidden) {
      return;
    }

    const particle = document.createElement("span");
    particle.className = "floating-particle";
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
    particle.style.animationDuration = `${7 + Math.random() * 7}s`;
    particle.style.animationDelay = `${Math.random() * 1.5}s`;
    container.appendChild(particle);

    window.setTimeout(() => particle.remove(), 15000);
  }

  for (let i = 0; i < 10; i += 1) {
    window.setTimeout(spawn, i * 250);
  }

  window.setInterval(spawn, 1100);
}

function renderDateLock(root) {
  const alreadyUnlocked =
    window.localStorage.getItem(CONFIG.unlockedStorageKey) === "true";

  root.innerHTML = `
    <article class="game-card">
      <div class="lock-layout">
        <div class="lock-visual">
          <div id="lockIcon" class="lock-icon">${alreadyUnlocked ? "🔓" : "🔐"}</div>
        </div>

        <div class="lock-form">
          <h3 class="game-title">La memoria funciona como llave</h3>
          <p class="game-copy">
            Escribe la fecha exacta en la que comenzó nuestra plática.
            Puedes usar el formato DD/MM/AAAA.
          </p>

          <form id="dateLockForm">
            <div class="date-input-wrap">
              <label for="startDateInput">Fecha del comienzo</label>
              <input
                id="startDateInput"
                class="date-input"
                type="text"
                inputmode="numeric"
                autocomplete="off"
                placeholder="DD/MM/AAAA"
                maxlength="10"
                aria-describedby="lockMessage"
              />
            </div>

            <div class="game-actions">
              <button class="primary-game-button" type="submit">
                Probar la llave
              </button>
            </div>
          </form>

          <div id="lockMessage" class="lock-message" aria-live="polite">
            ${
              alreadyUnlocked
                ? "El candado recuerda que esta puerta ya fue abierta."
                : "El mecanismo está esperando una fecha."
            }
          </div>
        </div>
      </div>

      <div id="unlockedContent">
        ${alreadyUnlocked ? getUnlockedLetterMarkup() : ""}
      </div>
    </article>
  `;

  const form = root.querySelector("#dateLockForm");
  const input = root.querySelector("#startDateInput");
  const message = root.querySelector("#lockMessage");
  const lockIcon = root.querySelector("#lockIcon");
  const unlockedContent = root.querySelector("#unlockedContent");

  input.addEventListener("input", () => {
    const digits = input.value.replace(/\D/g, "").slice(0, 8);
    const parts = [];

    if (digits.length > 0) {
      parts.push(digits.slice(0, 2));
    }
    if (digits.length > 2) {
      parts.push(digits.slice(2, 4));
    }
    if (digits.length > 4) {
      parts.push(digits.slice(4, 8));
    }

    input.value = parts.join("/");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.classList.remove("error");

    if (!isDateConfigured()) {
      message.textContent =
        "Este candado todavía espera que Darwin configure la fecha exacta en sorpresas.js.";
      message.classList.add("error");
      return;
    }

    const attempt = normalizeDate(input.value);
    const answer = normalizeDate(CONFIG.startDate);

    if (attempt && attempt === answer) {
      lockIcon.textContent = "🔓";
      message.textContent =
        "La fecha coincidió. El tiempo reconoció el comienzo.";
      window.localStorage.setItem(CONFIG.unlockedStorageKey, "true");
      playHeartCelebration();

      window.setTimeout(() => {
        unlockedContent.innerHTML = getUnlockedLetterMarkup();
        unlockedContent.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 1750);
    } else {
      message.textContent =
        dramaticErrors[Math.floor(Math.random() * dramaticErrors.length)];
      message.classList.add("error");
      input.select();
    }
  });
}

function isDateConfigured() {
  return /^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}$/.test(CONFIG.startDate.trim());
}

function normalizeDate(value) {
  const parts = String(value)
    .trim()
    .replace(/-/g, "/")
    .split("/")
    .map((part) => part.trim());

  if (parts.length !== 3) {
    return "";
  }

  const [dayRaw, monthRaw, yearRaw] = parts;
  const day = Number(dayRaw);
  const month = Number(monthRaw);
  const year = Number(yearRaw);

  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year) ||
    day < 1 ||
    day > 31 ||
    month < 1 ||
    month > 12 ||
    year < 2000 ||
    year > 2100
  ) {
    return "";
  }

  return `${String(day).padStart(2, "0")}/${String(month).padStart(
    2,
    "0"
  )}/${year}`;
}

function getUnlockedLetterMarkup() {
  return `
    <article class="unlock-letter">
      <h3>Antes de esta página, existió una conversación</h3>

      <p>
        Todo esto comenzó de una manera mucho más sencilla: dos personas
        coincidiendo, diciendo algo que pudo quedarse en una charla común
        y, sin saberlo todavía, abriendo una puerta.
      </p>

      <p>
        La fecha que acabas de escribir no es importante porque un calendario
        la vuelva extraordinaria. Es importante porque desde ese día empezaron
        a existir detalles que antes no estaban: tu voz ocupando horas,
        bromas que adquirieron un significado propio, silencios capaces de
        acompañar y una curiosidad que se negó a quedarse en algo superficial.
      </p>

      <p>
        De esa primera conversación nacieron canciones, cartas, poemas,
        recuerdos y hasta este lugar. No para convertirte en una obligación,
        sino para guardar de forma visible algo que para mí tuvo significado:
        la manera en que conocerte despertó atención, ternura, deseo,
        admiración y ganas de crear.
      </p>

      <p>
        Quizá el futuro cambie muchas cosas. Aun así, ningún cambio puede
        volver falso el instante en que dos vidas comenzaron a hablarse.
        Esta carta solo quería conservar ese comienzo y decirte, sin pedirte
        nada a cambio: gracias por haber estado al otro lado de aquella
        primera conversación.
      </p>

      <p class="letter-signature">Darwin</p>
    </article>
  `;
}

function playHeartCelebration() {
  const canvas = document.getElementById("heartCanvas");
  const context = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  canvas.classList.remove("hidden");

  const centerX = width / 2;
  const centerY = height / 2 - 20;
  const scale = Math.min(width, height) * 0.026;
  const particles = [];

  for (let i = 0; i < 230; i += 1) {
    const t = (Math.PI * 2 * i) / 230;
    const x = 16 * Math.sin(t) ** 3;
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      targetX: centerX + x * scale,
      targetY: centerY - y * scale,
      size: 2 + Math.random() * 4,
      symbol: Math.random() > 0.58 ? "🌸" : "✦",
      delay: Math.random() * 450
    });
  }

  const start = performance.now();
  const duration = 2300;

  function easeOutCubic(value) {
    return 1 - (1 - value) ** 3;
  }

  function frame(now) {
    const elapsed = now - start;
    context.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      const local = Math.max(
        0,
        Math.min(1, (elapsed - particle.delay) / (duration - particle.delay))
      );
      const progress = easeOutCubic(local);
      const x = particle.x + (particle.targetX - particle.x) * progress;
      const y = particle.y + (particle.targetY - particle.y) * progress;

      context.globalAlpha =
        elapsed < duration - 300
          ? Math.min(1, local * 2)
          : Math.max(0, (duration - elapsed) / 300);

      if (particle.symbol === "✦") {
        context.fillStyle = "#ffd4ef";
        context.font = `${10 + particle.size * 2}px serif`;
        context.fillText("✦", x, y);
      } else {
        context.font = `${10 + particle.size * 2}px serif`;
        context.fillText("🌸", x, y);
      }
    });

    context.globalAlpha = 1;

    if (elapsed < duration) {
      window.requestAnimationFrame(frame);
    } else {
      context.clearRect(0, 0, width, height);
      canvas.classList.add("hidden");
    }
  }

  window.requestAnimationFrame(frame);
}

function renderScratchCard(root) {
  const prize =
    scratchPrizes[Math.floor(Math.random() * scratchPrizes.length)];

  root.innerHTML = `
    <article class="game-card">
      <h3 class="game-title">Raspa la capa brillante</h3>
      <p class="game-copy">
        Usa el mouse o el dedo. Cuando descubras suficiente superficie,
        el premio se revelará por completo.
      </p>

      <div id="scratchShell" class="scratch-shell">
        <div class="scratch-prize">
          <span>${prize.icon}</span>
          <h3>${prize.title}</h3>
          <p>${prize.text}</p>
        </div>
        <canvas id="scratchCanvas" class="scratch-canvas"></canvas>
      </div>

      <div id="scratchNote" class="celebration-note hidden">
        Lo encontraste. A veces lo bonito estaba ahí desde el principio,
        solo necesitaba que retiraras un poco de ruido.
      </div>

      <div class="game-actions">
        <button id="resetScratch" class="secondary-game-button" type="button">
          Preparar otro premio
        </button>
      </div>
    </article>
  `;

  const canvas = root.querySelector("#scratchCanvas");
  const shell = root.querySelector("#scratchShell");
  const note = root.querySelector("#scratchNote");
  const resetButton = root.querySelector("#resetScratch");
  let drawing = false;
  let revealed = false;

  function setupCanvas() {
    const rect = shell.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    const context = canvas.getContext("2d");
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gradient = context.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#b997c8");
    gradient.addColorStop(0.28, "#f3d5e7");
    gradient.addColorStop(0.55, "#9572aa");
    gradient.addColorStop(0.78, "#ecd0df");
    gradient.addColorStop(1, "#76558d");
    context.globalCompositeOperation = "source-over";
    context.fillStyle = gradient;
    context.fillRect(0, 0, rect.width, rect.height);

    for (let i = 0; i < 75; i += 1) {
      context.fillStyle = `rgba(255,255,255,${0.08 + Math.random() * 0.2})`;
      context.beginPath();
      context.arc(
        Math.random() * rect.width,
        Math.random() * rect.height,
        1 + Math.random() * 3,
        0,
        Math.PI * 2
      );
      context.fill();
    }

    context.fillStyle = "rgba(255,255,255,.92)";
    context.textAlign = "center";
    context.font = "700 25px Quicksand, sans-serif";
    context.fillText("RASPA AQUÍ", rect.width / 2, rect.height / 2 - 5);
    context.font = "500 15px Quicksand, sans-serif";
    context.fillText(
      "Debajo hay algo para ti",
      rect.width / 2,
      rect.height / 2 + 28
    );

    revealed = false;
    canvas.style.opacity = "1";
    canvas.style.pointerEvents = "auto";
    note.classList.add("hidden");
  }

  function getPointerPosition(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  function scratch(event) {
    if (!drawing || revealed) {
      return;
    }

    const context = canvas.getContext("2d");
    const point = getPointerPosition(event);

    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    context.arc(point.x, point.y, 27, 0, Math.PI * 2);
    context.fill();
  }

  function checkReveal() {
    if (revealed) {
      return;
    }

    const context = canvas.getContext("2d");
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    let sampled = 0;

    for (let i = 3; i < pixels.length; i += 4 * 18) {
      sampled += 1;
      if (pixels[i] < 40) {
        transparent += 1;
      }
    }

    if (sampled > 0 && transparent / sampled > 0.44) {
      revealed = true;
      canvas.style.opacity = "0";
      canvas.style.pointerEvents = "none";
      note.classList.remove("hidden");
      playHeartCelebration();
    }
  }

  canvas.addEventListener("pointerdown", (event) => {
    drawing = true;
    canvas.setPointerCapture(event.pointerId);
    scratch(event);
  });

  canvas.addEventListener("pointermove", scratch);

  canvas.addEventListener("pointerup", (event) => {
    drawing = false;
    canvas.releasePointerCapture(event.pointerId);
    checkReveal();
  });

  canvas.addEventListener("pointercancel", () => {
    drawing = false;
    checkReveal();
  });

  resetButton.addEventListener("click", () => renderScratchCard(root));

  window.requestAnimationFrame(setupCanvas);
}

function renderPuzzle(root) {
  root.innerHTML = `
    <article class="game-card">
      <div class="puzzle-layout">
        <div>
          <div id="puzzleBoard" class="puzzle-board" aria-label="Rompecabezas de rosas"></div>
        </div>

        <div class="puzzle-info">
          <div class="puzzle-preview" aria-label="Imagen completa de referencia"></div>
          <h3 class="game-title">Devuelve cada parte a su lugar</h3>
          <p>
            Toca una pieza que esté junto al espacio vacío. La imagen se completa
            cuando las ocho piezas recuperan su posición original.
          </p>
          <p><strong>Movimientos:</strong> <span id="puzzleMoves">0</span></p>
          <div id="puzzleComplete" class="celebration-note hidden">
            La imagen volvió. Algunas cosas no necesitan ser perfectas desde el
            principio; solo necesitan paciencia para encontrar su lugar.
          </div>
          <div class="game-actions">
            <button id="shufflePuzzle" class="secondary-game-button" type="button">
              Mezclar de nuevo
            </button>
          </div>
        </div>
      </div>
    </article>
  `;

  const board = root.querySelector("#puzzleBoard");
  const movesLabel = root.querySelector("#puzzleMoves");
  const complete = root.querySelector("#puzzleComplete");
  const shuffleButton = root.querySelector("#shufflePuzzle");

  let state = [0, 1, 2, 3, 4, 5, 6, 7, null];
  let moves = 0;

  function neighbors(emptyIndex) {
    const row = Math.floor(emptyIndex / 3);
    const col = emptyIndex % 3;
    const result = [];

    if (row > 0) result.push(emptyIndex - 3);
    if (row < 2) result.push(emptyIndex + 3);
    if (col > 0) result.push(emptyIndex - 1);
    if (col < 2) result.push(emptyIndex + 1);

    return result;
  }

  function shuffle() {
    state = [0, 1, 2, 3, 4, 5, 6, 7, null];
    let empty = 8;
    let previous = -1;

    for (let i = 0; i < 160; i += 1) {
      const options = neighbors(empty).filter((index) => index !== previous);
      const chosen = options[Math.floor(Math.random() * options.length)];
      state[empty] = state[chosen];
      state[chosen] = null;
      previous = empty;
      empty = chosen;
    }

    moves = 0;
    complete.classList.add("hidden");
    render();
  }

  function render() {
    board.innerHTML = "";

    state.forEach((tileValue, position) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "puzzle-tile";

      if (tileValue === null) {
        tile.classList.add("empty");
        tile.disabled = true;
        tile.setAttribute("aria-label", "Espacio vacío");
      } else {
        const originalRow = Math.floor(tileValue / 3);
        const originalCol = tileValue % 3;
        tile.style.backgroundPosition = `${originalCol * 50}% ${
          originalRow * 50
        }%`;
        tile.setAttribute("aria-label", `Pieza ${tileValue + 1}`);
        tile.addEventListener("click", () => move(position));
      }

      board.appendChild(tile);
    });

    movesLabel.textContent = String(moves);
  }

  function move(position) {
    const empty = state.indexOf(null);

    if (!neighbors(empty).includes(position)) {
      return;
    }

    state[empty] = state[position];
    state[position] = null;
    moves += 1;
    render();

    if (state.every((value, index) => value === (index === 8 ? null : index))) {
      complete.classList.remove("hidden");
      playHeartCelebration();
    }
  }

  shuffleButton.addEventListener("click", shuffle);
  shuffle();
}

function renderReasons(root) {
  const categories = ["Todas", ...new Set(REASONS.map((item) => item.category))];
  let currentCategory = "Todas";
  let showAll = false;
  let batch = chooseReasonBatch(REASONS, 10);

  root.innerHTML = `
    <article class="game-card">
      <div class="reasons-toolbar">
        <div>
          <h3 class="game-title">100 razones para quererte, amarte y adorarte</h3>
          <span class="reasons-count">100 razones guardadas</span>
        </div>

        <div class="game-actions">
          <button id="newReasons" class="secondary-game-button" type="button">
            Mostrar 10 distintas
          </button>
          <button id="toggleAllReasons" class="primary-game-button" type="button">
            Ver las 100
          </button>
        </div>
      </div>

      <div id="reasonFilters" class="reason-filter-row"></div>
      <div id="reasonsGrid" class="reasons-grid"></div>
    </article>
  `;

  const filters = root.querySelector("#reasonFilters");
  const grid = root.querySelector("#reasonsGrid");
  const newReasons = root.querySelector("#newReasons");
  const toggleAll = root.querySelector("#toggleAllReasons");

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `reason-filter ${
      category === currentCategory ? "active" : ""
    }`;
    button.textContent = category;
    button.addEventListener("click", () => {
      currentCategory = category;
      showAll = false;
      toggleAll.textContent = "Ver todas las de esta categoría";
      filters
        .querySelectorAll(".reason-filter")
        .forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      const filtered = getFilteredReasons();
      batch = chooseReasonBatch(filtered, Math.min(10, filtered.length));
      draw();
    });
    filters.appendChild(button);
  });

  function getFilteredReasons() {
    return currentCategory === "Todas"
      ? REASONS
      : REASONS.filter((item) => item.category === currentCategory);
  }

  function draw() {
    const source = getFilteredReasons();
    const items = showAll ? source : batch;
    grid.innerHTML = "";

    items.forEach((reason, visibleIndex) => {
      const realIndex = REASONS.indexOf(reason);
      const article = document.createElement("article");
      article.className = "reason-card";
      article.style.animationDelay = `${Math.min(visibleIndex, 20) * 25}ms`;
      article.innerHTML = `
        <span class="reason-category">${reason.category}</span>
        <small>Razón ${String(realIndex + 1).padStart(3, "0")}</small>
        <p>${reason.text}</p>
      `;
      grid.appendChild(article);
    });
  }

  newReasons.addEventListener("click", () => {
    showAll = false;
    toggleAll.textContent =
      currentCategory === "Todas"
        ? "Ver las 100"
        : "Ver todas las de esta categoría";
    const filtered = getFilteredReasons();
    batch = chooseReasonBatch(filtered, Math.min(10, filtered.length));
    draw();
  });

  toggleAll.addEventListener("click", () => {
    showAll = !showAll;
    toggleAll.textContent = showAll ? "Volver a 10" : "Ver todas";
    if (!showAll) {
      batch = chooseReasonBatch(
        getFilteredReasons(),
        Math.min(10, getFilteredReasons().length)
      );
    }
    draw();
  });

  draw();
}

function chooseReasonBatch(source, quantity) {
  const copy = [...source];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy.slice(0, quantity);
}

function renderMemoryGame(root) {
  const symbols = [
    { icon: "🌹", label: "Rosas" },
    { icon: "☁️", label: "Días nublados" },
    { icon: "🍫", label: "Chocolate" },
    { icon: "✈️", label: "Viajes" },
    { icon: "💜", label: "Morado" },
    { icon: "🩺", label: "Su clínica" }
  ];

  let cards = shuffleArray(
    symbols.flatMap((symbol, pairIndex) => [
      { ...symbol, pairIndex, id: `${pairIndex}-a` },
      { ...symbol, pairIndex, id: `${pairIndex}-b` }
    ])
  );

  let firstCard = null;
  let secondCard = null;
  let lockBoard = false;
  let moves = 0;
  let matches = 0;

  root.innerHTML = `
    <article class="game-card">
      <h3 class="game-title">Encuentra las seis parejas</h3>
      <p class="game-copy">
        Cada símbolo representa un detalle de Carmen. Voltea dos cartas;
        si coinciden, se quedarán descubiertas.
      </p>

      <div class="memory-stats">
        <span><strong>Movimientos:</strong> <span id="memoryMoves">0</span></span>
        <span><strong>Parejas:</strong> <span id="memoryMatches">0</span>/6</span>
      </div>

      <div id="memoryBoard" class="memory-board"></div>

      <div id="memoryComplete" class="celebration-note hidden">
        Encontraste todas las parejas. La memoria también es una forma de
        cariño cuando se usa para guardar lo que hace única a una persona.
      </div>

      <div class="game-actions">
        <button id="resetMemory" class="secondary-game-button" type="button">
          Mezclar otra vez
        </button>
      </div>
    </article>
  `;

  const board = root.querySelector("#memoryBoard");
  const movesLabel = root.querySelector("#memoryMoves");
  const matchesLabel = root.querySelector("#memoryMatches");
  const complete = root.querySelector("#memoryComplete");
  const reset = root.querySelector("#resetMemory");

  function buildBoard() {
    board.innerHTML = "";

    cards.forEach((cardData) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "memory-card";
      card.dataset.pair = String(cardData.pairIndex);
      card.dataset.id = cardData.id;
      card.setAttribute("aria-label", "Carta oculta");
      card.innerHTML = `
        <span class="memory-card-face memory-card-front">✦</span>
        <span class="memory-card-face memory-card-back" aria-label="${cardData.label}">
          ${cardData.icon}
        </span>
      `;
      card.addEventListener("click", () => flip(card));
      board.appendChild(card);
    });
  }

  function flip(card) {
    if (
      lockBoard ||
      card.classList.contains("flipped") ||
      card.classList.contains("matched")
    ) {
      return;
    }

    card.classList.add("flipped");

    if (!firstCard) {
      firstCard = card;
      return;
    }

    secondCard = card;
    moves += 1;
    movesLabel.textContent = String(moves);

    if (firstCard.dataset.pair === secondCard.dataset.pair) {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      firstCard = null;
      secondCard = null;
      matches += 1;
      matchesLabel.textContent = String(matches);

      if (matches === symbols.length) {
        complete.classList.remove("hidden");
        playHeartCelebration();
      }
    } else {
      lockBoard = true;
      window.setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        firstCard = null;
        secondCard = null;
        lockBoard = false;
      }, 820);
    }
  }

  reset.addEventListener("click", () => renderMemoryGame(root));
  buildBoard();
}

function shuffleArray(source) {
  const copy = [...source];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function renderConstellation(root) {
  const positions = [
    { x: 12, y: 18 },
    { x: 38, y: 10 },
    { x: 69, y: 20 },
    { x: 84, y: 42 },
    { x: 63, y: 55 },
    { x: 34, y: 48 },
    { x: 18, y: 68 }
  ];

  root.innerHTML = `
    <article class="game-card">
      <h3 class="game-title">Une las siete estrellas</h3>
      <p class="game-copy">
        No hay un orden obligatorio, pero cada estrella solo habla una vez.
        Cuando todas estén encendidas, el mensaje quedará completo.
      </p>

      <div id="constellationShell" class="constellation-shell">
        <svg id="constellationSvg" class="constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
        <div id="constellationStars"></div>
        <div id="constellationMessage" class="constellation-message">
          <strong>El cielo está esperando.</strong>
          <span>Toca una estrella para escuchar su parte.</span>
        </div>
      </div>
    </article>
  `;

  const starsRoot = root.querySelector("#constellationStars");
  const svg = root.querySelector("#constellationSvg");
  const message = root.querySelector("#constellationMessage");
  const selected = [];

  positions.forEach((position, index) => {
    const star = document.createElement("button");
    star.type = "button";
    star.className = "star-button";
    star.style.left = `${position.x}%`;
    star.style.top = `${position.y}%`;
    star.textContent = "✦";
    star.setAttribute("aria-label", `Estrella ${index + 1}`);

    star.addEventListener("click", () => {
      if (star.classList.contains("selected")) {
        return;
      }

      star.classList.add("selected");
      selected.push(index);

      message.innerHTML = `
        <strong>Estrella ${selected.length} de 7</strong>
        <span>${constellationLines[index]}</span>
      `;

      if (selected.length > 1) {
        const previous = positions[selected[selected.length - 2]];
        const current = positions[index];
        const line = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "line"
        );
        line.setAttribute("x1", previous.x);
        line.setAttribute("y1", previous.y);
        line.setAttribute("x2", current.x);
        line.setAttribute("y2", current.y);
        line.setAttribute("class", "constellation-line");
        svg.appendChild(line);
      }

      if (selected.length === positions.length) {
        window.setTimeout(() => {
          message.innerHTML = `
            <strong>La constelación está completa</strong>
            <span>${constellationLines[constellationLines.length - 1]}</span>
          `;
          playHeartCelebration();
        }, 420);
      }
    });

    starsRoot.appendChild(star);
  });
}
