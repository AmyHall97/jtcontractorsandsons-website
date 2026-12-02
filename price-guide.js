// Page 2 (price-guide.html) behaviour.
// The calendar section (#calendar) is ALWAYS visible. Card buttons only scroll to it
// (via their href="#calendar") and remember which tier was picked.

const selectedEl = document.getElementById('selected-tier');

function showTier(tier) {
  if (!selectedEl || !tier) return;
  selectedEl.textContent = 'You picked: ' + tier + '. Choose a time below.';
  selectedEl.classList.add('is-visible');
}

document.querySelectorAll('.js-tier').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tier = btn.getAttribute('data-tier');
    try { sessionStorage.setItem('jt_selected_tier', tier); } catch (e) { /* storage unavailable */ }
    showTier(tier);
    // TODO: pass selected tier into the GHL calendar embed hidden field
    // (e.g. add a custom field in GHL and append ?selected_tier=... to the
    // calendar iframe src) once the field exists in GoHighLevel.
  });
});

try {
  const saved = sessionStorage.getItem('jt_selected_tier');
  if (saved) showTier(saved);
} catch (e) { /* storage unavailable */ }

// Footer year
document.querySelectorAll('.js-year').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
