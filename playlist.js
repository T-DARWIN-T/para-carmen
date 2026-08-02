"use strict";

/* =========================================================
   1. DATOS DE LAS CANCIONES

   Cada canción puede tener varias fuentes de YouTube.
   Si la primera no permite reproducción incrustada, la página
   prueba automáticamente la siguiente.
   ========================================================= */
const musicData = [
  {
    artist: "Justin Bieber",
    cover: "assets/img/justin-bieber.jpg",
    songs: [
      {
        title: "No Sense",
        sources: ["Bcz-XR3HTMk", "lZ7G5SpZRd0", "9sBYgwzvmtQ"]
      },
      {
        title: "E.T.A",
        sources: ["TiK7QtIHy_Y", "Y4dGS4M-wjQ", "viyb4I_R8cA"]
      },
      {
        title: "Heartbreaker",
        sources: ["nP-DQK8YIzM", "fkuurD-aSP4", "Zuf2ASSP6k0"]
      },
      {
        title: "Hotline Bling",
        sources: ["vFOjRAhXmpA", "It74KhetTdM"]
      },
      {
        title: "All in It",
        sources: ["QuZ4185RqFc", "kQuXQNA5nJY"]
      }
    ]
  },
  {
    artist: "Romeo Santos",
    cover: "assets/img/romeo-santos.jpg",
    songs: [
      {
        title: "Odio",
        sources: ["W8r-eIhp4j0", "NP_fbuWrecE", "ka58yy5Sd0Q", "30w_uMzGAMc"]
      },
      {
        title: "You",
        sources: ["ElU-VcWEhRU", "EBFnQ7uNZ9k", "-r-FpdXKik0"]
      },
      {
        title: "Su Veneno",
        sources: ["fY36BMNDqbg", "2pilEDlfekY"]
      },
      {
        title: "El Malo",
        sources: ["6WeMiC-CJHA", "eFcbPBQ-AfM"]
      },
      {
        title: "7 Días",
        sources: ["MkcXU_kn8dw", "Q_RrS6O2QDc"]
      }
    ]
  },
  {
    artist: "Aventura",
    cover: "assets/img/aventura.jpg",
    songs: [
      {
        title: "José",
        sources: ["lkupUddL4ww", "JX1VK5pwaak"]
      },
      {
        title: "La Niña",
        sources: ["LTO2oaM5BlY", "nhmJjxOLZKQ"]
      },
      {
        title: "La Boda",
        sources: ["ozJ7Edk4s9w", "xAgg5Z39yuU", "YoTDXbq22v8"]
      },
      {
        title: "La Tormenta",
        sources: ["OwVHKtyaLio", "4NKfToq6ZuE", "tYjW4hdvKbw"]
      },
      {
        title: "Los Infieles",
        sources: ["CsziEW_gYhU", "yyyj3PW8pLA"]
      }
    ]
  },
  {
    artist: "Fuerza Regida",
    cover: "assets/img/fuerza-regida.jpg",
    songs: [
      { title: "Tu Sancho", sources: ["ym56Ty9QeUI"] },
      { title: "Malboro Rojo", sources: ["te7oRUy0L4U"] },
      { title: "Excesos", sources: ["4-WjbX8gN3w"] },
      { title: "Barbiez", sources: ["zWvckFR1YPw"] },
      { title: "Crazys", sources: ["XHM4v2AfHhc"] }
    ]
  },
  {
    artist: "Farruko",
    cover: "assets/img/farruko.jpg",
    songs: [
      { title: "Calma", sources: ["1_zgKRBrT0Y"] },
      { title: "Chillax", sources: ["7fEQmJ98x_Y", "bT-LqtkV7LQ"] },
      {
        title: "Passion Whine",
        sources: ["1et6XEHtz7k", "MNmc_XJp5rI", "8_z5NNCsBKY"]
      },
      { title: "Si Se Da", sources: ["LXjRV-oSD1U", "XuRWW4kvMNg"] },
      {
        title: "Obsesionado",
        sources: ["lkN51aqPOzU", "hABjQjRMxc4", "vfOOlKLT2f8", "EjHDK8W86NU"]
      }
    ]
  }
];

const featuredSongRefs = [
  { artist: "Aventura", title: "Los Infieles", badge: "Favorita" },
  { artist: "Romeo Santos", title: "You", badge: "La representa" }
];

const artistSongs = musicData.flatMap((artistData) =>
  artistData.songs.map((song) => ({
    ...song,
    artist: artistData.artist,
    cover: artistData.cover,
    key: `${artistData.artist}::${song.title}`
  }))
);

/* =========================================================
   PLAYLIST ESPECIAL: 27 CANCIONES

   Las portadas se cargan desde las miniaturas públicas de YouTube.
   Cuando un artista se repite, todas sus canciones reutilizan la
   misma imagen representativa, tal como se solicitó.
   ========================================================= */
