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
    ],
  },
  {
    title: "Dua Ratus Tahun Kemudian",
    eyebrow: "RERUNTUHAN DUNIA MANUSIA",
    caption: "KAPSUL TERBUKA · AWAL HIDUP BARU",
    color: "linear-gradient(180deg,#121b22 0%,#27323a 48%,#5d676a 100%)",
    lines: [
      ["NARASI", "Dua ratus tahun berlalu.", "center"],
      ["NARASI", "Angin berembus pelan membawa aroma tanah basah dan dedaunan liar di atas reruntuhan kota manusia yang telah punah.", "center"],
      ["NARASI", "Di dalam sisa-sisa fasilitas baja yang runtuh, sebuah kapsul kaca yang retak akhirnya terbuka.", "center"],
      ["NARASI", "Seorang pemuda dengan sepasang tanduk hitam melangkah keluar tanpa ingatan sedikit pun tentang siapa dirinya.", "center"],
      ["NARASI", "Karena penampilannya menyerupai ras iblis, ia ditemukan, dirawat, dan tumbuh bersama mereka di Bumi yang kini sepenuhnya dikuasai makhluk fantasi.", "center"],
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

const chapter1Scenes = [
  {
    title: "Akademi Perdamaian",
    eyebrow: "DUA ABAD SETELAH KEJATUHAN MANUSIA",
    caption: "AKADEMI SIHIR · HARI PERTAMA",
    color: "linear-gradient(180deg,#18212a 0%,#3b4650 48%,#777d7c 100%)",
    lines: [
      ["NARASI", "Dua abad setelah kejatuhan umat manusia, dunia tidak lagi dipenuhi asap perang."],
      ["NARASI", "Elf, Dwarf, Beastkin, dan Demon mendirikan sebuah Akademi Sihir bersama untuk menjaga perdamaian."],
      ["NARASI", "Para siswa dilatih dalam pertarungan, pengetahuan, dan sihir sebelum dikirim menjelajahi wilayah Bumi yang belum tersentuh."],
      ["NARASI", "Lucien memulai hidupnya seorang diri di asrama akademi."],
      ["NARASI", "Kecerdasannya melampaui rata-rata, tetapi darahnya bukan darah iblis murni. Kekuatan sihirnya jauh lebih kecil daripada siswa Demon lainnya."],
      ["NARASI", "Tubuhnya memiliki kemampuan kecil untuk beradaptasi dengan lingkungan dan mempelajari beragam kemampuan, tetapi ia tetap tak mudah melampaui mereka yang terlahir dengan bakat khusus."],
      ["NARASI", "Tak butuh waktu lama sampai ejekan mengikuti namanya: iblis terlemah di akademi."],
      ["NARASI", "Di tengah kerumunan yang menertawakannya, tiga siswa melangkah mendekat."],
      ["NARASI", "Akihiro berasal dari ras iblis, Reina dari ras putri es, dan Luna dari ras elf."],
      ["AKIHIRO", "“Kekuatan mana bukan satu-satunya cara bertahan. Jangan biarkan mereka menentukan nilaimu.”"],
      ["REINA", "“Kalau mereka cuma melihat kelemahanmu, biarkan kami melihat sisanya.”"],
      ["LUNA", "“Kami sedang mencari rekan untuk tim ekspedisi. Kau mau bergabung dengan kami?”"],
      ["NARASI", "Akihiro, Reina, dan Luna menunggu jawaban Lucien."],
    ],
  },
  {
    title: "Tawaran Rekan",
    eyebrow: "PILIHAN LUCIEN",
    caption: "IKATAN PERTAMA",
    color: "linear-gradient(180deg,#18212a 0%,#3b4650 48%,#777d7c 100%)",
    lines: [["PILIHAN", "Bagaimana Lucien menanggapi tawaran mereka?", "choice"]],
  },
];

const chapter1Routes = {
  accept: {
    title: "Sebuah Tim Baru",
    eyebrow: "LUCIEN MENERIMA TAWARAN",
    caption: "AWAL PERSAHABATAN",
    color: "linear-gradient(180deg,#18212a 0%,#3b4650 48%,#777d7c 100%)",
    lines: [
      ["LUCIEN", "“Kalau kalian sungguh tidak keberatan, aku bersedia mencoba.”"],
      ["NARASI", "Akihiro tersenyum lebar. Reina mengangguk kecil, sementara Luna menyambut Lucien dengan lega."],
      ["NARASI", "Untuk pertama kalinya, Lucien memiliki rekan yang memilih berdiri di sisinya. Ikatan mereka mulai tumbuh."],
      ["NARASI", "— AKHIR PRATINJAU BAB 1 —", "center"],
    ],
  },
  distance: {
    title: "Jarak yang Terjaga",
    eyebrow: "LUCIEN MEMILIH SENDIRI",
    caption: "TAWARAN YANG TETAP TERBUKA",
    color: "linear-gradient(180deg,#18212a 0%,#303942 48%,#62686a 100%)",
    lines: [
      ["LUCIEN", "“Terima kasih. Untuk sekarang, aku lebih nyaman mengandalkan diriku sendiri.”"],
      ["NARASI", "Akihiro tak memaksanya. Reina menerima keputusan itu, dan Luna berkata bahwa tawaran mereka tetap terbuka."],
      ["NARASI", "Lucien kembali melangkah seorang diri. Hari itu, ia belum tahu apakah jarak tersebut akan melindunginya atau justru membuatnya kesepian."],
      ["NARASI", "— AKHIR PRATINJAU BAB 1 —", "center"],
    ],
  },
};

let scenes = [...baseScenes];
let activeChapter = "prolog-1";
function makeTimeline(chapter = "prolog-1", prologChoice = null, chapter1Choice = null) {
  if (chapter === "chapter-1-preview") {
    const timeline = [...chapter1Scenes];
    if (chapter1Choice && chapter1Routes[chapter1Choice]) timeline.splice(2, 0, chapter1Routes[chapter1Choice]);
    return timeline;
  }
  const timeline = [...baseScenes];
  if (prologChoice && branchScenes[prologChoice]) timeline.splice(4, 0, branchScenes[prologChoice]);
  return timeline;
}
function rebuildTimeline(chapter = "prolog-1", prologChoice = null, chapter1Choice = null) {
  activeChapter = chapter;
  scenes = makeTimeline(chapter, prologChoice, chapter1Choice);
}

let sceneIndex = 0;
let lineIndex = 0;
const byId = (id) => document.getElementById(id);
const novel = byId("novel");
const saveKey = "the-price-for-a-savior-save-v3";
const previousSaveKeys = ["the-price-for-a-savior-save-v2", "the-price-for-a-savior-save-v1"];
let saveData = {
  completedChapters: [], atmosphere: true, hasPlayed: false,
  currentChapter: "prolog-1", sceneIndex: 0, lineIndex: 0,
  branchChoice: null, chapter1Choice: null, chapter1BondChoice: null,
  syncRate: 0, bondLevels: { akihiro: 0, reina: 0, luna: 0 }, humanityArchive: 0,
  unlockedScenes: { "prolog-1": [], "chapter-1-preview": [] },
  timelineVersion: 3,
};
try {
  const stored = JSON.parse(localStorage.getItem(saveKey) || previousSaveKeys.map((key) => localStorage.getItem(key)).find(Boolean) || "null");
  if (stored && Array.isArray(stored.completedChapters)) {
    if (stored.timelineVersion === 3) saveData = { ...saveData, ...stored };
    else {
      saveData.completedChapters = stored.completedChapters;
      saveData.atmosphere = stored.atmosphere ?? true;
      saveData.hasPlayed = Boolean(stored.hasPlayed || stored.completedChapters.includes("prolog-1"));
      saveData.branchChoice = stored.branchChoice || null;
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
    saveData.timelineVersion = 3;
    localStorage.setItem(saveKey, JSON.stringify(saveData));
  } catch {
    // The current session remains playable without persistent browser storage.
  }
}
rebuildTimeline(saveData.currentChapter, saveData.branchChoice, saveData.chapter1Choice);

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
  if (isChoice) {
    byId("choice-prompt").textContent = text;
    byId("choice-kicker").textContent = activeChapter === "prolog-1" ? "PILIHAN ARTHUR" : "PILIHAN LUCIEN";
    byId("choice-option-a").textContent = activeChapter === "prolog-1" ? "Menolong Clara" : "Menerima ajakan mereka";
    byId("choice-option-b").textContent = activeChapter === "prolog-1" ? "Menghajar para tentara" : "Menjaga jarak untuk saat ini";
  }
  novel.classList.toggle("ending", isEnding);
  byId("ending-text").classList.toggle("active", isEnding);

  const inHome = novel.classList.contains("home");
  const sceneImage = scene.imagesByLine ? scene.imagesByLine[lineIndex] : scene.image;

  if (!inHome) {
    saveData.unlockedScenes ||= { "prolog-1": [], "chapter-1-preview": [] };
    saveData.unlockedScenes[activeChapter] ||= [];
    const key = sceneKey(activeChapter, scene);
    if (!saveData.unlockedScenes[activeChapter].includes(key)) {
      saveData.unlockedScenes[activeChapter].push(key);
      saveGame();
      updateChapterStatus();
    }
  }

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
  saveData.currentChapter = activeChapter;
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

  const isPrologTimeJump = movingToScene && scenes[sceneIndex].title === "Harga seorang penyelamat";
  const useFade =
    (movingToScene && (sceneIndex === 0 || sceneIndex === 1)) ||
    imageChangesToCommander ||
    isPrologTimeJump;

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
  memory: byId("chapters-copy"),
  gallery: byId("gallery-copy"),
  settings: byId("settings-copy"),
  credits: byId("credits-copy"),
};

let selectedMemoryChapter = "prolog-1";
function sceneKey(chapter, scene) {
  const slug = (scene.id || scene.title).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${chapter}:${slug}`;
}

function sceneCatalog(chapter) {
  if (chapter === "chapter-1-preview") {
    return [...chapter1Scenes.slice(0, 2), ...Object.values(chapter1Routes)];
  }
  // Memory keeps the story's landmark scenes and both Arthur outcomes.
  return [baseScenes[1], baseScenes[2], baseScenes[3], ...Object.values(branchScenes), baseScenes[5], baseScenes[6], baseScenes[7]];
}

function masteryFor(chapter) {
  const catalog = sceneCatalog(chapter);
  const unlocked = new Set(saveData.unlockedScenes?.[chapter] || []);
  const count = catalog.filter((scene) => unlocked.has(sceneKey(chapter, scene))).length;
  return { count, total: catalog.length, percent: catalog.length ? Math.round((count / catalog.length) * 100) : 0 };
}

function renderMemoryScenes(chapter) {
  selectedMemoryChapter = chapter;
  const chapterScenes = sceneCatalog(chapter);
  const unlocked = new Set(saveData.unlockedScenes?.[chapter] || []);
  const progress = masteryFor(chapter);
  const isLockedChapter = chapter === "chapter-1-preview" && !saveData.completedChapters.includes("prolog-1");
  const title = chapter === "prolog-1" ? "The Price for a Savior" : "Iblis Terlemah di Akademi Perdamaian";
  byId("memory-scene-title").textContent = title;
  byId("memory-scene-mastery").textContent = `${progress.percent}%`;
  byId("memory-scene-mastery-bar").style.width = `${progress.percent}%`;
  const list = byId("scene-list");
  list.replaceChildren();
  chapterScenes.forEach((scene, index) => {
    const key = sceneKey(chapter, scene);
    const isUnlocked = unlocked.has(key) && !isLockedChapter;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "scene-entry";
    button.disabled = !isUnlocked;
    button.setAttribute("aria-label", isUnlocked ? `Buka adegan ${scene.title}` : "Adegan belum dibuka");
    button.innerHTML = `<span class="scene-entry-number">${String(index + 1).padStart(2, "0")}</span><span class="scene-entry-name">${isUnlocked ? scene.title : "......"}</span><span class="scene-entry-state">${isUnlocked ? "TERBUKA" : "TERKUNCI"}</span>`;
    if (isUnlocked) button.addEventListener("click", (event) => startChapter(chapter, event, false, false, key));
    list.append(button);
  });
  byId("memory-chapters").hidden = true;
  byId("memory-scenes").hidden = false;
}

function setHomeView(view) {
  Object.entries(homePanels).forEach(([name, panel]) => {
    panel.hidden = name !== view;
  });
  document.querySelectorAll(".home-nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.homeAction === view);
  });
  if (view === "memory") {
    byId("memory-chapters").hidden = false;
    byId("memory-scenes").hidden = true;
  }
}

function updateChapterStatus() {
  const completed = saveData.completedChapters.includes("prolog-1");
  byId("prolog-status").textContent = completed ? "SELESAI · PUTAR ULANG" : "BELUM DIMULAI";
  const previewComplete = saveData.completedChapters.includes("chapter-1-preview");
  byId("chapter1-status").textContent = !completed
    ? "TERKUNCI · SELESAIKAN PROLOG"
    : previewComplete
    ? "PRATINJAU SELESAI · PUTAR ULANG"
    : "PRATINJAU TERSEDIA";
  const prologMastery = masteryFor("prolog-1").percent;
  const chapter1Mastery = masteryFor("chapter-1-preview").percent;
  byId("prolog-mastery").textContent = `${prologMastery}%`;
  byId("prolog-mastery-bar").style.width = `${prologMastery}%`;
  byId("chapter1-mastery").textContent = `${chapter1Mastery}%`;
  byId("chapter1-mastery-bar").style.width = `${chapter1Mastery}%`;
  const continueButton = byId("continue-button");
  continueButton.disabled = !saveData.hasPlayed;
  continueButton.setAttribute("aria-label", saveData.hasPlayed ? "Lanjutkan dari autosave" : "Lanjutkan belum tersedia");
}

function applyAtmosphereSetting() {
  novel.classList.toggle("no-atmosphere", !saveData.atmosphere);
  byId("atmosphere-toggle").checked = saveData.atmosphere;
}

function startChapter(chapter, event, resume = false, newGame = false, startSceneKey = null) {
  event?.stopPropagation();
  if (!novel.classList.contains("home")) return;
  if (chapter === "chapter-1-preview" && !saveData.completedChapters.includes("prolog-1")) return;
  if (newGame) {
    const atmosphere = saveData.atmosphere;
    saveData = {
      completedChapters: [], atmosphere, hasPlayed: false,
      currentChapter: "prolog-1", sceneIndex: 0, lineIndex: 0,
      branchChoice: null, chapter1Choice: null, chapter1BondChoice: null,
      syncRate: 0, bondLevels: { akihiro: 0, reina: 0, luna: 0 }, humanityArchive: 0,
      unlockedScenes: { "prolog-1": [], "chapter-1-preview": [] },
      timelineVersion: 3,
    };
  }
  activeChapter = resume ? (saveData.currentChapter || "prolog-1") : chapter;
  if (startSceneKey && !resume) {
    const selectedScene = sceneCatalog(activeChapter).find((scene) => sceneKey(activeChapter, scene) === startSceneKey);
    if (activeChapter === "prolog-1") {
      const selectedBranch = Object.entries(branchScenes).find(([, scene]) => scene === selectedScene);
      if (selectedBranch) saveData.branchChoice = selectedBranch[0];
    } else {
      const selectedRoute = Object.entries(chapter1Routes).find(([, scene]) => scene === selectedScene);
      if (selectedRoute) saveData.chapter1Choice = selectedRoute[0];
    }
  }
  if (!resume && !startSceneKey) {
    if (activeChapter === "prolog-1") saveData.branchChoice = null;
    if (activeChapter === "chapter-1-preview") saveData.chapter1Choice = null;
  }
  rebuildTimeline(activeChapter, saveData.branchChoice, saveData.chapter1Choice);
  sceneIndex = resume
    ? Math.min(saveData.sceneIndex || 0, scenes.length - 1)
    : startSceneKey
      ? Math.max(0, scenes.findIndex((scene) => sceneKey(activeChapter, scene) === startSceneKey))
      : 0;
  lineIndex = resume ? Math.min(saveData.lineIndex || 0, scenes[sceneIndex].lines.length - 1) : 0;
  saveData.hasPlayed = true;
  saveData.currentChapter = activeChapter;
  saveData.sceneIndex = sceneIndex;
  saveData.lineIndex = lineIndex;
  saveGame();
  updateChapterStatus();
  homeScreen.classList.add("leaving");
  const loading = byId("loading-screen");
  const track = loading.querySelector(".loading-track span");
  loading.hidden = false;
  loading.classList.add("active");
  byId("loading-label").firstChild.textContent = activeChapter === "prolog-1" ? "MEMUAT PROLOG" : "MEMUAT BAB 1";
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

function selectStoryChoice(choice, event) {
  event.stopPropagation();
  if (scenes[sceneIndex].lines[lineIndex][2] !== "choice") return;
  if (activeChapter === "prolog-1") {
    saveData.branchChoice = choice;
    rebuildTimeline(activeChapter, choice, saveData.chapter1Choice);
    sceneIndex = 4;
  } else {
    const previousChoice = saveData.chapter1BondChoice;
    if (previousChoice !== choice) {
      const change = (choice === "accept" ? 1 : 0) - (previousChoice === "accept" ? 1 : 0);
      for (const character of ["akihiro", "reina", "luna"]) {
        saveData.bondLevels[character] = Math.max(0, Math.min(100, (saveData.bondLevels[character] || 0) + change));
      }
    }
    saveData.chapter1Choice = choice;
    saveData.chapter1BondChoice = choice;
    rebuildTimeline(activeChapter, saveData.branchChoice, choice);
    sceneIndex = 2;
  }
  lineIndex = 0;
  saveData.hasPlayed = true;
  saveData.currentChapter = activeChapter;
  saveData.sceneIndex = sceneIndex;
  saveData.lineIndex = lineIndex;
  saveGame();
  render();
  updateChapterStatus();
}

function returnToHome() {
  const completedId = activeChapter;
  if (!saveData.completedChapters.includes(completedId)) saveData.completedChapters.push(completedId);
  saveData.currentChapter = completedId;
  saveData.hasPlayed = true;
  saveGame();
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

byId("chapter-prolog-button").addEventListener("click", (event) => {
  event.stopPropagation();
  renderMemoryScenes("prolog-1");
});
byId("chapter1-button").addEventListener("click", (event) => {
  event.stopPropagation();
  renderMemoryScenes("chapter-1-preview");
});
byId("memory-back").addEventListener("click", (event) => {
  event.stopPropagation();
  byId("memory-scenes").hidden = true;
  byId("memory-chapters").hidden = false;
});
byId("choice-option-a").addEventListener("click", (event) => selectStoryChoice(activeChapter === "prolog-1" ? "help" : "accept", event));
byId("choice-option-b").addEventListener("click", (event) => selectStoryChoice(activeChapter === "prolog-1" ? "attack" : "distance", event));
byId("home-mark").addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  setHomeView("home");
});
document.querySelectorAll(".home-nav-item").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.stopPropagation();
    const action = item.dataset.homeAction;
    if (action === "new") startChapter("prolog-1", event, false, true);
    else if (action === "continue") startChapter(saveData.currentChapter || "prolog-1", event, true);
    else if (action === "quit") quitGame();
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
preloadGameImages();

function quitGame() {
  try { window.close(); } catch { /* Browsers may block closing a tab they did not open. */ }
  window.setTimeout(() => {
    if (window.closed) return;
    byId("home-screen").hidden = true;
    byId("loading-screen").hidden = true;
    byId("quit-screen").hidden = false;
  }, 100);
}

function preloadGameImages() {
  const imagePaths = new Set(Array.from(document.images, (image) => image.getAttribute("src")).filter(Boolean));
  for (const chapterScenes of [baseScenes, Object.values(branchScenes), chapter1Scenes, Object.values(chapter1Routes)]) {
    for (const scene of chapterScenes) {
      if (scene.image) imagePaths.add(scene.image);
      for (const imagePath of scene.imagesByLine || []) if (imagePath) imagePaths.add(imagePath);
    }
  }
  const paths = [...imagePaths];
  const loading = byId("loading-screen");
  const count = byId("loading-count");
  const track = loading.querySelector(".loading-track span");
  let finished = 0;
  count.textContent = `0/${paths.length}`;
  track.style.transform = "scaleX(0)";
  track.style.animation = "none";
  const tasks = paths.map((path) => new Promise((resolve) => {
    const image = new Image();
    let settled = false;
    const complete = () => {
      if (settled) return;
      settled = true;
      finished += 1;
      count.textContent = `${finished}/${paths.length}`;
      track.style.transform = `scaleX(${finished / Math.max(paths.length, 1)})`;
      resolve();
    };
    image.onload = () => {
      if (typeof image.decode === "function") image.decode().catch(() => {}).finally(complete);
      else complete();
    };
    image.onerror = complete;
    image.src = path;
    if (image.complete && image.naturalWidth > 0) complete();
  }));
  Promise.all(tasks).then(() => window.setTimeout(() => {
    loading.classList.remove("active");
    loading.hidden = true;
  }, 300));
}
