const { baseScenes, branchScenes, chapter1Scenes, chapter1Routes } = window.AshenSceneData;
const { loadSaveData, persistSaveData } = window.AshenSaveData;
const { preloadGameImages } = window.AshenAssetLoader;
const { start: startMusic, setEnabled: setMusicEnabled, setVolume: setMusicVolume } = window.AshenMusic;
const { unlock: unlockSounds, playUi, playChoice, playTransition, playDoor, setAmbience, setVolume: setSfxVolume } = window.AshenSound;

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
let lastAudioScene = "";
const byId = (id) => document.getElementById(id);
const novel = byId("novel");
let saveData = loadSaveData();
function saveGame() { persistSaveData(saveData); }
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
    const isArthurChoice = activeChapter === "prolog-1";
    byId("choice-prompt").hidden = isArthurChoice;
    byId("choice-kicker").hidden = isArthurChoice;
    byId("choice-prompt").textContent = text;
    byId("choice-kicker").textContent = isArthurChoice ? "PILIHAN ARTHUR" : "PILIHAN LUCIEN";
    byId("choice-option-a").textContent = activeChapter === "prolog-1" ? "Menolong Clara" : "Menerima ajakan mereka";
    byId("choice-option-b").textContent = activeChapter === "prolog-1" ? "Menghajar para tentara" : "Menjaga jarak untuk saat ini";
  }
  novel.classList.toggle("ending", isEnding);
  byId("ending-text").classList.toggle("active", isEnding);

  const inHome = novel.classList.contains("home");
  const sceneImage = scene.imagesByLine ? scene.imagesByLine[lineIndex] : scene.image;
  const audioSceneToken = inHome ? "home" : `${activeChapter}:${sceneIndex}`;
  if (audioSceneToken !== lastAudioScene) {
    lastAudioScene = audioSceneToken;
    if (!inHome) {
      const sceneTitle = scene.title;
      if (activeChapter === "chapter-1-preview" || sceneTitle === "Dua Ratus Tahun Kemudian") setAmbience("calm");
      else if (["Abu di atas Aethelgard", "Dibawa ke dalam gelap"].includes(sceneTitle)) setAmbience("war");
      else if (["Proyek The Savior", "Subjek terakhir", "Harga seorang penyelamat"].includes(sceneTitle)) setAmbience("facility");
      else setAmbience("house");
      if (activeChapter === "prolog-1" && sceneTitle === "Malam pengambilan") playDoor();
    }
  }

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
    byId("scene-art").style.backgroundImage = 'url("assets/illustrations/malam-pengambilan.png")';
    byId("scene-art").style.backgroundColor = "#22232b";
  } else if (sceneImage) {
    byId("scene-art").style.backgroundImage = `url("${sceneImage}")`;
    byId("scene-art").style.backgroundColor = "#22232b";
  } else if (sceneIndex === 0) {
    byId("scene-art").style.backgroundImage = 'url("assets/illustrations/benteng-aethelgard.png")';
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
  playTransition();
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
    if (isUnlocked) button.addEventListener("click", (event) => { playUi(); startChapter(chapter, event, false, false, key); });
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
  byId("music-toggle").checked = saveData.musicEnabled !== false;
  setMusicEnabled(saveData.musicEnabled !== false);
  const musicVolume = Math.max(0, Math.min(100, Number(saveData.musicVolume ?? 28)));
  byId("music-volume").value = musicVolume;
  byId("music-volume-value").textContent = `${musicVolume}%`;
  setMusicVolume(musicVolume / 100);
  const sfxVolume = Math.max(0, Math.min(100, Number(saveData.sfxVolume ?? 65)));
  byId("sfx-volume").value = sfxVolume;
  byId("sfx-volume-value").textContent = `${sfxVolume}%`;
  setSfxVolume(sfxVolume / 100);
}