function youtubeCover(videoId) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

const dedicationArtistCovers = {
  "Katy Perry": youtubeCover("2t2WLGW2Kvs"),
  "Oasis": youtubeCover("bx1Bh8ZvH84"),
  "Maná": youtubeCover("HL4HjQwMx-o"),
  "Airbag": youtubeCover("EIhGE_WEBCA"),
  "Temper City": youtubeCover("R-hYM3BqTbA"),
  "Chase Atlantic": youtubeCover("xKtkpHsK7jI"),
  "The Fray": youtubeCover("4lqYdS-Ell8"),
  "The Weeknd": youtubeCover("CVw7iulcI98"),
  "Paulo Londra": youtubeCover("aSjflT_J0Xo"),
  "Romeo Santos": youtubeCover("4eCL0l9iD5A"),
  "Aventura": youtubeCover("lKN24fLwwpw"),
  "Justin Bieber": youtubeCover("4cLa1c7Zzg8"),
  "Coldplay": youtubeCover("7PDUO3l8xiM"),
  "Ed Sheeran": youtubeCover("2Vv-BfVoq4g"),
  "Bruno Mars": youtubeCover("LjhCEhWiKXk"),
  "Sleeping At Last": youtubeCover("4Cry85KUzzU"),
  "Fuerza Regida": youtubeCover("ym56Ty9QeUI"),
  "Måneskin": youtubeCover("yi4Vo9PSFVw"),
  "Damiano David": youtubeCover("CIuyuK349Lw")
};

function dedicationTrack(key, title, artist, sources) {
  return {
    key: `dedication::${key}`,
    title,
    artist,
    cover: dedicationArtistCovers[artist] || "assets/img/music-placeholder.jpg",
    sources
  };
}

const dedicationSongs = [
  dedicationTrack(
    "legendary-lovers",
    "Legendary Lovers",
    "Katy Perry",
    ["2t2WLGW2Kvs", "zBwXi6V6arM"]
  ),
  dedicationTrack(
    "wonderwall",
    "Wonderwall",
    "Oasis",
    ["bx1Bh8ZvH84", "hcNM6Psz9s8", "sYffFEIAzdE"]
  ),
  dedicationTrack(
    "amor-clandestino",
    "Amor Clandestino",
    "Maná",
    ["HL4HjQwMx-o", "d2YAeSKdJdc", "WaQjp2pAYvg"]
  ),
  dedicationTrack(
    "verte-de-cerca",
    "Verte de Cerca",
    "Airbag",
    ["EIhGE_WEBCA", "boIH1NF6Guc", "N6AYDtjP2Ns"]
  ),
  dedicationTrack(
    "self-aware",
    "Self Aware",
    "Temper City",
    ["R-hYM3BqTbA"]
  ),
  dedicationTrack(
    "friends",
    "Friends",
    "Chase Atlantic",
    ["xKtkpHsK7jI", "nT8O_mP2x6Y"]
  ),
  dedicationTrack(
    "look-after-you",
    "Look After You",
    "The Fray",
    ["4lqYdS-Ell8"]
  ),
  dedicationTrack(
    "die-for-you",
    "Die For You",
    "The Weeknd",
    ["CVw7iulcI98", "honeEu4RZQY", "ut0T9hC0_ME"]
  ),
  dedicationTrack(
    "earned-it",
    "Earned It",
    "The Weeknd",
    ["waU75jdUnYw", "xe_iCkFsQKE", "14fAxjCW-fc", "NdDeWJRWsqY"]
  ),
  dedicationTrack(
    "adan-y-eva",
    "Adán y Eva",
    "Paulo Londra",
    ["aSjflT_J0Xo", "pNCU5Z1pdps"]
  ),
  dedicationTrack(
    "hilito",
    "Hilito",
    "Romeo Santos",
    ["4eCL0l9iD5A", "ABjGqQgXRBo"]
  ),
  dedicationTrack(
    "solo-por-un-beso",
    "Solo por un Beso",
    "Aventura",
    ["lKN24fLwwpw", "uBwk106e3es", "EYUDki6piwU"]
  ),
  dedicationTrack(
    "anyone",
    "Anyone",
    "Justin Bieber",
    ["4cLa1c7Zzg8", "O-1my1K79is"]
  ),
  dedicationTrack(
    "2-much",
    "2 Much",
    "Justin Bieber",
    ["JKPp3Kshb7c"]
  ),
  dedicationTrack(
    "eres-mi-religion",
    "Eres Mi Religión",
    "Maná",
    ["mrhcucasAlw", "l9jiYI4umbQ", "tTIRWXq-EeE"]
  ),
  dedicationTrack(
    "bendita-tu-luz",
    "Bendita Tu Luz",
    "Maná",
    ["44kityInDvM", "OMmz0pPZjt0"]
  ),
  dedicationTrack(
    "por-mil-noches",
    "Por Mil Noches",
    "Airbag",
    ["kdfkr1WEzIc", "5xIGSaeEH9A", "1nDPjjl_fOc"]
  ),
  dedicationTrack(
    "yellow",
    "Yellow",
    "Coldplay",
    ["7PDUO3l8xiM", "q25WCo7M4Nw", "yKNxeF4KMsY"]
  ),
  dedicationTrack(
    "sparks",
    "Sparks",
    "Coldplay",
    ["Ar48yzjn1PE", "8PTbogYpjhQ"]
  ),
  dedicationTrack(
    "perfect",
    "Perfect",
    "Ed Sheeran",
    ["2Vv-BfVoq4g", "iKzRIweSBLA"]
  ),
  dedicationTrack(
    "just-the-way-you-are",
    "Just The Way You Are",
    "Bruno Mars",
    ["LjhCEhWiKXk", "GnUW4AF1LZo", "KbtCXe-voyQ", "W1Q1g6mIJZs"]
  ),
  dedicationTrack(
    "turning-page",
    "Turning Page",
    "Sleeping At Last",
    ["4Cry85KUzzU", "M-AMu_iAcf8", "Y16wQKZUpvQ"]
  ),
  dedicationTrack(
    "tu-sancho",
    "Tu Sancho",
    "Fuerza Regida",
    ["ym56Ty9QeUI"]
  ),

     dedicationTrack(
    "mammamia",
    "MAMMAMIA",
    "Måneskin",
    ["yi4Vo9PSFVw"]
  ),

  dedicationTrack(
    "i-wanna-be-your-slave",
    "I WANNA BE YOUR SLAVE",
    "Måneskin",
    ["M6ZZKNPrSPw"]
  ),

  dedicationTrack(
    "the-first-time",
    "The First Time",
    "Damiano David",
    ["CIuyuK349Lw"]
  ),

  dedicationTrack(
    "zombie-lady",
    "Zombie Lady",
    "Damiano David",
    ["LP2nqXYwl6Q"]
  )

];

