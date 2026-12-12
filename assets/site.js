// The HTML contains all portfolio content. These small controls are optional.
function enableControls() {
  const diagram = document.querySelector('.machine');
  const button = document.querySelector('.explode');
  if (button && diagram) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const apart = diagram.classList.toggle('apart');
      button.setAttribute('aria-pressed',String(apart));
      button.querySelector('span').textContent = apart ? 'Reassemble' : 'Exploded view';
    });
  }

  const copy = document.querySelector('.copy');
  if (!copy) return;
  copy.hidden = false;
  const address = document.querySelector('.address a');
  const feedback = document.querySelector('.feedback');
  let reset;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      feedback.textContent = 'Email address copied';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch {}
      feedback.textContent = ok ? 'Email address copied' : 'Address selected. Use Copy to save it.';
      if (ok) selection.removeAllRanges();
    }
    reset = setTimeout(() => { feedback.textContent = ''; }, 3500);
  });
}
enableControls();
