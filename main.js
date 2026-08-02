const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const locationMap = document.querySelector('#locations .map-card iframe');
const locationMapLink = document.querySelector('#location-map-link');
const locationCards = document.querySelectorAll('#locations .location-cards article[data-map-query]');

if (locationMap && locationMapLink && locationCards.length) {
  const selectLocation = (selectedCard) => {
    const query = selectedCard.dataset.mapQuery;
    const name = selectedCard.dataset.locationName;
    const encodedQuery = encodeURIComponent(query);

    locationMap.src = `https://www.google.com/maps?q=${encodedQuery}&z=15&output=embed`;
    locationMap.title = `${name} map`;
    locationMapLink.href = `https://www.google.com/maps?q=${encodedQuery}`;

    locationCards.forEach((card) => {
      const isSelected = card === selectedCard;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
    });
  };

  locationCards.forEach((card) => {
    card.addEventListener('click', () => selectLocation(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectLocation(card);
      }
    });
  });
}