const featuredSongs = featuredSongRefs
  .map((reference) => {
    const found = artistSongs.find(
      (song) => song.artist === reference.artist && song.title === reference.title
    );
    return found ? { ...found, badge: reference.badge } : null;
  })
  .filter(Boolean);

/* =========================================================
   2. ESTADO DEL REPRODUCTOR
   ========================================================= */
let player = null;
let playerReady = false;
let youtubeApiRequested = false;
let isPlaying = false;
let currentTrack = null;
let currentQueue = dedicationSongs;
let currentQueueIndex = -1;
let currentSources = [];
let currentSourceIndex = 0;
let pendingPlayback = null;
let toastTimer = null;
let currentTrackUnavailable = false;
let catalogVerification = null;

const SOURCE_CACHE_KEY = "carmen-playlist-working-sources-v2";
const workingSources = loadWorkingSourceCache();

/* =========================================================
   3. ELEMENTOS DEL DOM
   ========================================================= */
const dom = {};

function cacheDom() {
  dom.artistsContainer = document.getElementById("artistsContainer");
  dom.artistCount = document.getElementById("artistCount");
  dom.artistDetailSection = document.getElementById("artistDetailSection");
  dom.artistDetailCover = document.getElementById("artistDetailCover");
  dom.artistDetailName = document.getElementById("artistDetailName");
  dom.artistDetailMeta = document.getElementById("artistDetailMeta");
  dom.artistSongsContainer = document.getElementById("artistSongsContainer");
  dom.backToArtists = document.getElementById("backToArtists");
  dom.importantContainer = document.getElementById("importantContainer");
  dom.playlistContainer = document.getElementById("playlistContainer");
  dom.artistsSection = document.getElementById("artistsSection");
  dom.featuredSection = document.getElementById("featuredSection");
  dom.playlistSection = document.getElementById("playlistSection");
  dom.playAll = document.getElementById("playAll");
  dom.shuffleAll = document.getElementById("shuffleAll");
  dom.verifyCatalog = document.getElementById("verifyCatalog");
  dom.btnPrev = document.getElementById("btn-prev");
  dom.btnPlay = document.getElementById("btn-play");
  dom.btnNext = document.getElementById("btn-next");
  dom.playerTitle = document.getElementById("player-title");
  dom.playerArtist = document.getElementById("player-artist");
  dom.playerCover = document.getElementById("player-cover");
  dom.queueLabel = document.getElementById("queueLabel");
  dom.videoPanel = document.getElementById("videoPanel");
  dom.videoPanelTitle = document.getElementById("videoPanelTitle");
  dom.youtubeFrame = document.getElementById("youtubeFrame");
  dom.unavailableCard = document.getElementById("unavailableCard");
  dom.unavailableCover = document.getElementById("unavailableCover");
  dom.unavailableTitle = document.getElementById("unavailableTitle");
  dom.unavailableMessage = document.getElementById("unavailableMessage");
  dom.playerStatus = document.getElementById("playerStatus");
  dom.closeVideoPanel = document.getElementById("closeVideoPanel");
  dom.playerActions = document.getElementById("playerActions");
  dom.openInYouTube = document.getElementById("openInYouTube");
  dom.skipUnavailable = document.getElementById("skipUnavailable");
  dom.toast = document.getElementById("toast");
  dom.songsStat = document.getElementById("songsStat");
  dom.artistsStat = document.getElementById("artistsStat");
}

