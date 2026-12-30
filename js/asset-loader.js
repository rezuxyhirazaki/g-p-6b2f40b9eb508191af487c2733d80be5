(() => {
function preloadGameImages(sceneCollections, onProgress = () => {}) {
  const imagePaths = new Set(Array.from(document.images, (image) => image.getAttribute("src")).filter(Boolean));
  for (const scenes of sceneCollections) {
    for (const scene of scenes) {
      if (scene.image) imagePaths.add(scene.image);
      for (const imagePath of scene.imagesByLine || []) if (imagePath) imagePaths.add(imagePath);
    }
  }

  const paths = [...imagePaths];
  let finished = 0;
  onProgress(finished, paths.length, "", true);
  const tasks = paths.map((path) => new Promise((resolve) => {
    const image = new Image();
    let settled = false;
    const complete = (loadedSuccessfully) => {
      if (settled) return;
      settled = true;
      finished += 1;
      onProgress(finished, paths.length, path.split(/[\\/]/).pop(), loadedSuccessfully);
      resolve();
    };
    image.onload = () => {
      if (typeof image.decode === "function") image.decode().catch(() => {}).finally(() => complete(true));
      else complete(true);
    };
    image.onerror = () => complete(false);
    image.src = path;
    if (image.complete && image.naturalWidth > 0) complete(true);
  }));
  return Promise.all(tasks);
}

window.AshenAssetLoader = { preloadGameImages };
})();
