const baseScenes = [
  {
    title: "Abu di atas Aethelgard",
    eyebrow: "TAHUN TERAKHIR PERANG",
    caption: "BENTENG AETHELGARD · FRONT BARAT",
    color: "linear-gradient(180deg,#24242b 0%,#474047 46%,#9a6956 78%,#252329 100%)",
    lines: [
      ["NARASI", "Langit di atas Benteng Aethelgard tidak lagi memiliki warna biru. Ia tertutup rapat oleh abu dan asap perang yang tak kunjung reda."],
      ["NARASI", "Di balik tembok batu yang menjulang, dentuman jauh dan suara sirene darurat sudah menjadi nyanyian harian bagi warga yang tersisa."],
      ["NARASI", "Di luar sana, pasukan ras fantasi—para Elf dengan panah sihir mereka, klan Dwarf bersenjata mesin tempur, serta makhluk-makhluk bersayap raksasa—terus mendesak maju. Umat manusia kalah telak."],
    ],
  },
  {
    title: "Proyek The Savior",
    eyebrow: "JANJI DI TENGAH KEKALAHAN",
    caption: "PUSAT KOTA · SEKTOR DALAM",
    image: "fasilitas-the-savior.png",
    lines: [
      ["NARASI", "Namun, di tengah keputusasaan itu, sebuah bangunan baja raksasa berdiri kokoh di pusat kota."],
      ["NARASI", "Orang-orang menyebutnya fasilitas Project The Savior."],
      ["NARASI", "Di tempat itulah para pemimpin manusia berjanji akan menciptakan keajaiban untuk membalikkan keadaan."],
    ],
  },
  {
    title: "Malam pengambilan",
    eyebrow: "RUMAH KELUARGA LEONHART",
    caption: "DISTRIK UTARA · MALAM HARI",
    color: "linear-gradient(180deg,#171b25 0%,#30303a 52%,#564148 100%)",
    imagesByLine: [
      "malam-pengambilan.png",
      "arthur-melindungi-lucien.png",
      "arthur-melindungi-lucien.png",
      "komandan-di-ambang-pintu.png",
      "komandan-di-ambang-pintu.png",
      "clara-memeluk-lucien.png",
      "clara-memeluk-lucien.png",
      "clara-melindungi-lucien.png",
      "komandan-di-ambang-pintu.png",
      "clara-melindungi-lucien.png",
    ],
    lines: [
      ["NARASI", "Pada suatu malam yang dingin, pintu rumah keluarga Leonhart terbuka dengan paksa."],
      ["ARTHUR", "“Kalian tidak bisa membawanya!!!”"],
      ["NARASI", "Suara Arthur van Leonhart menggema di ruang tamu yang sempit. Ia berdiri tegak di depan istrinya, Clara, yang memeluk tubuh kecil putra mereka, Lucien, erat-erat."],
      ["NARASI", "Di hadapan mereka berdiri beberapa prajurit berzirah putih dengan lambang dewan tertinggi. Sang komandan hanya menatap daftar di tangannya dengan wajah datar."],
      ["KOMANDAN", "“Berdasarkan dekrit darurat, setiap anak dengan potensi mana tinggi wajib diserahkan kepada proyek. Menghalangi tugas negara sama artinya dengan mengkhianati umat manusia.”"],
      ["CLARA", "“DIA MASIH KECIL!!!”"],
      ["NARASI", "Air mata Clara jatuh di bahu Lucien yang bergetar ketakutan."],
      ["CLARA", "“Kalian bukan sedang menyelamatkan manusia, kalian sedang menghancurkan kami!”"],
      ["NARASI", "Komandan itu tidak berdebat lebih lama. Ia memberi isyarat singkat kepada para prajuritnya. Keheningan yang mencekam segera menyelimuti rumah itu dalam sekejap."],
      ["NARASI", "Para tentara mulai menarik Lucien menjauh dari Clara. Beberapa prajurit menahan Clara, sementara yang lain mengepung Arthur."],
    ],
  },
  {
    title: "Pilihan Arthur",
    eyebrow: "RUMAH KELUARGA LEONHART",
    caption: "SATU KEPUTUSAN · DUA NASIB",
    color: "linear-gradient(180deg,#171b25 0%,#30303a 52%,#564148 100%)",
    lines: [["PILIHAN", "Apa yang akan Arthur lakukan?", "choice"]],
  },
  {
    title: "Dibawa ke dalam gelap",
    eyebrow: "JALAN MENUJU FASILITAS",
    caption: "AETHELGARD · LORONG DALAM",
    color: "linear-gradient(180deg,#171a21 0%,#26262d 45%,#494047 100%)",
    lines: [
      ["NARASI", "Lucien kecil bahkan tidak sempat bersuara. Para tentara membawanya keluar, menjauh dari rumah dan kedua orang tuanya."],
      ["NARASI", "Di sepanjang lorong kota yang gelap, ia mendengar gema tangisan anak-anak lain yang juga dibawa menuju bangunan itu."],
    ],
  },
  {
    title: "Subjek terakhir",
    eyebrow: "PROJECT THE SAVIOR · BERTAHUN-TAHUN KEMUDIAN",
    caption: "FASILITAS BAWAH TANAH · LABORATORIUM",
    color: "linear-gradient(180deg,#172129 0%,#35414a 55%,#829091 100%)",
    lines: [
      ["NARASI", "Waktu di dalam laboratorium tidak memiliki arti. Tidak ada siang atau malam, hanya cahaya lampu putih yang menyilaukan dan suara mesin yang berdengung tanpa henti."],
      ["NARASI", "Musim demi musim berganti. Dari ratusan subjek yang dibawa masuk bersama Lucien, satu per satu gagal bertahan. Ruangan-ruangan yang semula penuh dengan suara langkah dan bisikan ketakutan perlahan berubah sunyi."],
      ["NARASI", "Pada akhirnya, hanya tersisa satu nama di layar monitor utama."],
      ["MONITOR", "LUCIEN VAN LEONHART", "center"],
      ["ILMUWAN", "“Tubuh manusia biasa terlalu rapuh untuk menandingi sihir ras lain. Jika kita ingin dia bertahan hidup setelah perang ini berakhir, dia tidak boleh terlihat seperti kita.”"],
      ["NARASI", "Mereka mengubah segalanya. Struktur tubuhnya dimodifikasi habis-habisan hingga melampaui batas manusia. Sebagai sentuhan terakhir, para ilmuwan sengaja memberinya ciri fisik ras yang paling ditakuti di garis depan—sepasang tanduk hitam melengkung—agar identitas aslinya tersembunyi dengan sempurna."],
      ["NARASI", "Jika manusia kalah, ia akan hidup menyamar di antara musuh.", "center"],
    ],
  },
  {
    title: "Harga seorang penyelamat",
    eyebrow: "PROLOG · AKHIR",
    caption: "KAPSUL KACA · KESADARAN MEMUDAR",
    color: "linear-gradient(180deg,#111923 0%,#252d38 54%,#786f75 100%)",
    lines: [
      ["NARASI", "Di dalam kapsul kaca, kesadaran Lucien mulai memudar. Ingatannya tentang wajah ayah dan ibunya, tentang suara tawa di rumah, tentang nama keluarganya sendiri—semuanya perlahan terkikis, digantikan oleh kekosongan yang tenang."],
      ["NARASI", "Hal terakhir yang tertangkap oleh telinganya sebelum kegelapan menelannya sepenuhnya adalah sebuah bisikan pelan dari balik kaca:", "center"],
      ["SUARA DI BALIK KACA", "“Jadilah penyelamat kami... hancurkan mereka semua.”", "final"],
      ["NARASI", "— AKHIR PROLOG —", "center"],
    ],
  },
];