/* =========================================================
   4. UTILIDADES
   ========================================================= */
function loadWorkingSourceCache() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SOURCE_CACHE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    console.warn("No se pudo leer la memoria de fuentes de YouTube.", error);
    return {};
  }
}

function saveWorkingSource(trackKey, sourceId) {
  if (!trackKey || !sourceId) return;
  workingSources[trackKey] = sourceId;

  try {
    localStorage.setItem(SOURCE_CACHE_KEY, JSON.stringify(workingSources));
  } catch (error) {
    console.warn("No se pudo guardar la fuente que funcionó.", error);
  }
}

function getTrackSources(track) {
  const rawSources = Array.isArray(track.sources)
    ? track.sources
    : [track.ytId].filter(Boolean);

  const uniqueSources = [...new Set(rawSources.filter(Boolean))];
  const cachedSource = workingSources[track.key];

  if (cachedSource && uniqueSources.includes(cachedSource)) {
    return [cachedSource, ...uniqueSources.filter((source) => source !== cachedSource)];
  }

  return uniqueSources;
}

function showToast(message, type = "info") {
  if (!dom.toast) return;
  window.clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.dataset.type = type;
  dom.toast.classList.remove("hidden");
  toastTimer = window.setTimeout(() => dom.toast.classList.add("hidden"), 4600);
}

function setPlayIcon(playing) {
  if (!dom.btnPlay) return;
  dom.btnPlay.innerHTML = playing
    ? '<i class="fa-solid fa-pause"></i>'
    : '<i class="fa-solid fa-play"></i>';
}

function scrollToElement(element) {
  if (!element) return;
  element.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getTrackIndex(track, queue) {
  return queue.findIndex((item) => item.key === track.key);
}

function setActiveSongRow() {
  document.querySelectorAll(".song-row").forEach((row) => {
    row.classList.toggle("is-playing", row.dataset.trackKey === currentTrack?.key);
  });
}

function hidePlayerActions() {
  dom.playerActions?.classList.add("hidden");
}

function showEmbeddedPlayer() {
  dom.youtubeFrame?.classList.remove("hidden");
  dom.unavailableCard?.classList.add("hidden");
}

function showUnavailableCard(track, errorCode = null) {
  dom.youtubeFrame?.classList.add("hidden");
  dom.unavailableCard?.classList.remove("hidden");

  if (dom.unavailableCover) {
    dom.unavailableCover.src = track?.cover || "assets/img/music-placeholder.jpg";
    dom.unavailableCover.alt = `Portada de ${track?.title || "la canción"}`;
  }

  if (dom.unavailableTitle) {
    dom.unavailableTitle.textContent = track
      ? `“${track.title}” no puede reproducirse dentro de la página`
      : "Esta canción no puede reproducirse dentro de la página";
  }

  if (dom.unavailableMessage) {
    const codeText = errorCode ? ` YouTube devolvió el error ${errorCode}.` : "";
    dom.unavailableMessage.textContent =
      `El propietario de esta versión no permite insertarla en páginas externas.${codeText} Puedes abrirla en YouTube o continuar con la siguiente canción.`;
  }
}

function showPlayerActions(sourceId) {
  const safeSourceId = sourceId || currentSources[0];

  if (dom.openInYouTube && safeSourceId) {
    dom.openInYouTube.href = `https://www.youtube.com/watch?v=${encodeURIComponent(safeSourceId)}`;
  }

  dom.playerActions?.classList.remove("hidden");
}

function createSongRow(track, number = null, queue = artistSongs) {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "song-row";
  row.dataset.trackKey = track.key;

  row.innerHTML = `
    ${number !== null ? `<span class="song-number">${number}</span>` : ""}
    <img src="${track.cover}" alt="Portada de ${track.title}">
    <span class="song-info">
      <strong>${track.title}</strong>
      <small>${track.artist}</small>
    </span>
    <span class="play-song" aria-hidden="true">
      <i class="fa-solid fa-play"></i>
    </span>
  `;

  const coverImage = row.querySelector("img");
  coverImage?.addEventListener("error", () => {
    coverImage.src = "assets/img/music-placeholder.jpg";
  }, { once: true });

  row.addEventListener("click", () => playTrack(track, queue));
  return row;
}

/* =========================================================
   5. RENDERIZADO
   ========================================================= */
function renderArtists() {
  dom.artistsContainer.innerHTML = "";
  dom.artistCount.textContent = `${musicData.length} artistas`;

  musicData.forEach((artist) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "artist-card";
    card.innerHTML = `
      <span class="artist-image-wrap">
        <img src="${artist.cover}" alt="${artist.artist}">
        <span class="artist-play"><i class="fa-solid fa-chevron-right"></i></span>
      </span>
      <strong>${artist.artist}</strong>
      <small>${artist.songs.length} canciones</small>
    `;
    card.addEventListener("click", () => openArtist(artist));
    dom.artistsContainer.appendChild(card);
  });
}

