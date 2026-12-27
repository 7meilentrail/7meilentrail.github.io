// Load GPX Studio only when a visitor opens a map.
document.querySelectorAll("details iframe").forEach((map) => {
  map.closest("details").addEventListener("toggle", (event) => {
    if (event.target.open && !map.hasAttribute("src")) {
      map.src = map.dataset.url;
    }
  });
});