const branchScenes = {
  help: {
    title: "Arthur Melindungi Clara",
    eyebrow: "PILIHAN ARTHUR · MENOLONG CLARA",
    caption: "SEBUAH KELUARGA TERPISAH",
    imagesByLine: [
      "arthur-melindungi-lucien.png",
      "clara-memeluk-lucien.png",
      "clara-melindungi-lucien.png",
    ],
    lines: [
      ["NARASI", "Arthur menerjang ke arah Clara, berusaha menariknya dari cengkeraman para prajurit. Pukulan menghantamnya sebelum ia sempat mendekat."],
      ["NARASI", "Arthur terus mencoba bangkit, tetapi para tentara memukulinya hingga akhirnya ia jatuh pingsan di lantai."],
      ["NARASI", "Clara masih ditahan, namun ia dan Arthur dibiarkan hidup. Arthur terbaring pingsan; sang komandan memberi perintah agar Lucien dibawa ke fasilitas."],
    ],
  },
  attack: {
    title: "Perlawanan Arthur",
    eyebrow: "PILIHAN ARTHUR · MELAWAN PARA TENTARA",
    caption: "DEKRIT DARURAT · HUKUMAN MATI",
    imagesByLine: [
      "arthur-melindungi-lucien.png",
      "komandan-di-ambang-pintu.png",
      "clara-melindungi-lucien.png",
    ],
    lines: [
      ["NARASI", "Arthur menerjang para prajurit. Dalam kekacauan itu, ia menumbangkan dua orang dan merebut senjata mereka."],
      ["NARASI", "Saat Arthur berlari menuju Clara untuk melindunginya, sang komandan mengangkat tangan memberi aba-aba."],
      ["KOMANDAN", "“Tembak! Mereka pengkhianat. Hukum mati!”"],
      ["NARASI", "Suara tembakan memecah ruangan. Arthur dan Clara tumbang, dihukum mati atas perlawanan mereka. Sang komandan memerintahkan pasukannya membawa Lucien ke fasilitas."],
    ],
  },
};

