const years = document.getElementById('years');
const choices = document.getElementById('choices');
const gallery = document.getElementById('gallery');

function toggleCard(list, card, label) {
  const previous = list.querySelector('[aria-expanded="true"]');
  if (previous) {
    previous.setAttribute('aria-expanded', 'false');
    previous.querySelector('span').textContent = label + ' anzeigen ↓';
  }
  if (previous === card) return false;

  card.setAttribute('aria-expanded', 'true');
  card.querySelector('span').textContent = 'Schließen ↑';
  return true;
}

years.addEventListener('click', event => {
  const card = event.target.closest('button');
  if (!card) return;

  gallery.replaceChildren();
  choices.replaceChildren();
  if (!toggleCard(years, card, 'Galerien')) return;

  const year = document.getElementById(card.dataset.template);
  const heading = document.createElement('h4');
  heading.className = 'album-heading';
  heading.textContent = 'GALERIEN ' + card.querySelector('strong').textContent;
  choices.append(heading, year.content.cloneNode(true));
  heading.scrollIntoView();
});

choices.addEventListener('click', event => {
  const card = event.target.closest('button');
  if (!card) return;

  gallery.replaceChildren();
  if (!toggleCard(choices, card, 'Fotos')) return;

  const album = document.getElementById(card.dataset.template).content.cloneNode(true);
  album.querySelectorAll('img').forEach(photo => {
    const link = document.createElement('a');
    link.href = photo.getAttribute('src');
    link.target = '_blank';
    link.rel = 'noopener';
    photo.replaceWith(link);
    link.append(photo);
  });

  album.querySelector('button').addEventListener('click', () => {
    card.focus();
    card.scrollIntoView({ block: 'center' });
  });
  gallery.append(album);
  gallery.scrollIntoView();
});
