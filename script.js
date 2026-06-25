const eventDate = new Date('2026-07-04T19:30:00+05:30').getTime();
const countdownNodes = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds')
};

function pad(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(eventDate - now, 0);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownNodes.days.textContent = pad(days);
  countdownNodes.hours.textContent = pad(hours);
  countdownNodes.minutes.textContent = pad(minutes);
  countdownNodes.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const audio = document.getElementById('bhajanAudio');
const status = document.getElementById('soundStatus');

async function startBhajanAutomatically() {
  if (!audio) return;

  audio.volume = 0.72;

  try {
    await audio.play();
    if (status) status.textContent = 'Bhajan playing automatically';
  } catch (error) {
    if (status) status.textContent = 'Browser may require one tap to allow sound';
  }
}

window.addEventListener('load', startBhajanAutomatically);

// Fallback: if any browser blocks sound until interaction, first tap starts the bhajan automatically without showing a button.
document.addEventListener('pointerdown', () => {
  if (audio && audio.paused) {
    audio.play().catch(() => {});
  }
}, { once: true });
