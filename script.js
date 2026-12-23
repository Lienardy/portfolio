// Mulai tepat di sisi kanan, kemudian ulangi satu grup tanpa jeda.
function startMarquee() {
  const strip = document.querySelector('.lp-marquee');
  const track = strip.querySelector('span');
  const words = track.textContent.split('✳').map(s => s.trim()).filter(Boolean);
  const group = document.createElement('i');
  for (const word of words) {
    const star = document.createElement('b');
    star.textContent = '✳';
    group.append(word, star);
  }
  strip.setAttribute('aria-label', words.join(', '));
  track.setAttribute('aria-hidden', 'true');
  track.replaceChildren(group);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let animation, width = 0, unit = 0, visible = false;
  function layout() {
    const w = strip.clientWidth, u = group.getBoundingClientRect().width;
    if (!w || !u || (width === w && unit === u)) return;
    width = w;
    unit = u;
    animation?.cancel();
    track.replaceChildren(group);
    for (let i = 0; i < Math.ceil(w/u); i++) track.append(group.cloneNode(true));
    if (motion.matches || !visible) return;
    const translate = x => ({transform: 'translateX(' + x + 'px)'});
    animation = track.animate([translate(w), translate(0)], {duration:w * 12, easing:'linear', fill:'forwards'});
    animation.onfinish = () => {
      animation.cancel();
      animation = track.animate([translate(0), translate(-u)], {duration:u * 12, iterations:Infinity, easing:'linear'});
    };
  }
  motion.addEventListener('change', () => { width = 0; layout(); });
  const observer = new ResizeObserver(layout);
  const arrival = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      visible = true;
      width = 0;
      layout();
      arrival.disconnect();
    }
  });
  arrival.observe(strip);
  observer.observe(strip);
  observer.observe(group);
  layout();
}
const helpDialog = document.querySelector('.lp-admin-help');
document.querySelectorAll('.lp-admin').forEach(link => {
  link.addEventListener('click', () => helpDialog.showModal());
});
startMarquee();
(function(){
  var root=document.querySelector('.lp-root.portfolio-v3');
  if(!root)return;
  var buttons=root.querySelectorAll('[data-filter]');
  var cards=root.querySelectorAll('.lp-event-card');
  buttons.forEach(function(button){button.addEventListener('click',function(){var filter=button.getAttribute('data-filter');buttons.forEach(function(item){item.setAttribute('aria-pressed',String(item===button));});cards.forEach(function(card){card.hidden=filter!=='all'&&card.getAttribute('data-category')!==filter;});});});
  if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.add('has-motion');var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('lp-in');observer.unobserve(entry.target);}});},{threshold:.12});root.querySelectorAll('.lp-section-head,.lp-card,.lp-contact').forEach(function(item){item.classList.add('lp-reveal');observer.observe(item);});}
})();

