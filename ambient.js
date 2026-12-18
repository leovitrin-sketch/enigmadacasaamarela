(() => {
  // The game page owns the soundtrack while the safe is displayed in an iframe.
  if (window.self !== window.top) return;
  const music = new Audio('./bonnies-lullaby.mp3');
  music.loop = true;
  music.volume = 0.30;
  music.preload = 'auto';
  let restored = false;
  function restorePosition() {
    if (restored || !Number.isFinite(music.duration)) return;
    restored = true;
    try {
      const started = Number(sessionStorage.getItem('casa-bonnie-start'));
      if (started) music.currentTime = ((Date.now() - started) / 1000) % music.duration;
      else sessionStorage.setItem('casa-bonnie-start', String(Date.now()));
    } catch {}
  }
  function start() {
    restorePosition();
    const playing = music.play();
    if (playing) playing.catch(() => {});
  }
  music.addEventListener('loadedmetadata', restorePosition, {once:true});
  document.addEventListener('pointerdown', start, {passive:true});
  document.addEventListener('keydown', start);
  start();
})();