function openArtist(artist) {
  const queue = artistSongs.filter((song) => song.artist === artist.artist);
  currentQueue = queue;

  dom.artistDetailCover.src = artist.cover;
  dom.artistDetailCover.alt = artist.artist;
  dom.artistDetailName.textContent = artist.artist;
  dom.artistDetailMeta.textContent = `${queue.length} canciones favoritas`;
  dom.artistSongsContainer.innerHTML = "";

  queue.forEach((track, index) => {
    dom.artistSongsContainer.appendChild(createSongRow(track, index + 1, queue));
  });

  dom.artistDetailSection.classList.remove("hidden");
  setActiveSongRow();
  scrollToElement(dom.artistDetailSection);
}

function renderFeatured() {
  dom.importantContainer.innerHTML = "";

  featuredSongs.forEach((track) => {
    const card = document.createElement("article");
    card.className = "featured-card";
    card.innerHTML = `
      <img src="${track.cover}" alt="Portada de ${track.title}">
      <div>
        <span class="featured-badge">${track.badge}</span>
        <h3>${track.title}</h3>
        <p>${track.artist}</p>
        <button class="featured-play" type="button">
          <i class="fa-solid fa-play"></i>
          Reproducir
        </button>
      </div>
    `;
    card.querySelector(".featured-play").addEventListener("click", () => {
      playTrack(track, featuredSongs);
    });
    dom.importantContainer.appendChild(card);
  });
}

function renderDedicationPlaylist() {
  dom.playlistContainer.innerHTML = "";

  dedicationSongs.forEach((track, index) => {
    dom.playlistContainer.appendChild(createSongRow(track, index + 1, dedicationSongs));
  });
}

/* =========================================================
   6. VERIFICACIÓN DEL CATÁLOGO EN EL NAVEGADOR

   Este proceso usa el mismo reproductor visible de la página y
   comprueba las fuentes una por una sin reproducir audio. Cuando
   encuentra una fuente válida, la guarda para usarla primero.
   ========================================================= */
function clearVerificationTimer() {
  if (!catalogVerification?.timer) return;
  window.clearTimeout(catalogVerification.timer);
  catalogVerification.timer = null;
}

function setVerificationControls(disabled) {
  if (dom.verifyCatalog) dom.verifyCatalog.disabled = disabled;
  if (dom.playAll) dom.playAll.disabled = disabled;
  if (dom.shuffleAll) dom.shuffleAll.disabled = disabled;
  if (dom.btnPlay) dom.btnPlay.disabled = disabled;
  if (dom.btnPrev) dom.btnPrev.disabled = disabled;
  if (dom.btnNext) dom.btnNext.disabled = disabled;
}

function startCatalogVerification() {
  if (!playerReady || !player) {
    showToast("Espera unos segundos: YouTube todavía se está preparando.");
    return;
  }

  if (catalogVerification) {
    showToast("La comprobación de canciones ya está en curso.");
    return;
  }

  try {
    player.stopVideo();
  } catch (error) {
    console.debug("No fue necesario detener el video antes de verificar.", error);
  }

  isPlaying = false;
  setPlayIcon(false);
  setVerificationControls(true);
  dom.videoPanel.classList.remove("hidden");
  showEmbeddedPlayer();
  hidePlayerActions();

  catalogVerification = {
    trackIndex: 0,
    sourceIndex: 0,
    sources: [],
    working: [],
    failed: [],
    timer: null
  };

  showToast(`Comprobando las ${dedicationSongs.length} canciones en tu navegador…`);
  verifyCurrentTrack();
}

function verifyCurrentTrack() {
  if (!catalogVerification) return;

  if (catalogVerification.trackIndex >= dedicationSongs.length) {
    finishCatalogVerification();
    return;
  }

  const track = dedicationSongs[catalogVerification.trackIndex];
  catalogVerification.sources = getTrackSources(track);
  catalogVerification.sourceIndex = 0;
  verifyCurrentCandidate();
}