(function () {
  function featureMathRush() {
    const section = document.getElementById('experience');
    if (!section) return;
    const play = section.querySelector('a[href*="lienardy.github.io/Math-Rush"]');
    const card = play && play.closest('article');
    if (!card || card.classList.contains('lp-game-feature')) return;
    card.classList.add('lp-game-feature');
    const copy = document.createElement('div');
    copy.className = 'lp-game-copy';
    while (card.firstChild) copy.appendChild(card.firstChild);
    card.appendChild(copy);
    const label = copy.querySelector('.lp-label');
    if (label && label.textContent === 'Personal project · Play now') label.textContent = '● PLAYABLE WEB GAME';
    const tags = copy.querySelector('.lp-tags');
    if (tags) tags.classList.add('lp-game-tags');
    play.classList.add('lp-game-play');

    play.target = '_blank';
    play.rel = 'noopener noreferrer';
    const art = document.createElement('div');
    art.className = 'lp-game-art';
    art.setAttribute('aria-hidden', 'true');
    art.innerHTML = '<div class="lp-game-screen"><div class="lp-game-screen-top"><span>⚡ MATH RUSH</span><span class="lp-game-timer">00:30</span></div><div class="lp-game-equation">7 × 8 = ?</div><div class="lp-game-answer"><span>56</span><b>✓</b></div><div class="lp-game-progress"></div></div>';
    card.appendChild(art);
    const intro = section.querySelector('.lp-section-intro');
    if (intro) intro.textContent = 'Explore my teaching and technical work, or jump into a playable math challenge.';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', featureMathRush, { once: true });
  else featureMathRush();
})();

(function () {
  function pinNavigation() {
    const nav = document.querySelector('nav.lp-nav');
    if (!nav || nav.dataset.pinned === 'true') return;
    nav.dataset.pinned = 'true';
    const spacer = document.createElement('div');
    spacer.className = 'lp-nav-spacer';
    spacer.setAttribute('aria-hidden', 'true');
    nav.before(spacer);
    const root = document.documentElement;
    const bar = document.getElementById('wpadminbar');
    function updateNavigation() {
      const height = Math.ceil(nav.getBoundingClientRect().height);
      const offset = bar ? Math.max(0, Math.min(bar.offsetHeight, bar.getBoundingClientRect().bottom)) : 0;
      root.style.setProperty('--lp-nav-height', height + 'px');
      root.style.setProperty('--lp-admin-offset', offset + 'px');
      nav.classList.toggle('lp-nav-scrolled', window.scrollY > 10);
    }
    updateNavigation();
    if ('ResizeObserver' in window) new ResizeObserver(updateNavigation).observe(nav);
    window.addEventListener('resize', updateNavigation, { passive: true });
    window.addEventListener('scroll', updateNavigation, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pinNavigation, { once: true });
  else pinNavigation();
})();

(function () {
  function trackNavigation() {
    const nav = document.querySelector('nav.lp-nav');
    if (!nav || nav.dataset.sectionTracking === 'true') return;
    nav.dataset.sectionTracking = 'true';
    const menu = nav.querySelector('.lp-links');
    const entries = Array.from(nav.querySelectorAll('a[href]')).map(link => {
      const id = link.hash.slice(1);
      return { link, id, section: id && id !== 'home' ? document.getElementById(id) : null };
    }).filter(entry => entry.section);
    if (!entries.length) return;
    let current = null;
    let pending = false;
    function update() {
      pending = false;
      const line = nav.getBoundingClientRect().bottom + 28;
      let active = null;
      entries.forEach(entry => {
        if (entry.section.getBoundingClientRect().top <= line) active = entry;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        const last = entries[entries.length - 1];
        if (last.section.getBoundingClientRect().top < window.innerHeight) active = last;
      }
      if (active === current) return;
      current = active;
      entries.forEach(entry => {
        if (entry === active) entry.link.setAttribute('aria-current', 'location');
        else entry.link.removeAttribute('aria-current');
      });
      if (active && menu && menu.contains(active.link) && menu.scrollWidth > menu.clientWidth) {
        const item = active.link.getBoundingClientRect();
        const bounds = menu.getBoundingClientRect();
        if (item.left < bounds.left) menu.scrollLeft += item.left - bounds.left - 4;
        else if (item.right > bounds.right) menu.scrollLeft += item.right - bounds.right + 4;
      }
    }
    function schedule() {
      if (!pending) { pending = true; window.requestAnimationFrame(update); }
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('hashchange', schedule);
    window.addEventListener('load', schedule, { once: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', trackNavigation, { once: true });
  else trackNavigation();
})();

// One independent slider per gallery. Each figure remains readable without JS.
document.querySelectorAll('.lp-gallery').forEach(gallery => {
  const slides = [...gallery.querySelectorAll('figure')];
  if (!slides.length) return;
  const controls = document.createElement('div');
  controls.className = 'lp-gallery-controls';
  const count = document.createElement('strong');
  count.setAttribute('aria-live', 'polite');
  count.setAttribute('aria-atomic', 'true');
  let current = 0;
  const picks = [];
  function show(index) {
    slides[current].hidden = true;
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    for (const {control, indices} of picks) {
      control.setAttribute('aria-pressed', String(indices.includes(current)));
    }
    slide.hidden = false;
    count.textContent = (current + 1) + ' / ' + slides.length;
    count.setAttribute('aria-label', count.textContent + ' · ' + slide.querySelector('h3').textContent);
  }
  function button(label, symbol, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.textContent = symbol;
    b.addEventListener('click', action);
    return b;
  }
  const prev = button('Previous photo', '❮', () => show(current - 1));
  const next = button('Next photo', '❯', () => show(current + 1));
  prev.disabled = next.disabled = slides.length === 1;
  controls.append(prev, count, next);
  gallery.append(controls);
  const zoom = document.createElement('dialog');
  zoom.className = 'lp-zoom';
  const full = document.createElement('img');
  const close = button('Close image', '×', () => zoom.close());
  zoom.append(full, close);
  document.body.append(zoom);
  zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
  zoom.addEventListener('close', () => full.removeAttribute('src'));
  slides.forEach(slide => {
    const image = slide.querySelector('img');
    const open = button('Enlarge ' + image.alt, '', () => {
      full.src = image.src;
      full.alt = image.alt;
      zoom.setAttribute('aria-label', image.alt);
      zoom.showModal();
    });
    open.className = 'lp-photo';
    image.replaceWith(open);
    open.append(image);
  });
  gallery.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const moveFocus = e.target.closest('.lp-photo');
    show(current + (e.key === 'ArrowLeft' ? -1 : 1));
    if (moveFocus) slides[current].querySelector('button').focus({preventScroll:true});
  });
  let origin;
  gallery.addEventListener('touchstart', e => {origin=e.touches.length===1?e.touches[0]:null}, {passive:true});
  gallery.addEventListener('touchend', e => {
    if (!origin) return;
    const dx = e.changedTouches[0].clientX - origin.clientX;
    const dy = e.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) show(current+(dx<0?1:-1));
    origin = null;
  }, {passive:true});
  const section = gallery.closest('section');
  const normalize = text => text.trim().toLowerCase().replace(/\s+/g, ' ');
  const titles = slides.map(slide => normalize(slide.querySelector('h3').textContent));
  const paths = slides.map(slide => decodeURIComponent(slide.querySelector('img').getAttribute('src')));
  gallery.id = section.id + '-gallery';
  for (const card of section.querySelectorAll('.lp-cert-card,.lp-org-card,.lp-event-card')) {
    const title = card.querySelector('h3').textContent;
    const match = paths.indexOf(card.dataset.photo);
    const sameTitle = titles.flatMap((t,i) => t === normalize(title) ? [i] : []);
    const indices = match < 0 ? sameTitle : [match, ...sameTitle.filter(i => i !== match)];
    if (section.id === 'skills') {
      const number = n => String(n).padStart(2, '0');
      card.querySelector('.lp-label').textContent = indices.length
        ? number(indices[0] + 1) + ' / ' + number(slides.length) : '';
    }
    if (!indices.length) {
      const note = document.createElement('span');
      note.className = 'lp-no-photo';
      note.textContent = 'No photo yet';
      card.append(note);
      continue;
    }
    const control = button('Show photo: ' + title, 'View photo ↑', () => {
      slides[indices[0]].querySelector('img').loading = 'eager';
      show(indices[0]);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      gallery.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'});
      slides[current].querySelector('.lp-photo').focus({preventScroll:true});
    });
    control.className = 'lp-pick';
    control.setAttribute('aria-controls', gallery.id);
    card.append(control);
    card.addEventListener('click', event => {
      if (!event.target.closest('button, a')) control.click();
    });
    picks.push({control, indices});
  }
  show(0);
});