function startChapter(chapter, event, resume = false, newGame = false, startSceneKey = null) {
  event?.stopPropagation();
  if (!novel.classList.contains("home")) return;
  startMusic();
  if (chapter === "chapter-1-preview" && !saveData.completedChapters.includes("prolog-1")) return;
  if (newGame) {
    const atmosphere = saveData.atmosphere;
    const musicEnabled = saveData.musicEnabled !== false;
    const musicVolume = Number(saveData.musicVolume ?? 28);
    const sfxVolume = Number(saveData.sfxVolume ?? 65);
    saveData = {
      completedChapters: [], atmosphere, musicEnabled, musicVolume, sfxVolume, hasPlayed: false,
      currentChapter: "prolog-1", sceneIndex: 0, lineIndex: 0,
      branchChoice: null, chapter1Choice: null, chapter1BondChoice: null,
      syncRate: 0, bondLevels: { akihiro: 0, reina: 0, luna: 0 }, humanityArchive: 0,
      unlockedScenes: { "prolog-1": [], "chapter-1-preview": [] },
      timelineVersion: 3,
    };
  }
  unlockSounds();
  playTransition();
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
    setAmbience("menu");
    fade.classList.remove("active");
  }, 620);
}

byId("chapter-prolog-button").addEventListener("click", (event) => {
  event.stopPropagation();
  playUi();
  renderMemoryScenes("prolog-1");
});
byId("chapter1-button").addEventListener("click", (event) => {
  event.stopPropagation();
  playUi();
  renderMemoryScenes("chapter-1-preview");
});
byId("memory-back").addEventListener("click", (event) => {
  event.stopPropagation();
  playUi();
  byId("memory-scenes").hidden = true;
  byId("memory-chapters").hidden = false;
});
byId("choice-option-a").addEventListener("click", (event) => { playChoice(); selectStoryChoice(activeChapter === "prolog-1" ? "help" : "accept", event); });
byId("choice-option-b").addEventListener("click", (event) => { playChoice(); selectStoryChoice(activeChapter === "prolog-1" ? "attack" : "distance", event); });
byId("home-mark").addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  playUi();
  setHomeView("home");
});
document.querySelectorAll(".home-nav-item").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.stopPropagation();
    unlockSounds();
    playUi();
    setAmbience("menu");
    startMusic();
    const action = item.dataset.homeAction;
    if (action === "new") startChapter("prolog-1", event, false, true);
    else if (action === "continue") startChapter(saveData.currentChapter || "prolog-1", event, true);
    else if (action === "quit") quitGame();
    else setHomeView(action);
  });
});
byId("atmosphere-toggle").addEventListener("change", (event) => {
  playUi();
  saveData.atmosphere = event.currentTarget.checked;
  saveGame();
  applyAtmosphereSetting();
});
byId("music-toggle").addEventListener("change", (event) => {
  playUi();
  saveData.musicEnabled = event.currentTarget.checked;
  saveGame();
  setMusicEnabled(saveData.musicEnabled, saveData.musicEnabled);
});
byId("music-volume").addEventListener("input", (event) => {
  saveData.musicVolume = Number(event.currentTarget.value);
  byId("music-volume-value").textContent = `${saveData.musicVolume}%`;
  setMusicVolume(saveData.musicVolume / 100);
  saveGame();
});
byId("sfx-volume").addEventListener("input", (event) => {
  saveData.sfxVolume = Number(event.currentTarget.value);
  byId("sfx-volume-value").textContent = `${saveData.sfxVolume}%`;
  setSfxVolume(saveData.sfxVolume / 100);
  saveGame();
});

novel.addEventListener("click", () => {
  if (!novel.classList.contains("home")) {
    startMusic();
    next();
  }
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
const loadingTrack = byId("loading-screen").querySelector(".loading-track span");
loadingTrack.style.animation = "none";
loadingTrack.style.transform = "scaleX(0)";
preloadGameImages([baseScenes, Object.values(branchScenes), chapter1Scenes, Object.values(chapter1Routes)], (loaded, total, imageName, succeeded) => {
  const percent = Math.round((loaded / Math.max(total, 1)) * 100);
  byId("loading-percent").textContent = `${percent}%`;
  byId("loading-detail").textContent = imageName
    ? `${loaded} dari ${total} ilustrasi siap · ${succeeded ? "siap" : "gagal dimuat"}: ${imageName}`
    : `Menyiapkan ${total} ilustrasi`;
  loadingTrack.style.transform = `scaleX(${loaded / Math.max(total, 1)})`;
}).then(() => window.setTimeout(() => {
  byId("loading-screen").classList.remove("active");
  byId("loading-screen").hidden = true;
}, 300));

function quitGame() {
  try { window.close(); } catch { /* Browsers may block closing a tab they did not open. */ }
  window.setTimeout(() => {
    if (window.closed) return;
    byId("home-screen").hidden = true;
    byId("loading-screen").hidden = true;
    byId("quit-screen").hidden = false;
  }, 100);
}

