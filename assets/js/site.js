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
    const underline = link.querySelector('span');
    if (underline && !link.closest('#mobile-menu')) underline.style.scale = active ? '1' : '0 1';
    if (link.closest('#mobile-menu')) {
      link.style.borderColor = active ? '#e10600' : '';
      link.style.color = active ? '#e10600' : '';
    }
  });

  const rail = document.querySelector('aside[aria-label="Page sections"]');
  if (rail && 'IntersectionObserver' in window) {
    const links = [...rail.querySelectorAll('a[href^="#"]')];
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach(link => {
        const active = link.hash === `#${visible.target.id}`;
        link.style.backgroundColor = active ? '#e10600' : '';
        link.style.color = active ? '#fff' : '';
        if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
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
    const go = index => { current = (index + cards.length) % cards.length; cards[current]?.scrollIntoView({behavior: behavior(), block: 'nearest', inline: 'start'}); dots.forEach((dot, i) => { dot.style.width = i === current ? '2rem' : '.75rem'; dot.style.backgroundColor = i === current ? '#e10600' : 'rgba(255,255,255,.3)'; if (i === current) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current'); }); };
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
    const pods = [...services.querySelectorAll('.page-home-079 button')];
    const dots = [...services.querySelectorAll('.page-home-069 button')];
    const stage = services.querySelector('.page-home-049');
    const images = stage ? [...stage.querySelectorAll(':scope > img')] : [];
    const description = services.querySelector('.page-home-073');
    const highlights = services.querySelectorAll('.page-home-074 li');
    const heading = stage?.querySelector('.page-home-062');
    const label = services.querySelector('.page-home-045');
    const numberBox = stage?.querySelector('.page-home-060');
    const counter = stage?.querySelector('.page-home-066');
    let index = 0;
    const show = n => {
      index = (n + items.length) % items.length; const item = items[index], number = String(index + 1).padStart(2, '0');
      images.forEach((image, i) => {
        const selected = i === index;
        image.classList.toggle('page-home-050', selected);
        image.classList.toggle('page-home-051', !selected);
        image.style.transform = selected ? 'translate3d(0px, 0px, 0) scale(1.03)' : '';
        image.setAttribute('aria-hidden', String(!selected));
      });
      if (heading) { heading.textContent = item[0]; const sub = heading.nextElementSibling; if (sub) sub.textContent = item[1]; }
      if (label) label.innerHTML = `<span class="page-home-024">/</span> ${number} — ${item[1]}`;
      if (description) description.textContent = item[2];
      highlights.forEach((el, i) => { el.textContent = item[3][i]; });
      if (numberBox) numberBox.textContent = number;
      if (counter) counter.textContent = `${number} / 06`;
      const live = services.querySelector('p.sr-only[aria-live]'); if (live) live.textContent = `${item[1]}, service ${index + 1} of 6`;
      pods.forEach((pod, i) => {
        const selected = i === index;
        const card = pod.firstElementChild;
        const thumbnail = card?.querySelector('img');
        const overlay = card?.children[1];
        const rail = card?.children[2];
        const arrow = card?.lastElementChild;
        pod.classList.toggle('page-home-080', selected);
        pod.classList.toggle('page-home-090', !selected);
        thumbnail?.classList.toggle('page-home-082', selected);
        thumbnail?.classList.toggle('page-home-091', !selected);
        overlay?.classList.toggle('page-home-083', selected);
        overlay?.classList.toggle('page-home-092', !selected);
        rail?.classList.toggle('page-home-084', selected);
        rail?.classList.toggle('page-home-093', !selected);
        arrow?.classList.toggle('page-home-088', selected);
        arrow?.classList.toggle('page-home-094', !selected);
        if (selected) pod.setAttribute('aria-current', 'true');
        else pod.removeAttribute('aria-current');
        pod.removeAttribute('aria-pressed');
      });
      dots.forEach((dot, i) => {
        const selected = i === index;
        dot.classList.toggle('page-home-070', selected);
        dot.classList.toggle('page-home-071', !selected);
        if (selected) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    };
    pods.forEach((pod, i) => {
      const activate = () => show(i);
      pod.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') activate(); });
      pod.addEventListener('focus', activate);
      pod.addEventListener('click', activate);
    });
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    services.querySelector('[aria-label="Previous service"]')?.addEventListener('click', () => show(index - 1));
    services.querySelector('[aria-label="Next service"]')?.addEventListener('click', () => show(index + 1));
    let touchStart = 0; stage?.addEventListener('touchstart', event => { touchStart = event.touches[0].clientX; }, {passive:true}); stage?.addEventListener('touchend', event => { const distance = event.changedTouches[0].clientX - touchStart; if (Math.abs(distance) > 50) show(index + (distance < 0 ? 1 : -1)); }, {passive:true});
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage?.addEventListener('pointermove', event => {
        const bounds = stage.getBoundingClientRect();
        const rotateY = ((event.clientX - bounds.left) / bounds.width - .5) * 3;
        const rotateX = ((event.clientY - bounds.top) / bounds.height - .5) * -3;
        stage.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      });
      stage?.addEventListener('pointerleave', () => { stage.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)'; });
    }
    show(0);
  }

  const protocol = document.getElementById('protocol');
  if (protocol) {
    const steps = [
      { title: 'Consultation and assessment', description: 'Tell us about your vehicle and your goals. We’ll review its condition and discuss the proposed work.' },
      { title: 'Cleaning and preparation', description: 'The exterior is cleaned, decontaminated, and prepared for the selected service.' },
      { title: 'Paint correction, if selected', description: 'Machine polishing can reduce the appearance of suitable paint imperfections before coating. The level of correction depends on the vehicle and agreed scope.' },
      { title: 'Coating application', description: 'The selected coating is applied to the agreed surfaces for a deep, even finish.' },
      { title: 'Aftercare', description: 'We’ll explain the applicable curing time and maintenance steps to help protect the finish.' },
    ];
    const controls = [...protocol.querySelectorAll('[data-protocol-step]')];
    const images = [...protocol.querySelectorAll('[data-protocol-image]')];
    const title = protocol.querySelector('[data-protocol-title]');
    const description = protocol.querySelector('[data-protocol-description]');
    const readoutLabel = protocol.querySelector('[data-protocol-readout-label]');
    const readoutCount = protocol.querySelector('[data-protocol-readout-count]');
    const number = protocol.querySelector('[data-protocol-number]');
    const progress = protocol.querySelector('[data-protocol-progress]');
    const show = index => {
      const active = (Number(index) + steps.length) % steps.length;
      const step = steps[active];
      controls.forEach(control => {
        const selected = Number(control.dataset.protocolStep) === active;
        control.classList.toggle('is-active', selected);
        control.classList.toggle('is-complete', Number(control.dataset.protocolStep) <= active);
        control.removeAttribute('aria-pressed');
        if (selected) control.setAttribute('aria-current', 'step');
        else control.removeAttribute('aria-current');
      });
      images.forEach((image, imageIndex) => {
        const selected = imageIndex === active;
        image.classList.toggle('is-active', selected);
        image.setAttribute('aria-hidden', String(!selected));
      });
      if (title) title.textContent = step.title;
      if (description) description.textContent = step.description;
      if (readoutLabel) readoutLabel.textContent = `Phase readout · ${String(active + 1).padStart(2, '0')}`;
      if (readoutCount) readoutCount.textContent = `${active + 1} / ${steps.length}`;
      if (number) number.textContent = String(active + 1).padStart(2, '0');
      if (progress) progress.style.width = `${(active / (steps.length - 1)) * 100}%`;
    };
    controls.forEach(control => {
      const activate = () => show(control.dataset.protocolStep);
      control.addEventListener('click', activate);
      control.addEventListener('focus', activate);
      control.addEventListener('mouseenter', activate);
    });
    show(0);
  }

  const popup = document.getElementById('contact-popup');
  const popupForm = document.getElementById('contact-popup-form');
  const popupStatus = popupForm?.querySelector('.contact-popup__status');
  const popupChoices = popupForm ? [...popupForm.querySelectorAll('[data-service-option]')] : [];
  let popupTrigger = null;

  const closePopup = () => {
    if (!popup) return;
    popup.classList.remove('is-open');
    popup.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('contact-popup-open');
    popupTrigger?.focus();
  };
  const openPopup = trigger => {
    if (!popup) return;
    popupTrigger = trigger instanceof HTMLElement ? trigger : document.activeElement;
    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden', 'false');
    document.body.classList.add('contact-popup-open');
    window.setTimeout(() => document.getElementById('contact-popup-first-name')?.focus(), 30);
  };

  document.querySelectorAll('[data-contact-popup]').forEach(trigger => {
    trigger.addEventListener('click', event => { event.preventDefault(); openPopup(trigger); });
  });
  popup?.querySelectorAll('[data-contact-popup-close]').forEach(button => button.addEventListener('click', closePopup));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && popup?.classList.contains('is-open')) closePopup(); });

  popupChoices.forEach(button => button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    if (popupChoices.some(choice => choice.getAttribute('aria-pressed') === 'true')) {
      popupForm?.querySelector('.contact-popup__services')?.removeAttribute('aria-invalid');
      if (popupStatus) popupStatus.textContent = '';
    }
  }));
  popupForm?.addEventListener('submit', event => {
    event.preventDefault();
    if (!popupForm.checkValidity()) { popupForm.reportValidity(); return; }
    const selected = popupChoices.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.textContent.trim());
    if (!selected.length) {
      popupForm.querySelector('.contact-popup__services')?.setAttribute('aria-invalid', 'true');
      if (popupStatus) popupStatus.textContent = 'Please select at least one service.';
      return;
    }
    const data = new FormData(popupForm);
    const body = [`Name: ${data.get('firstName')} ${data.get('lastName')}`, `Email: ${data.get('email')}`, `Phone: ${data.get('phone')}`, `Services: ${selected.join(', ')}`, `Vehicle: ${data.get('year')} ${data.get('make')} ${data.get('model')}`, `Details: ${data.get('details')}`].join('\n');
    if (popupStatus) popupStatus.textContent = 'Your email app should open with the completed request.';
    location.href = `mailto:sales@iasbysam.com?subject=${encodeURIComponent('Vehicle quote request')}&body=${encodeURIComponent(body)}`;
  });

  const contactForm = document.getElementById('contact-form');
  const contactStatus = contactForm?.querySelector('.contact-panel__status');
  const contactChoices = contactForm ? [...contactForm.querySelectorAll('[data-contact-panel-option]')] : [];
  contactChoices.forEach(button => button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    if (contactChoices.some(choice => choice.getAttribute('aria-pressed') === 'true')) {
      contactForm?.querySelector('.contact-panel__services')?.removeAttribute('aria-invalid');
      if (contactStatus) contactStatus.textContent = '';
    }
  }));
  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
    const selected = contactChoices.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.textContent.trim());
    if (!selected.length) {
      contactForm.querySelector('.contact-panel__services')?.setAttribute('aria-invalid', 'true');
      if (contactStatus) contactStatus.textContent = 'Please select at least one service.';
      return;
    }
    const data = new FormData(contactForm);
    const body = [`Name: ${data.get('firstName')} ${data.get('lastName')}`, `Email: ${data.get('email')}`, `Phone: ${data.get('phone')}`, `Services: ${selected.join(', ')}`, `Vehicle: ${data.get('year')} ${data.get('make')} ${data.get('model')}`, `Details: ${data.get('details')}`].join('\n');
    if (contactStatus) contactStatus.textContent = 'Your email app should open with the completed request.';
    location.href = `mailto:sales@iasbysam.com?subject=${encodeURIComponent('Vehicle quote request')}&body=${encodeURIComponent(body)}`;
  });
});