let scenes = [...baseScenes];
function rebuildTimeline(choice) {
  scenes = [...baseScenes];
  if (choice && branchScenes[choice]) scenes.splice(4, 0, branchScenes[choice]);
}

let sceneIndex = 0;
let lineIndex = 0;
const byId = (id) => document.getElementById(id);
const novel = byId("novel");
const saveKey = "the-price-for-a-savior-save-v2";
const previousSaveKey = "the-price-for-a-savior-save-v1";
let saveData = { completedChapters: [], atmosphere: true, hasPlayed: false, sceneIndex: 0, lineIndex: 0, timelineVersion: 2 };
try {
  const stored = JSON.parse(localStorage.getItem(saveKey) || localStorage.getItem(previousSaveKey) || "null");
  if (stored && Array.isArray(stored.completedChapters)) {
    if (stored.timelineVersion === 2) saveData = { ...saveData, ...stored };
    else {
      saveData.completedChapters = stored.completedChapters;
      saveData.atmosphere = stored.atmosphere ?? true;
      saveData.hasPlayed = Boolean(stored.hasPlayed || stored.completedChapters.includes("prolog-1"));
      saveData.sceneIndex = 0;
      saveData.lineIndex = 0;
    }
    saveData.hasPlayed = Boolean(stored.hasPlayed || stored.completedChapters.includes("prolog-1"));
  }
} catch {
  // Keep the default progress if browser storage is unavailable.
}

function saveGame() {
  try {
    saveData.timelineVersion = 2;
    localStorage.setItem(saveKey, JSON.stringify(saveData));
  } catch {
    // The current session remains playable without persistent browser storage.
  }
}
rebuildTimeline(saveData.branchChoice);

function addEmbers() {
  const container = byId("embers");
  for (let index = 0; index < 34; index++) {
    const ember = document.createElement("i");
    ember.className = "ember";
    ember.style.left = `${Math.random() * 100}%`;
    ember.style.setProperty("--duration", `${8 + Math.random() * 13}s`);
    ember.style.setProperty("--delay", `${-Math.random() * 20}s`);
    ember.style.setProperty("--drift", `${Math.round(Math.random() * 120 - 60)}px`);
    container.append(ember);
  }
}

