// Nothing is downloaded or played until the visitor asks for sound.
const button = document.querySelector('#sea-sound');
const status = document.querySelector('#sea-message');
const AudioEngine = window.AudioContext || window.webkitAudioContext;
if (AudioEngine) button.hidden = false;

let context, gain, track, suspendTimer;
let enabled = false;

async function prepare() {
  const response = await fetch(new URL('../assets/sea-at-night.mp3', import.meta.url));
  if (!response.ok) throw new Error('Sea ambience unavailable');
  const buffer = await context.decodeAudioData(await response.arrayBuffer());
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(gain);
  source.start();
}

function showState(value) {
  enabled = value;
  button.setAttribute('aria-pressed', String(value));
  button.title = value ? '바다 배경음 끄기' : '바다 배경음 켜기';
  button.querySelector('span').textContent = value ? 'ON' : 'OFF';
}

function fade(level, time) {
  const now = context.currentTime;
  const volume = gain.gain;
  const current = volume.value;
  volume.cancelScheduledValues(now);
  volume.setValueAtTime(current, now);
  volume.linearRampToValueAtTime(level, now + time);
}

async function play() {
  clearTimeout(suspendTimer);
  status.textContent = '';
  showState(true);
  try {
    if (!context) {
      context = new AudioEngine({latencyHint:'playback'});
      gain = context.createGain();
      gain.gain.value = 0;
      gain.connect(context.destination);
    }
    button.querySelector('span').textContent = '…';
    const resumed = context.resume();
    track ??= prepare().catch(error => { track = null; throw error; });
    await Promise.all([resumed, track]);
    if (!enabled || document.hidden) return;
    showState(true);
    fade(.64, 1.6);
  } catch {
    if (!enabled) return;
    showState(false);
    context?.suspend();
    status.textContent = '바다 소리를 재생하지 못했어. 다시 눌러 줘.';
  }
}

button.addEventListener('click', () => {
  if (!enabled) return play();
  showState(false);
  fade(0, .28);
  suspendTimer = setTimeout(() => context.suspend(), 340);
});

// Keep the same loop across in-page routes, pause in the background.
document.addEventListener('visibilitychange', () => {
  if (!context) return;
  if (document.hidden) {
    fade(0, 0);
    context.suspend();
  } else if (enabled) play();
});
