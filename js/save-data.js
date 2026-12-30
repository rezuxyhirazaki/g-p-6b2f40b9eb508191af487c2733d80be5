(() => {
const SAVE_KEY = "the-price-for-a-savior-save-v3";
const PREVIOUS_SAVE_KEYS = ["the-price-for-a-savior-save-v2", "the-price-for-a-savior-save-v1"];

function defaultSaveData() {
  return {
    completedChapters: [], atmosphere: true, musicEnabled: true, musicVolume: 28, sfxVolume: 65, hasPlayed: false,
    currentChapter: "prolog-1", sceneIndex: 0, lineIndex: 0,
    branchChoice: null, chapter1Choice: null, chapter1BondChoice: null,
    syncRate: 0, bondLevels: { akihiro: 0, reina: 0, luna: 0 }, humanityArchive: 0,
    unlockedScenes: { "prolog-1": [], "chapter-1-preview": [] },
    timelineVersion: 3,
  };
}

function loadSaveData() {
  const saveData = defaultSaveData();
  try {
    const stored = JSON.parse(localStorage.getItem(SAVE_KEY) || PREVIOUS_SAVE_KEYS.map((key) => localStorage.getItem(key)).find(Boolean) || "null");
    if (!stored || !Array.isArray(stored.completedChapters)) return saveData;

    if (stored.timelineVersion === 3) Object.assign(saveData, stored);
    else {
      saveData.completedChapters = stored.completedChapters;
      saveData.atmosphere = stored.atmosphere ?? true;
      saveData.hasPlayed = Boolean(stored.hasPlayed || stored.completedChapters.includes("prolog-1"));
      saveData.branchChoice = stored.branchChoice || null;
    }
    saveData.hasPlayed = Boolean(stored.hasPlayed || stored.completedChapters.includes("prolog-1"));
  } catch {
    // Keep the default progress if browser storage is unavailable.
  }
  return saveData;
}

function persistSaveData(saveData) {
  try {
    saveData.timelineVersion = 3;
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch {
    // The current session remains playable without persistent browser storage.
  }
}

window.AshenSaveData = { loadSaveData, persistSaveData };
})();
