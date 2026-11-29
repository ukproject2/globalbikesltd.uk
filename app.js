const bikes = [
  ['Honda PCX 125', 'Urban scooter'],
  ['Honda SH 125', 'Urban scooter'],
  ['Honda Vision', 'Compact city scooter'],
  ['Yamaha NMax', 'Sport-style city scooter'],
  ['Yamaha XMax', 'Maxi scooter'],
  ['Yamaha Tricity 125', 'Three-wheel scooter']
];
const fleet = document.querySelector('#fleet-grid');
const extendedFleet = document.querySelector('#extended-fleet-grid');
const bikeStyles = [
  ['Sports Bike', 'Sport', 'sports', 795, 'A faired motorcycle with a forward riding position and responsive handling.'],
  ['Naked Bike', 'Roadster', 'naked', 600, 'An upright road bike with minimal bodywork for everyday road riding.'],
  ['Adventure Bike', 'Adventure', 'adventure', 945, 'Tall seating and long-travel suspension suit mixed road conditions.'],
  ['Touring Bike', 'Touring', 'touring', 1050, 'A windscreen and luggage space make longer journeys more comfortable.'],
  ['Cruiser', 'Cruiser', 'cruiser', 650, 'A low seat and relaxed riding position suit taking the scenic route.'],
  ['Electric Motorcycle', 'Electric', 'electric', 95, 'Battery-powered riding with no exhaust. Ask about range and charging.'],
  ['Classic Motorcycle', 'Classic', 'classic', 875, 'Retro styling with a round headlight and an upright riding position.'],
  ['Dual-Sport Bike', 'Trail', 'trail', 500, 'A light road-and-trail style with an upright riding position.'],
  ['Commuter Motorcycle', 'Commuter', 'commuter', 175, 'A lightweight upright style for short trips and city commuting.']
];

function bikeCard({ bike, category, image, description, weeklyRate, offer, id }) {
  return `
  <article class="bike">
    <img src="${image}" alt="${bike}" width="270" height="194"${offer ? '' : ' loading="lazy"'}>
    <div class="bike-curtain" id="bike-details-${id}">
      <small aria-hidden="true">${category}</small>
      <strong aria-hidden="true">${bike}</strong>
      <span>${description}</span>
      ${offer ? '<span>Maintenance included · Insurance options</span>' : ''}
      <span class="curtain-rate" aria-hidden="true">${offer ? 'From' : 'Guide rate'} £${weeklyRate}/week</span>
    </div>
    <div class="bike-details"><small>${category}</small><h3>${bike}</h3>
    <small>${offer ? 'From' : 'Guide rate'}</small><span class="rate">£${weeklyRate}<span>/week</span></span>
    <a class="button" href="#enquiry" data-bike="${bike}" data-hire="Rental" aria-label="${offer ? 'Book' : 'Enquire about'} ${bike}">${offer ? 'Book Now' : 'Enquire'} &nbsp; <span class="slide-arrow" aria-hidden="true">➜</span></a>
    <button class="bike-toggle" type="button" aria-label="Details for ${bike}" aria-expanded="false" aria-controls="bike-details-${id}">Details</button></div>
  </article>`;
}

fleet.innerHTML = bikes.map(([bike, type], index) => bikeCard({
  bike, category: 'Economy', image: index === 5 ? './tricity-side.jpg' : './bike-' + index + '.webp',
  description: type + ' · Flexible hire', weeklyRate: 80, offer: true, id: index
})).join('');
extendedFleet.innerHTML = bikeStyles.map(([bike, category, slug, weeklyRate, description]) => bikeCard({
  bike, category, image: './fleet-' + slug + '.jpg', description, weeklyRate, offer: false, id: slug
})).join('');

if ('IntersectionObserver' in window && 'animate' in Element.prototype &&
    matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const cards = [...document.querySelectorAll('#main-nav a, .tile, .bike, .step-grid li, .feature-band .service-band > div, .panel')];
  const cardDirections = new Map(cards.map((card, index) => [card, index % 2 ? 1 : -1]));
  const cardObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      cardObserver.unobserve(target);
      if (target.matches(':focus-within')) continue;
      const delay = target.id === 'enquiry' ? 750 : 500;
      const distance = Math.max(64, Math.min(window.innerWidth * .24, 240));
      const direction = cardDirections.get(target);
      const entrance = target.animate([
        { opacity: 0, translate: direction * distance + 'px' },
        { opacity: 1, translate: direction * distance * .84 + 'px', offset: .14 },
        { opacity: 1, translate: '0px' }
      ], { delay, duration: 900, easing: 'cubic-bezier(.24,.7,.3,1)', fill: 'backwards' });
      const revealOnFocus = () => entrance.finish();
      target.addEventListener('focusin', revealOnFocus, { once: true });
      entrance.onfinish = () => target.removeEventListener('focusin', revealOnFocus);
    }
  });
  cards.forEach(card => cardObserver.observe(card));
}

const enquiry = document.querySelector('#enquiry-form');
document.querySelectorAll('.step-title, .bike-toggle').forEach(button => {
  button.addEventListener('click', () => {
    button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
  });
});
const selection = document.querySelector('#selection');
let selectedBike = '';
document.querySelectorAll('[data-hire]').forEach(link => {
  link.addEventListener('click', () => {
    enquiry.elements.namedItem('Hire type').value = link.dataset.hire;
    selectedBike = link.dataset.bike || '';
    selection.textContent = selectedBike ? 'Selected: ' + selectedBike : '';
    selection.hidden = !selectedBike;
  });
});

const more = document.querySelector('#more-fleet');
const details = document.querySelector('#fleet-details');
more.addEventListener('click', () => {
  const opening = details.hidden;
  details.hidden = !opening;
  more.setAttribute('aria-expanded', String(opening));
  more.firstElementChild.textContent = opening ? 'Show Less' : 'View More Fleet';
  if (opening) {
    details.after(more);
    details.focus({ preventScroll: true });
  } else {
    details.before(more);
    more.focus();
  }
});

const menu = document.querySelector('.menu');
const nav = document.querySelector('#main-nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  nav.querySelector('.active')?.classList.remove('active');
  link.classList.add('active');
  setMenu(false);
});


document.querySelectorAll('form').forEach(form => form.addEventListener('submit', event => event.preventDefault()));

const dialog = document.querySelector('dialog');
const policies = {
  'Privacy Policy': 'For a copy of our privacy policy, contact info@globalbikesltd.co.uk. We use the enquiry details you submit to respond to your request.',
  'Terms & Conditions': 'Contact info@globalbikesltd.co.uk to request the rental, finance or accident assistance terms.',
  'Cookie Policy': 'This website interface sets no cookies. The hosting service may use cookies to manage site access.'
};
document.querySelectorAll('[data-policy]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const title = link.dataset.policy;
    dialog.querySelector('h2').textContent = title;
    dialog.querySelector('p').textContent = policies[title] || 'A verified social profile link is unavailable. Contact info@globalbikesltd.co.uk.';
    dialog.showModal();
  });
});
