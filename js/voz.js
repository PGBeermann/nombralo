/* Voz: dictado (SpeechRecognition), lectura (speechSynthesis) y tonos. Todo es opcional. */
const Voz = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const LANGS = ['es-PA', 'es-MX', 'es-ES']; let li = 0, rec = null, ac = null;
  const ERR = {
    'not-allowed':'El micrófono está bloqueado o no está disponible aquí. Permítelo en el navegador o responde escribiendo.',
    'service-not-allowed':'Este navegador no permite el dictado. Responde escribiendo o usa el micrófono de tu teclado.',
    'audio-capture':'No se encontró un micrófono.', 'no-speech':'No escuché nada. Toca el micrófono y habla cerca del teléfono.',
    network:'El dictado necesita internet. Puedes responder escribiendo.'
  };
  function escuchar({ parcial, final, error, fin }) {
    if (!SR) { error('Este navegador no reconoce voz. Usa Chrome o Safari, o el micrófono de tu teclado.'); fin(); return; }
    callar(); const r = rec = new SR(); r.lang = LANGS[li]; r.interimResults = true; r.maxAlternatives = 6;
    let listo = false, otra = false;
    r.onresult = e => { const u = e.results[e.results.length - 1], alt = [...u].map(a => a.transcript.trim());
      if (u.isFinal) { listo = true; final(alt.filter(Boolean)); } else if (!listo) parcial(alt[0]); };
    r.onerror = e => { if (e.error === 'language-not-supported' && li < LANGS.length - 1) { li++; otra = true; } else if (e.error !== 'aborted') { listo = true; error(ERR[e.error] || 'No se pudo usar el dictado. Inténtalo de nuevo.'); } };
    r.onend = () => { if (rec === r) rec = null; if (otra) return escuchar({ parcial, final, error, fin }); fin(); };
    try { r.start(); } catch { error('No se pudo iniciar el micrófono.'); rec = null; fin(); }
  }
  const parar = () => { try { rec?.stop(); } catch {} };
  const cancelar = () => { const r = rec; rec = null; if (r) { r.onresult = r.onerror = r.onend = null; try { r.abort(); } catch {} } };
  const S = window.speechSynthesis;
  function callar() { try { S?.cancel(); } catch {} }
  function decir(t) {
    if (!S) return false; callar();
    const u = new SpeechSynthesisUtterance(hablado(t)), v = S.getVoices().filter(v => /^es/i.test(v.lang));
    const x = v.find(v => /es[-_](PA|419|MX|US|CO|CR)/i.test(v.lang)) || v[0]; if (x) u.voice = x; u.lang = x?.lang || 'es-MX'; u.rate = .95;
    S.speak(u); return true;
  }
  function tono(ok) {
    try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.();
      (ok ? [660, 880] : [240, 190]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .11; o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.14, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); });
    } catch {}
  }
  return { hay:!!SR, escuchar, parar, cancelar, activo:() => !!rec, decir, callar, tono };
})();