function render() {
  const scene = scenes[sceneIndex];
  const [speaker, text, mode] = scene.lines[lineIndex];
  const isEnding = mode === "final";
  const isChoice = mode === "choice";
  byId("speaker").textContent = speaker === "NARASI" ? "NARATOR" : speaker;
  byId("dialogue-text").textContent = text;
  byId("dialogue").classList.toggle("centered", mode === "center");
  novel.classList.toggle("choosing", isChoice);
  byId("choice-panel").hidden = !isChoice;
  if (isChoice) byId("choice-prompt").textContent = text;
  novel.classList.toggle("ending", isEnding);
  byId("ending-text").classList.toggle("active", isEnding);

  const inHome = novel.classList.contains("home");
  const sceneImage = scene.imagesByLine ? scene.imagesByLine[lineIndex] : scene.image;

  if (inHome) {
    byId("scene-art").style.backgroundImage = 'url("malam-pengambilan.png")';
    byId("scene-art").style.backgroundColor = "#22232b";
  } else if (sceneImage) {
    byId("scene-art").style.backgroundImage = `url("${sceneImage}")`;
    byId("scene-art").style.backgroundColor = "#22232b";
  } else if (sceneIndex === 0) {
    byId("scene-art").style.backgroundImage = 'url("benteng-aethelgard.png")';
    byId("scene-art").style.backgroundColor = "#22232b";
  } else {
    byId("scene-art").style.backgroundImage = scene.color;
  }

  const facilityZoom = sceneIndex === 1 && lineIndex === 0;
  byId("scene-art").classList.toggle("facility-zoom", facilityZoom);

  if (isEnding) {
    const ending = byId("ending-text");
    ending.replaceChildren();
    [...text].forEach((character, index) => {
      const letter = document.createElement("span");
      letter.className = "cutscene-letter";
      letter.textContent = character === " " ? "\u00a0" : character;
      letter.style.setProperty("--letter-index", index);
      ending.append(letter);
    });
  }
}

function advanceLine() {
  const scene = scenes[sceneIndex];
  if (lineIndex < scene.lines.length - 1) lineIndex++;
  else if (sceneIndex < scenes.length - 1) {
    sceneIndex++;
    lineIndex = 0;
  } else {
    returnToHome();
    return;
  }
  saveData.hasPlayed = true;
  saveData.sceneIndex = sceneIndex;
  saveData.lineIndex = lineIndex;
  saveGame();
  render();
}

let transitionBusy = false;
function next() {
  if (transitionBusy) return;
  if (scenes[sceneIndex].lines[lineIndex][2] === "choice") return;

  const movingToScene =
    lineIndex === scenes[sceneIndex].lines.length - 1 &&
    sceneIndex < scenes.length - 1;

  const imageChangesToCommander = sceneIndex === 2 && lineIndex === 2;

  const useFade =
    (movingToScene && (sceneIndex === 0 || sceneIndex === 1)) ||
    imageChangesToCommander;

  if (!useFade) {
    advanceLine();
    return;
  }

  transitionBusy = true;
  const fade = byId("transition-fade");
  fade.classList.add("active");
  window.setTimeout(() => {
    advanceLine();
    window.setTimeout(() => {
      fade.classList.remove("active");
      window.setTimeout(() => {
        transitionBusy = false;
      }, 620);
    }, 100);
  }, 620);
}

const homeScreen = byId("home-screen");
const homePanels = {
  home: byId("home-copy"),
  chapters: byId("chapters-copy"),
  load: byId("load-copy"),
  gallery: byId("gallery-copy"),
  settings: byId("settings-copy"),
  credits: byId("credits-copy"),
};

function setHomeView(view) {
  Object.entries(homePanels).forEach(([name, panel]) => {
    panel.hidden = name !== view;
  });
  document.querySelectorAll(".home-nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.homeAction === view);
  });
}

function updateChapterStatus() {
  const completed = saveData.completedChapters.includes("prolog-1");
  byId("prolog-status").textContent = completed ? "SELESAI · PUTAR ULANG" : "BELUM DIMULAI";
  const continueButton = byId("continue-button");
  continueButton.disabled = !saveData.hasPlayed;
  continueButton.setAttribute("aria-label", saveData.hasPlayed ? "Lanjutkan dari autosave" : "Lanjutkan belum tersedia");
  byId("load-prolog-button").disabled = !saveData.hasPlayed;
  if (saveData.hasPlayed) {
    const savedScene = scenes[Math.min(saveData.sceneIndex || 0, scenes.length - 1)];
    byId("autosave-name").textContent = `${savedScene.title} · baris ${(saveData.lineIndex || 0) + 1}`;
    byId("autosave-status").textContent = completed ? "PROLOG SELESAI" : "AUTOSAVE";
  } else {
    byId("autosave-name").textContent = "Belum ada progres tersimpan";
    byId("autosave-status").textContent = "—";
  }
}

