/* Standalone interactions for the PHP templates. */
document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const behavior = () => reduceMotion.matches ? 'auto' : 'smooth';
  const menu = document.getElementById('mobile-menu');
  const menuButton = document.querySelector('button[aria-controls="mobile-menu"]');
  const setMenu = open => {
    if (!menu || !menuButton) return;
    menu.classList.toggle('is-open', open);
    menu.inert = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });

  const activePath = location.pathname === '/' && location.hash === '#work' ? '/#work' :
    location.pathname.startsWith('/blog') ? '/blog' : location.pathname;
  document.querySelectorAll('header nav ul a, #mobile-menu ul a').forEach(link => {
    const active = link.getAttribute('href') === activePath;
    if (active) link.setAttribute('aria-current', activePath.includes('#') ? 'location' : 'page');
    else link.removeAttribute('aria-current');
    const underline = link.querySelector('span.absolute');
    if (underline) { underline.classList.toggle('scale-x-100', active); underline.classList.toggle('scale-x-0', !active); }
    if (link.closest('#mobile-menu')) { link.classList.toggle('border-red', active); link.classList.toggle('text-red', active); link.classList.toggle('border-steel/40', !active); }
  });

  const rail = document.querySelector('aside[aria-label="Page sections"]');
  if (rail && 'IntersectionObserver' in window) {
    const links = [...rail.querySelectorAll('a[href^="#"]')];
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach(link => { const active = link.hash === `#${visible.target.id}`; link.classList.toggle('bg-red', active); link.classList.toggle('text-white', active); if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0.05, .2, .5] });
    links.forEach(link => { const section = document.getElementById(link.hash.slice(1)); if (section) observer.observe(section); });
  }

  document.querySelectorAll('button[aria-controls]').forEach(button => {
    if (button === menuButton) return;
    const track = document.getElementById(button.getAttribute('aria-controls'));
    if (!track) return;
    button.addEventListener('click', () => {
      const item = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const distance = item ? item.getBoundingClientRect().width + gap : track.clientWidth * .92;
      track.scrollBy({left: (/^Previous/i.test(button.getAttribute('aria-label') || '') ? -1 : 1) * distance, behavior: behavior()});
    });
  });
  const process = document.getElementById('process');
  if (process) {
    const cards = [...process.querySelectorAll('article')];
    const dots = [...process.querySelectorAll('button[aria-label^="Show step"]')];
    let current = 0;
    const go = index => { current = (index + cards.length) % cards.length; cards[current]?.scrollIntoView({behavior: behavior(), block: 'nearest', inline: 'start'}); dots.forEach((dot, i) => { dot.classList.toggle('w-8', i === current); dot.classList.toggle('bg-red', i === current); dot.classList.toggle('w-3', i !== current); dot.classList.toggle('bg-white/30', i !== current); if (i === current) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current'); }); };
    dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
    process.querySelector('[aria-label="Previous process step"]')?.addEventListener('click', () => go(current - 1));
    process.querySelector('[aria-label="Next process step"]')?.addEventListener('click', () => go(current + 1));
    window.setInterval(() => { if (matchMedia('(max-width: 767px)').matches && !reduceMotion.matches && process.getBoundingClientRect().top < innerHeight && process.getBoundingClientRect().bottom > 0) go(current + 1); }, 5000);
  }
  const reviews = document.getElementById('reviews');
  if (reviews) {
    const track = reviews.querySelector('blockquote')?.parentElement;
    reviews.querySelectorAll('button[aria-label$="customer review"]').forEach(button => button.addEventListener('click', () => track?.scrollBy({left: (button.getAttribute('aria-label').startsWith('Previous') ? -1 : 1) * track.clientWidth * .92, behavior: behavior()})));
  }

  const services = document.getElementById('services');
  if (services) {
    const items = [
      ['Ceramic Coatings','Ceramic Coating','Add a protective layer that enhances gloss, encourages water to bead, and makes routine cleaning easier.',['Gloss enhancement','Water repellency','Easier maintenance','Surface protection']],
      ['Paint Correction','Paint Correction','Reduce the appearance of swirls, haze, and other paint imperfections through machine polishing suited to the condition of the finish.',['Swirl reduction','Improved clarity','Paint assessment','Coating preparation']],
      ['Interior Detailing','Interior Detailing','Refresh the surfaces you use every day, from seats and carpets to interior panels.',['Interior cleaning','Seats and carpets','Interior surfaces','Leather care']],
      ['Exterior Detailing','Exterior Detailing','Clean and care for your vehicle’s exterior, including its paint, wheels, and other exposed surfaces.',['Exterior wash','Paint care','Wheels','Surface cleaning']],
      ['Window Tint','Window Tint','Improve privacy and help reduce heat and UV exposure with professionally installed window film.',['Heat reduction','UV protection','Privacy','Professional installation']],
      ['Boat Detailing','Marine Detail','Clean and care for your boat’s exterior with detailing suited to its surfaces and condition.',['Exterior cleaning','Surface care','Polishing','Marine detailing']]
    ];
    const pods = [...services.querySelectorAll('button[class*="group/pod"]')];
    const dots = [...services.querySelectorAll('button[aria-label^="Show "]')];
    const stage = services.querySelector('div[class*="aspect-[4/3]"]');
    const images = stage ? [...stage.querySelectorAll(':scope > img')] : [];
    const description = services.querySelector('p[class*="md:col-span-7"]');
    const highlights = services.querySelectorAll('li.site-tag');
    const heading = stage?.querySelector('h3');
    let index = 0;
    const show = n => {
      index = (n + items.length) % items.length; const item = items[index], number = String(index + 1).padStart(2, '0');
      images.forEach((image, i) => { image.style.opacity = i === index ? '1' : '0'; image.style.filter = i === index ? 'none' : 'grayscale(1)'; image.setAttribute('aria-hidden', String(i !== index)); });
      if (heading) { heading.textContent = item[0]; const sub = heading.nextElementSibling; if (sub) sub.textContent = item[1]; }
      if (description) description.textContent = item[2];
      highlights.forEach((el, i) => { el.textContent = item[3][i]; });
      const numberBox = stage?.querySelector('div[class*="left-6 top-6"] div:last-child'); if (numberBox) numberBox.textContent = number;
      const counter = stage?.querySelector('div[class*="right-5 top-5"] span.font-mono'); if (counter) counter.textContent = `${number} / 06`;
      const feature = services.querySelector('div[class*="mt-2 font-display text-2xl"]'); if (feature) feature.innerHTML = `<span class="text-red">/</span> ${number} — ${item[1]}`;
      const live = services.querySelector('p.sr-only[aria-live]'); if (live) live.textContent = `${item[1]}, service ${index + 1} of 6`;
      pods.forEach((pod, i) => { pod.style.borderColor = i === index ? '#e10600' : ''; pod.setAttribute('aria-pressed', String(i === index)); });
      dots.forEach((dot, i) => { dot.classList.toggle('bg-red', i === index); dot.classList.toggle('border-red', i === index); dot.classList.toggle('bg-transparent', i !== index); if (i === index) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current'); });
    };
    pods.forEach((pod, i) => ['click','focus','mouseenter'].forEach(type => pod.addEventListener(type, () => show(i))));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    services.querySelector('[aria-label="Previous service"]')?.addEventListener('click', () => show(index - 1));
    services.querySelector('[aria-label="Next service"]')?.addEventListener('click', () => show(index + 1));
    let touchStart = 0; stage?.addEventListener('touchstart', event => { touchStart = event.touches[0].clientX; }, {passive:true}); stage?.addEventListener('touchend', event => { const distance = event.changedTouches[0].clientX - touchStart; if (Math.abs(distance) > 50) show(index + (distance < 0 ? 1 : -1)); }, {passive:true});
  }

  const protocol = document.getElementById('protocol');
  if (protocol) {
    const descriptions = ['Tell us about your vehicle and your goals. We’ll review its condition and discuss the proposed work.','The exterior is cleaned and prepared for the selected service.','Machine polishing can reduce the appearance of suitable paint imperfections before coating. The level of correction depends on the vehicle and agreed scope.','The selected coating is applied to the agreed surfaces.','We’ll explain any applicable curing and maintenance instructions for the product used.'];
    const bar = [...protocol.querySelectorAll('button[aria-label^="Phase "]')];
    const list = [...protocol.querySelectorAll('ul button')].filter(button => !button.hasAttribute('aria-label'));
    const panel = protocol.querySelector('div[class*="md:col-span-7"]:last-child');
    const images = panel ? [...panel.querySelectorAll('img')] : [];
    const show = i => { const title = list[i]?.querySelector('h3')?.textContent; if (!panel || !title) return; images.forEach((img, n) => { img.style.opacity = n === i ? '1' : '0'; }); const imageBox = images[0]?.parentElement; const titleNode = imageBox?.querySelector('h3'); if (titleNode) titleNode.textContent = title; const description = panel.querySelector('p'); if (description) description.textContent = descriptions[i]; const readout = panel.querySelector(':scope > div > div:first-child'); if (readout?.children[0]) readout.children[0].lastChild.textContent = `Phase readout · ${String(i + 1).padStart(2,'0')}`; if (readout?.children[1]) readout.children[1].textContent = `${i + 1} / 5`; const number = imageBox?.querySelector('div[class*="left-6 top-6"] div:last-child'); if (number) number.textContent = String(i + 1).padStart(2,'0'); list.forEach((button, n) => { button.style.backgroundColor = n === i ? '#111' : ''; button.setAttribute('aria-pressed', String(n === i)); }); };
    [...bar,...list].forEach((button, i) => ['click','focus','mouseenter'].forEach(type => button.addEventListener(type, () => show(i % 5))));
  }

  document.querySelectorAll('#contact form').forEach(form => {
    const choices = [...form.querySelectorAll('button[aria-pressed]')];
    choices.forEach(button => button.addEventListener('click', () => button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'))));
    form.addEventListener('submit', event => { event.preventDefault(); const selected = choices.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.textContent.trim()); let status = form.querySelector('.php-form-status'); if (!status) { status = document.createElement('p'); status.className = 'php-form-status'; status.setAttribute('aria-live', 'polite'); form.append(status); } if (!selected.length) { status.textContent = 'Please select at least one service.'; return; } const data = new FormData(form); const body = [`Name: ${data.get('firstName')} ${data.get('lastName')}`, `Email: ${data.get('email')}`, `Phone: ${data.get('phone')}`, `Services: ${selected.join(', ')}`, `Vehicle: ${data.get('year')} ${data.get('make')} ${data.get('model')}`, `Details: ${data.get('details')}`].join('\n'); location.href = `mailto:sales@iasbysam.com?subject=${encodeURIComponent('Vehicle quote request')}&body=${encodeURIComponent(body)}`; status.textContent = 'Your email app should open with your request. Please send the email to complete it.'; });
  });
});
