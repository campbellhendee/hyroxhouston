// ---------- WAITLIST COUNTER ----------
// Pulls the real submission count from Netlify's public form API.
// Site ID gets injected after first Netlify deploy (see README).
const SITE_ID = window.NETLIFY_SITE_ID || null;
const GOAL = 1000;
const BASELINE = 0; // bump this if you want to seed the counter (e.g. friends/family presignups)

async function loadCounter() {
  const numEl = document.getElementById('counter-num');
  const fillEl = document.getElementById('counter-fill');
  let count = BASELINE;

  if (SITE_ID) {
    try {
      const r = await fetch(`https://api.netlify.com/api/v1/sites/${SITE_ID}/submissions?per_page=1`);
      const total = r.headers.get('x-total-count');
      if (total) count = BASELINE + parseInt(total, 10);
    } catch (e) {
      // silent — counter just stays at baseline
    }
  }

  animateCount(numEl, count);
  requestAnimationFrame(() => {
    fillEl.style.width = Math.min(100, (count / GOAL) * 100) + '%';
  });
}

function animateCount(el, target) {
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(tick);
}

loadCounter();

// ---------- FORM SUBMIT (AJAX so we don't leave the page) ----------
const form = document.getElementById('signup-form');
const success = document.getElementById('form-success');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const body = new URLSearchParams(data).toString();

  try {
    const r = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    if (!r.ok) throw new Error('submit failed');
    form.hidden = true;
    success.hidden = false;
    // refresh counter after successful signup
    setTimeout(loadCounter, 600);
  } catch (err) {
    alert('Something went wrong. Please try again or email hello@hyroxhouston.com');
  }
});