function applyAtmosphereSetting() {
  novel.classList.toggle("no-atmosphere", !saveData.atmosphere);
  byId("atmosphere-toggle").checked = saveData.atmosphere;
}

function startProlog(event, resume = false) {
  event?.stopPropagation();
  if (!novel.classList.contains("home")) return;
  if (!resume) saveData.branchChoice = null;
  rebuildTimeline(resume ? saveData.branchChoice : null);
  sceneIndex = resume ? Math.min(saveData.sceneIndex || 0, scenes.length - 1) : 0;
  lineIndex = resume ? Math.min(saveData.lineIndex || 0, scenes[sceneIndex].lines.length - 1) : 0;
  saveData.hasPlayed = true;
  saveData.sceneIndex = sceneIndex;
  saveData.lineIndex = lineIndex;
  saveGame();
  updateChapterStatus();
  homeScreen.classList.add("leaving");
  const loading = byId("loading-screen");
  const track = loading.querySelector(".loading-track span");
  loading.hidden = false;
  loading.classList.add("active");
  track.style.animation = "none";
  void track.offsetWidth;
  track.style.animation = "";

  window.setTimeout(() => {
    loading.classList.remove("active");
    loading.hidden = true;
    homeScreen.hidden = true;
    homeScreen.classList.remove("leaving");
    novel.classList.remove("home");
    render();
    const openingFade = document.querySelector(".opening-fade");
    openingFade.classList.remove("reveal");
    void openingFade.offsetWidth;
    openingFade.classList.add("reveal");
  }, 2400);
}

function chooseArthurAction(choice, event) {
  event.stopPropagation();
  if (scenes[sceneIndex].lines[lineIndex][2] !== "choice") return;
  saveData.branchChoice = choice;
  rebuildTimeline(choice);
  sceneIndex = 4;
  lineIndex = 0;
  saveData.hasPlayed = true;
  saveData.sceneIndex = sceneIndex;
  saveData.lineIndex = lineIndex;
  saveGame();
  render();
  updateChapterStatus();
}

function returnToHome() {
  if (!saveData.completedChapters.includes("prolog-1")) {
    saveData.completedChapters.push("prolog-1");
    saveGame();
  }
  updateChapterStatus();
  const fade = byId("transition-fade");
  fade.classList.add("active");
  window.setTimeout(() => {
    novel.classList.add("home");
    homeScreen.hidden = false;
    homeScreen.classList.remove("leaving");
    setHomeView("home");
    render();
    fade.classList.remove("active");
  }, 620);
}

byId("chapter-prolog-button").addEventListener("click", startProlog);
byId("load-prolog-button").addEventListener("click", (event) => startProlog(event, true));
byId("choose-help").addEventListener("click", (event) => chooseArthurAction("help", event));
byId("choose-attack").addEventListener("click", (event) => chooseArthurAction("attack", event));
byId("home-mark").addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  setHomeView("home");
});
document.querySelectorAll(".home-nav-item").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.stopPropagation();
    const action = item.dataset.homeAction;
    if (action === "new") startProlog(event);
    else if (action === "continue") startProlog(event, true);
    else setHomeView(action);
  });
});
byId("atmosphere-toggle").addEventListener("change", (event) => {
  saveData.atmosphere = event.currentTarget.checked;
  saveGame();
  applyAtmosphereSetting();
});

novel.addEventListener("click", () => {
  if (!novel.classList.contains("home")) next();
});
document.addEventListener("keydown", (event) => {
  if (novel.classList.contains("home")) return;
  if (scenes[sceneIndex].lines[lineIndex][2] === "choice") return;
  if (event.key === "ArrowRight" || event.key === " " || event.key === "Enter") {
    event.preventDefault();
    next();
  }
});

updateChapterStatus();
addEmbers();
applyAtmosphereSetting();
render();
