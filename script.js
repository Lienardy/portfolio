(function(){
  var root=document.querySelector('.lp-root.portfolio-v3');
  if(!root)return;
  var buttons=root.querySelectorAll('[data-filter]');
  var cards=root.querySelectorAll('.lp-event-card');
  buttons.forEach(function(button){button.addEventListener('click',function(){var filter=button.getAttribute('data-filter');buttons.forEach(function(item){item.setAttribute('aria-pressed',String(item===button));});cards.forEach(function(card){card.hidden=filter!=='all'&&card.getAttribute('data-category')!==filter;});});});
  if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.add('has-motion');var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('lp-in');observer.unobserve(entry.target);}});},{threshold:.12});root.querySelectorAll('.lp-section-head,.lp-card,.lp-contact').forEach(function(item){item.classList.add('lp-reveal');observer.observe(item);});}
})();

(function () {
  function enhanceCertificates() {
    const section = document.getElementById("skills");
    if (!section) return;
    const urls = {
      "HTML": "https://drive.google.com/file/d/1aAV6PUvPiuCV9jPF4rI_Je-fx4w6VehR/view",
      "CSS": "https://drive.google.com/file/d/1_1V-ovLxS2q3_-nbEfF_DhQoOZCQvoSW/view",
      "JavaScript": "https://drive.google.com/file/d/1HGjMtMSSsP38bwE73i8tWwmgDmGi3a4M/view",
      "Python": "https://drive.google.com/file/d/1qTCIk1XFhwkgylwU__YNNHrwe1q-V-qd/view",
      "Introduction to Programming": "https://drive.google.com/file/d/1hHttRmFcm2F8g4yZyPlthe26oxsJelJt/view",
      "AI Fundamentals": "https://drive.google.com/file/d/16Vq1DnJwgfcMJwrx1qDPD6KxQOdUJgKn/view",
      "Critical Thinking in the AI Era": "https://drive.google.com/file/d/16Vq1DnJwgfcMJwrx1qDPD6KxQOdUJgKn/view"
    };
    section.querySelectorAll('a[href*="drive.google.com/drive/folders/"]').forEach(a => a.remove());
    const intro = section.querySelector(".lp-section-intro");
    if (intro) intro.textContent = "Select a certificate to view its original file in Google Drive.";
    section.querySelectorAll(".lp-cert-card").forEach(card => {
      const heading = card.querySelector("h3");
      if (!heading) return;
      const name = heading.textContent.trim();
      const url = urls[name];
      if (!url) return;
      if (name === "AI Fundamentals") {
        heading.textContent = "Critical Thinking in the AI Era";
        const description = card.querySelector("p");
        if (description) description.textContent = "Critical thinking skills in the AI era.";
      }
      let link = card.querySelector(".lp-cert-link");
      if (!link) {
        link = document.createElement("a");
        link.className = "lp-cert-link";
        card.appendChild(link);
      }
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", "Open " + heading.textContent.trim() + " certificate in Google Drive");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhanceCertificates, { once: true });
  else enhanceCertificates();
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
    if (label) label.textContent = '● PLAYABLE WEB GAME';
    const tags = copy.querySelector('.lp-tags');
    if (tags) tags.classList.add('lp-game-tags');
    play.classList.add('lp-game-play');
    play.textContent = 'Play Math Rush ↗';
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
