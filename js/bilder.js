const choices = document.getElementById('choices');
const gallery = document.getElementById('gallery');

choices.querySelectorAll('button').forEach(card => {
  card.addEventListener('click', () => {
    const previous = choices.querySelector('[aria-expanded="true"]');
    gallery.replaceChildren();

    if (previous) {
      previous.setAttribute('aria-expanded', 'false');
      previous.querySelector('span').textContent = 'Fotos anzeigen ↓';
      if (previous === card) return;
    }

    const album = document.getElementById(card.dataset.album).content.cloneNode(true);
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
      choices.scrollIntoView({ block: 'center' });
    });

    card.setAttribute('aria-expanded', 'true');
    card.querySelector('span').textContent = 'Galerie schließen ↑';
    gallery.append(album);
    gallery.scrollIntoView();
  });
});
