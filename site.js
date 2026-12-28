document.documentElement.classList.add('js');

// Closing band: the hero flies in once when the band comes into view
const closing = document.querySelector('.closing');
if (closing) {
  if ('IntersectionObserver' in window) {
    const watcher = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        closing.classList.add('seen');
        watcher.disconnect();
      }
    }, { threshold: 0.35 });
    watcher.observe(closing);
  } else {
    closing.classList.add('seen');
  }
}

// Home: tap junk to send it flying and build a list
const junk = document.querySelector('.junk');
if (junk) {
  const empty = document.querySelector('[data-list-empty]');
  const filled = document.querySelector('[data-list-filled]');
  const names = document.querySelector('[data-list-names]');
  const send = document.querySelector('[data-list-send]');

  junk.addEventListener('click', (event) => {
    const item = event.target.closest('button');
    if (!item) return;
    const leaving = item.getAttribute('aria-pressed') !== 'true';
    item.setAttribute('aria-pressed', String(leaving));
    item.classList.toggle('dropped', !leaving);

    const list = [...junk.querySelectorAll('[aria-pressed="true"] .name')]
      .map((name) => name.textContent.trim()).join(', ');
    names.textContent = list;
    empty.hidden = Boolean(list);
    filled.hidden = !list;
    send.href = list ? 'contact.html?items=' + encodeURIComponent(list) + '#message' : 'contact.html#message';
  });
}

// Gallery: pull the tarp off the after photo
document.querySelectorAll('.job').forEach((job) => {
  const button = job.querySelector('.pull');
  const cover = job.querySelector('.cover');
  if (!button || !cover) return;
  const toggle = () => {
    const pulled = job.classList.toggle('pulled');
    button.querySelector('[data-on]').hidden = pulled;
    button.querySelector('[data-off]').hidden = !pulled;
  };
  button.addEventListener('click', toggle);
  cover.addEventListener('click', toggle);
});

// Contact: turn the form into a text message
const form = document.querySelector('#message');
if (form) {
  const items = new URLSearchParams(location.search).get('items');
  if (items) form.elements.body.value = items;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const lines = [...form.querySelectorAll('[data-line]')]
      .filter((field) => field.value.trim())
      .map((field) => field.dataset.line + ': ' + field.value.trim());
    const text = lines.join('\n');
    const ready = document.querySelector('.ready');
    ready.hidden = false;
    ready.querySelector('textarea').value = text;
    location.href = form.getAttribute('action') + '?&body=' + encodeURIComponent(text);
  });
}