function verifyCurrentCandidate() {
  if (!catalogVerification) return;

  const track = dedicationSongs[catalogVerification.trackIndex];
  const sourceId = catalogVerification.sources[catalogVerification.sourceIndex];

  if (!sourceId) {
    catalogVerification.failed.push(track);
    catalogVerification.trackIndex += 1;
    window.setTimeout(verifyCurrentTrack, 250);
    return;
  }

  currentTrack = track;
  currentSources = catalogVerification.sources;
  currentSourceIndex = catalogVerification.sourceIndex;
  currentTrackUnavailable = false;
  dom.videoPanelTitle.textContent = `Verificando: ${track.title} — ${track.artist}`;
  dom.playerStatus.textContent =
    `Comprobando canción ${catalogVerification.trackIndex + 1} de ${dedicationSongs.length} · fuente ${catalogVerification.sourceIndex + 1} de ${catalogVerification.sources.length}…`;

  clearVerificationTimer();
  catalogVerification.timer = window.setTimeout(() => {
    rejectVerificationCandidate("tiempo agotado");
  }, 10000);

  try {
    player.cueVideoById({ videoId: sourceId, startSeconds: 0 });
  } catch (error) {
    console.warn("No se pudo preparar la fuente durante la verificación.", {
      track,
      sourceId,
      error
    });
    rejectVerificationCandidate("error al preparar la fuente");
  }
}

function acceptVerificationCandidate() {
  if (!catalogVerification) return;

  clearVerificationTimer();
  const track = dedicationSongs[catalogVerification.trackIndex];
  const sourceId = catalogVerification.sources[catalogVerification.sourceIndex];

  saveWorkingSource(track.key, sourceId);
  catalogVerification.working.push({ track, sourceId });
  catalogVerification.trackIndex += 1;
  window.setTimeout(verifyCurrentTrack, 250);
}

function rejectVerificationCandidate(reason = "fuente no disponible") {
  if (!catalogVerification) return;

  clearVerificationTimer();
  const track = dedicationSongs[catalogVerification.trackIndex];
  const sourceId = catalogVerification.sources[catalogVerification.sourceIndex];

  console.warn("Fuente rechazada durante la comprobación.", {
    track: track.title,
    artist: track.artist,
    sourceId,
    reason
  });

  if (catalogVerification.sourceIndex + 1 < catalogVerification.sources.length) {
    catalogVerification.sourceIndex += 1;
    window.setTimeout(verifyCurrentCandidate, 200);
    return;
  }

  catalogVerification.failed.push(track);
  catalogVerification.trackIndex += 1;
  window.setTimeout(verifyCurrentTrack, 250);
}

function finishCatalogVerification() {
  if (!catalogVerification) return;

  clearVerificationTimer();
  const workingCount = catalogVerification.working.length;
  const failedTracks = [...catalogVerification.failed];
  catalogVerification = null;
  setVerificationControls(false);
  currentTrack = null;
  currentQueue = dedicationSongs;
  currentQueueIndex = -1;
  currentSources = [];
  currentSourceIndex = 0;
  currentTrackUnavailable = false;
  isPlaying = false;
  setPlayIcon(false);
  dom.playerTitle.textContent = "Ninguna canción";
  dom.playerArtist.textContent = "—";
  dom.playerCover.src = "assets/img/music-placeholder.jpg";
  dom.queueLabel.textContent = "Playlist para Carmen";
  setActiveSongRow();

  try {
    player.stopVideo();
  } catch (error) {
    console.debug("No fue necesario detener el reproductor al terminar.", error);
  }

  if (failedTracks.length === 0) {
    dom.playerStatus.textContent =
      `Comprobación terminada: las ${workingCount} canciones tienen una fuente disponible en este navegador.`;
    dom.videoPanelTitle.textContent = "Catálogo comprobado";
    showToast(`Listo: las ${workingCount} canciones pasaron la comprobación.`, "success");
    return;
  }

  const names = failedTracks.map((track) => track.title).join(", ");
  dom.playerStatus.textContent =
    `${workingCount} canciones disponibles. No pasaron ${failedTracks.length}: ${names}.`;
  dom.videoPanelTitle.textContent = "Comprobación terminada con observaciones";
  showToast(
    `${failedTracks.length} canción(es) necesitan otra fuente. Revisa el mensaje del reproductor.`,
    "error"
  );
  console.error("Canciones sin una fuente válida en este navegador:", failedTracks);
}

/* =========================================================
   6. REPRODUCTOR Y FUENTES ALTERNATIVAS
   ========================================================= */
function updatePlayerUi(track) {
  currentTrack = track;
  dom.playerTitle.textContent = track.title;
  dom.playerArtist.textContent = track.artist;
  dom.playerCover.src = track.cover || "assets/img/music-placeholder.jpg";
  dom.playerCover.alt = `Portada de ${track.title}`;
  dom.videoPanelTitle.textContent = `${track.title} — ${track.artist}`;
  dom.queueLabel.textContent = `${currentQueue.length} canciones en la cola`;
  dom.videoPanel.classList.remove("hidden");
  currentTrackUnavailable = false;
  showEmbeddedPlayer();
  hidePlayerActions();
  setActiveSongRow();
}

