(() => {
  // The game page owns the soundtrack while the safe is displayed in an iframe.
  if (window.self !== window.top) return;
  const music = new Audio('./sombra.wav?v=2');
  music.loop = true;
  music.volume = 0.50;
  music.preload = 'auto';
  let restored = false; let callPlaying = false;
  function restorePosition() {
    if (restored || !Number.isFinite(music.duration)) return;
    restored = true;
    try {
      const started = Number(sessionStorage.getItem('casa-sombra-start'));
      if (started) music.currentTime = ((Date.now() - started) / 1000) % music.duration;
      else sessionStorage.setItem('casa-sombra-start', String(Date.now()));
    } catch {}
  }
  function start() {
    if (callPlaying) return;
    restorePosition();
    const playing = music.play();
    if (playing) playing.catch(() => {});
  }
  music.addEventListener('loadedmetadata', restorePosition, {once:true});
  document.addEventListener('pointerdown', start, {passive:true});
  document.addEventListener('keydown', start);
  window.addEventListener('call-started', () => { callPlaying=true; music.pause(); });
  window.addEventListener('call-ended', () => { callPlaying=false; start(); });
  start();
})();
