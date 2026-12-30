(() => {
  const first = document.getElementById("background-music");
  const sourcePath = first.querySelector("source").src;
  const second = new Audio(sourcePath);
  const players = [first, second];
  let targetVolume = 0.28;
  const playbackRate = 0.92;
  const crossfadeSeconds = 4;
  players.forEach((player) => {
    player.loop = false;
    player.preload = "auto";
    player.volume = 0;
    player.playbackRate = playbackRate;
    player.preservesPitch = true;
  });
  let active = first;
  let standby = second;
  let enabled = true;
  let fading = false;
  let fadeFrame = 0;

  async function start() {
    if (!enabled || !active.paused) return;
    try {
      active.volume = targetVolume;
      await active.play();
    } catch {
      // Browser autoplay policy may defer playback until the next user gesture.
    }
  }

  function crossfadeIfNeeded(player) {
    if (!enabled || fading || player !== active || !Number.isFinite(player.duration)) return;
    const remainingSeconds = (player.duration - player.currentTime) / playbackRate;
    if (remainingSeconds > crossfadeSeconds) return;

    fading = true;
    const outgoing = active;
    const incoming = standby;
    incoming.currentTime = 0;
    incoming.volume = 0;
    incoming.play().then(() => {
      const beganAt = performance.now();
      const tick = (now) => {
        if (!enabled) return;
        const amount = Math.min((now - beganAt) / (crossfadeSeconds * 1000), 1);
        outgoing.volume = targetVolume * (1 - amount);
        incoming.volume = targetVolume * amount;
        if (amount < 1) {
          fadeFrame = requestAnimationFrame(tick);
          return;
        }
        outgoing.pause();
        outgoing.currentTime = 0;
        active = incoming;
        standby = outgoing;
        fading = false;
      };
      fadeFrame = requestAnimationFrame(tick);
    }).catch(() => {
      fading = false;
    });
  }

  players.forEach((player) => {
    player.addEventListener("timeupdate", () => crossfadeIfNeeded(player));
    player.addEventListener("ended", () => {
      if (player !== active || !enabled) return;
      player.currentTime = 0;
      player.volume = targetVolume;
      player.play().catch(() => {});
      fading = false;
    });
  });

  function setEnabled(value, startIfEnabled = false) {
    enabled = Boolean(value);
    if (!enabled) {
      cancelAnimationFrame(fadeFrame);
      players.forEach((player) => {
        player.pause();
        player.currentTime = 0;
        player.volume = 0;
      });
      active = first;
      standby = second;
      fading = false;
    }
    else if (startIfEnabled) start();
  }

  function setVolume(value) {
    targetVolume = Math.max(0, Math.min(1, Number(value) || 0));
    if (!fading) active.volume = targetVolume;
  }

  window.AshenMusic = { start, setEnabled, setVolume };
})();