function loadCurrentSource() {
  if (!playerReady || !player || !currentTrack) return;

  const videoId = currentSources[currentSourceIndex];

  if (!videoId) {
    showUnavailableMessage();
    return;
  }

  currentTrackUnavailable = false;
  showEmbeddedPlayer();
  hidePlayerActions();
  dom.playerStatus.textContent = currentSources.length > 1
    ? `Cargando versión ${currentSourceIndex + 1} de ${currentSources.length}…`
    : "Cargando canción…";

  player.loadVideoById({ videoId, startSeconds: 0 });
}

function tryNextSource() {
  if (currentSourceIndex + 1 >= currentSources.length) return false;

  currentSourceIndex += 1;
  const nextNumber = currentSourceIndex + 1;

  dom.playerStatus.textContent = `La versión anterior no funciona. Probando versión ${nextNumber} de ${currentSources.length}…`;
  showToast(`Probando otra versión de “${currentTrack.title}”…`);
  loadCurrentSource();
  return true;
}

function showUnavailableMessage(errorCode = null) {
  isPlaying = false;
  currentTrackUnavailable = true;
  setPlayIcon(false);

  try {
    player?.stopVideo?.();
  } catch (error) {
    console.debug("No fue necesario detener el reproductor tras el error.", error);
  }

  const suffix = errorCode ? ` (error ${errorCode})` : "";
  dom.playerStatus.textContent = `Esta canción requiere abrirse fuera de la página${suffix}.`;
  showUnavailableCard(currentTrack, errorCode);
  showPlayerActions(currentSources[0]);
  showToast(`“${currentTrack?.title || "Esta canción"}” no permite reproducción incrustada. Puedes abrirla en YouTube o pasar a la siguiente.`, "error");
}

function playTrack(track, queue = artistSongs) {
  if (!track) return;

  currentQueue = queue.length ? queue : artistSongs;
  currentQueueIndex = getTrackIndex(track, currentQueue);
  if (currentQueueIndex < 0) currentQueueIndex = 0;

  currentSources = getTrackSources(track);
  currentSourceIndex = 0;
  updatePlayerUi(track);

  dom.playerStatus.textContent = playerReady
    ? "Cargando canción…"
    : "Preparando el reproductor de YouTube…";

  if (!playerReady || !player) {
    pendingPlayback = { track, queue: currentQueue };
    showToast("El reproductor se está preparando. La canción comenzará en unos segundos.");
    return;
  }

  loadCurrentSource();
}

function playNext() {
  if (currentQueue.length === 0) return;
  const nextIndex = currentQueueIndex < 0
    ? 0
    : (currentQueueIndex + 1) % currentQueue.length;
  playTrack(currentQueue[nextIndex], currentQueue);
}

function playPrevious() {
  if (currentQueue.length === 0) return;
  const previousIndex = currentQueueIndex <= 0
    ? currentQueue.length - 1
    : currentQueueIndex - 1;
  playTrack(currentQueue[previousIndex], currentQueue);
}

function togglePlayback() {
  if (!currentTrack) {
    playTrack(dedicationSongs[0], dedicationSongs);
    return;
  }

  if (!playerReady || !player) {
    pendingPlayback = { track: currentTrack, queue: currentQueue };
    showToast("El reproductor de YouTube aún se está preparando.");
    return;
  }

  if (currentTrackUnavailable) {
    showToast("Esta canción no puede reproducirse dentro de la página. Usa “Abrir en YouTube” o pasa a la siguiente.", "error");
    return;
  }

  if (isPlaying) {
    player.pauseVideo();
  } else {
    player.playVideo();
  }
}

function stopAndClosePlayer() {
  if (playerReady && player) player.stopVideo();
  isPlaying = false;
  currentTrackUnavailable = false;
  setPlayIcon(false);
  showEmbeddedPlayer();
  hidePlayerActions();
  dom.videoPanel.classList.add("hidden");
  dom.playerStatus.textContent = "Reproductor detenido.";
}

/* =========================================================
   7. API DE YOUTUBE
   ========================================================= */
window.onYouTubeIframeAPIReady = function onYouTubeIframeAPIReady() {
  if (player || !window.YT?.Player) return;

  const origin = window.location.origin.startsWith("http")
    ? window.location.origin
    : undefined;

  player = new YT.Player("youtube-player", {
    width: "100%",
    height: "100%",
    videoId: "",
    playerVars: {
      playsinline: 1,
      controls: 1,
      rel: 0,
      ...(origin ? { origin } : {})
    },
    events: {
      onReady: () => {
        playerReady = true;
        dom.playerStatus.textContent = "Selecciona una canción para comenzar.";
        console.info("Reproductor de YouTube listo.");

        if (pendingPlayback) {
          const { track, queue } = pendingPlayback;
          pendingPlayback = null;
          playTrack(track, queue);
        }
      },
      onStateChange: handlePlayerStateChange,
      onError: handlePlayerError
    }
  });
};

