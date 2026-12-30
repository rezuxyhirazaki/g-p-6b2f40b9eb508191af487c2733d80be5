(() => {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  let context;
  let master;
  let noiseBuffer;
  let ambience = null;
  let masterVolume = 0.65;

  function unlock() {
    if (!AudioContextClass) return null;
    if (!context) {
      context = new AudioContextClass();
      master = context.createGain();
      master.gain.value = masterVolume;
      master.connect(context.destination);
      noiseBuffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
      const channel = noiseBuffer.getChannelData(0);
      for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1;
    }
    if (context.state === "suspended") context.resume().catch(() => {});
    return context;
  }

  function envelope(gain, start, peak, duration) {
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  }

  function playTone(from, to, duration, type = "sine", peak = 0.09) {
    const audio = unlock();
    if (!audio) return;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, audio.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(to, 20), audio.currentTime + duration);
    envelope(gain, audio.currentTime, peak, duration);
    oscillator.connect(gain).connect(master);
    oscillator.start();
    oscillator.stop(audio.currentTime + duration + 0.03);
  }

  function playNoise(duration, peak, lowpass, highpass = 30) {
    const audio = unlock();
    if (!audio) return;
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const high = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = noiseBuffer;
    filter.type = "lowpass";
    filter.frequency.value = lowpass;
    high.type = "highpass";
    high.frequency.value = highpass;
    envelope(gain, audio.currentTime, peak, duration);
    source.connect(high).connect(filter).connect(gain).connect(master);
    source.start();
    source.stop(audio.currentTime + duration + 0.03);
  }

  function playUi() {
    playTone(760, 480, 0.075, "sine", 0.09);
  }

  function playChoice() {
    playTone(510, 360, 0.12, "triangle", 0.12);
  }

  function playTransition() {
    playNoise(0.62, 0.11, 1050, 90);
  }

  function playDoor() {
    playNoise(0.42, 0.25, 720, 38);
    playTone(118, 43, 0.48, "triangle", 0.21);
  }

  function stopAmbience() {
    if (!ambience) return;
    const previous = ambience;
    const now = context.currentTime;
    previous.gain.gain.cancelScheduledValues(now);
    previous.gain.gain.setValueAtTime(previous.gain.gain.value, now);
    previous.gain.gain.linearRampToValueAtTime(0.0001, now + 0.9);
    window.setTimeout(() => {
      try { previous.source.stop(); } catch { /* Already stopped. */ }
      previous.oscillators.forEach((oscillator) => {
        try { oscillator.stop(); } catch { /* Already stopped. */ }
      });
    }, 1000);
    ambience = null;
  }

  function setAmbience(kind) {
    const audio = unlock();
    if (!audio || ambience?.kind === kind) return;
    stopAmbience();

    const profiles = {
      menu: { cutoff: 320, level: 0.018, drone: 48 },
      war: { cutoff: 190, level: 0.036, drone: 39 },
      house: { cutoff: 430, level: 0.017, drone: 56 },
      facility: { cutoff: 260, level: 0.021, drone: 63 },
      calm: { cutoff: 520, level: 0.012, drone: 52 },
    };
    const profile = profiles[kind] || profiles.calm;
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    const droneGain = audio.createGain();
    const drone = audio.createOscillator();
    source.buffer = noiseBuffer;
    source.loop = true;
    filter.type = "lowpass";
    filter.frequency.value = profile.cutoff;
    gain.gain.setValueAtTime(0.0001, audio.currentTime);
    gain.gain.linearRampToValueAtTime(profile.level, audio.currentTime + 1.1);
    drone.type = "sine";
    drone.frequency.value = profile.drone;
    droneGain.gain.value = profile.level * 0.42;
    source.connect(filter).connect(gain).connect(master);
    drone.connect(droneGain).connect(master);
    source.start();
    drone.start();
    ambience = { kind, source, gain, oscillators: [drone] };
  }

  function setVolume(value) {
    masterVolume = Math.max(0, Math.min(1, Number(value) || 0));
    if (!context || !master) return;
    master.gain.setTargetAtTime(masterVolume, context.currentTime, 0.045);
  }

  window.AshenSound = { unlock, playUi, playChoice, playTransition, playDoor, setAmbience, setVolume };
})();