function loadYouTubeApi() {
  if (window.YT?.Player) {
    window.onYouTubeIframeAPIReady();
    return;
  }

  if (youtubeApiRequested) return;
  youtubeApiRequested = true;

  const script = document.createElement("script");
  script.src = "https://www.youtube.com/iframe_api";
  script.async = true;
  script.onerror = () => {
    dom.playerStatus.textContent = "No se pudo cargar YouTube. Revisa tu conexión.";
    showToast("No se pudo cargar la API de YouTube.", "error");
  };
  document.head.appendChild(script);
}

function handlePlayerStateChange(event) {
  if (catalogVerification) {
    if (event.data === YT.PlayerState.CUED) {
      const expectedSource = catalogVerification.sources[catalogVerification.sourceIndex];
      const loadedSource = player?.getVideoData?.()?.video_id;

      if (!loadedSource || loadedSource === expectedSource) {
        acceptVerificationCandidate();
      }
    }
    return;
  }

  if (event.data === YT.PlayerState.PLAYING) {
    isPlaying = true;
    currentTrackUnavailable = false;
    showEmbeddedPlayer();
    setPlayIcon(true);
    hidePlayerActions();
    dom.playerStatus.textContent = currentSources.length > 1
      ? `Reproduciendo · fuente ${currentSourceIndex + 1} de ${currentSources.length}`
      : "Reproduciendo";

    const workingSource = currentSources[currentSourceIndex];
    saveWorkingSource(currentTrack?.key, workingSource);
  } else if (event.data === YT.PlayerState.PAUSED) {
    isPlaying = false;
    setPlayIcon(false);
    dom.playerStatus.textContent = "En pausa";
  } else if (event.data === YT.PlayerState.BUFFERING) {
    dom.playerStatus.textContent = `Cargando versión ${currentSourceIndex + 1} de ${Math.max(currentSources.length, 1)}…`;
  } else if (event.data === YT.PlayerState.ENDED) {
    isPlaying = false;
    setPlayIcon(false);
    playNext();
  }
}

function handlePlayerError(event) {
  if (catalogVerification) {
    rejectVerificationCandidate(`error de YouTube ${event.data}`);
    return;
  }

  isPlaying = false;
  setPlayIcon(false);

  const fallbackErrors = [2, 5, 100, 101, 150, 153];

  if (fallbackErrors.includes(event.data) && tryNextSource()) {
    console.warn("Fuente no disponible; se probará otra.", {
      code: event.data,
      track: currentTrack,
      nextSourceIndex: currentSourceIndex
    });
    return;
  }

  showUnavailableMessage(event.data);
  console.error("Ninguna fuente de YouTube funcionó para la canción.", {
    code: event.data,
    track: currentTrack,
    sources: currentSources
  });
}

/* =========================================================
   8. EVENTOS Y NAVEGACIÓN
   ========================================================= */
function bindEvents() {
  dom.btnPlay.addEventListener("click", togglePlayback);
  dom.btnNext.addEventListener("click", playNext);
  dom.btnPrev.addEventListener("click", playPrevious);
  dom.closeVideoPanel.addEventListener("click", stopAndClosePlayer);
  dom.skipUnavailable.addEventListener("click", playNext);
  dom.verifyCatalog?.addEventListener("click", startCatalogVerification);

  dom.playAll.addEventListener("click", () => {
    playTrack(dedicationSongs[0], dedicationSongs);
  });

  dom.shuffleAll.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * dedicationSongs.length);
    playTrack(dedicationSongs[randomIndex], dedicationSongs);
  });

  dom.backToArtists.addEventListener("click", () => scrollToElement(dom.artistsSection));

  document.querySelectorAll(".menu-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".menu-btn").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      const targets = {
        home: document.getElementById("homeSection"),
        artists: dom.artistsSection,
        featured: dom.featuredSection,
        playlist: dom.playlistSection
      };
      scrollToElement(targets[button.dataset.section]);
    });
  });
}

/* =========================================================
   9. INICIO
   ========================================================= */
function init() {
  cacheDom();
  renderArtists();
  renderFeatured();
  renderDedicationPlaylist();
  bindEvents();

  dom.songsStat.textContent = dedicationSongs.length;
  dom.artistsStat.textContent = new Set(dedicationSongs.map((song) => song.artist)).size;

  dom.playerCover.addEventListener("error", () => {
    dom.playerCover.src = "assets/img/music-placeholder.jpg";
  });

  dom.unavailableCover?.addEventListener("error", () => {
    dom.unavailableCover.src = "assets/img/music-placeholder.jpg";
  });

  loadYouTubeApi();
}

document.addEventListener("DOMContentLoaded", init);


