const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
const main = $('#carrera');
let lang = 'es';
const MODES = ['empresa', 'cliente', 'creador'];

// Cada paso: [nombre corto, título, explicación, muestra] — primero en español, luego en inglés
// Cada ficha en los dos idiomas: what = qué es · does = qué hace
const PROJECTS = {
  extra: {
    name: 'ExtraEarnings', color: '#10b981', cover: 'web-extraearnings', imgs: ['web-extraearnings', 'g-extra-2', 'g-extra-3'],
    url: 'https://extraearnings.co', link: ['Visitar la web ↗', 'Visit the site ↗'], tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostCSS', 'Supabase', 'PostgreSQL', 'Resend', 'next-intl', 'next-themes', 'Jest', 'Testing Library', 'ESLint', 'Google Analytics', 'CookieYes'],
    es: { short: 'Web que analiza apps que pagan.',
      what: 'Hay muchas aplicaciones que prometen dinero y no todas cumplen. Esta web las analiza y explica cuáles merecen la pena, cuánto se puede sacar y cómo cobrarlo.',
      does: [['Guías y comparativas', 'Artículos para elegir la que encaja contigo.'], ['Opiniones reales', 'Los usuarios valoran cada app con su correo verificado.'], ['En varios idiomas', 'El mismo contenido adaptado a cada visitante.']] },
    en: { short: 'A site reviewing apps that pay.',
      what: 'Many apps promise money and not all deliver. This site reviews them and explains which are worth it, how much can be made and how to cash out.',
      does: [['Guides and comparisons', 'Articles to pick the one that suits you.'], ['Real reviews', 'Users rate each app with a verified email.'], ['Several languages', 'The same content adapted to each visitor.']] },
  },
  nestly: {
    name: 'Nestly', color: '#5cb85c', cover: 'cover-nestly', imgs: ['g-nestly-1', 'g-nestly-2', 'g-nestly-3', 'g-nestly-4'], tall: true,
    url: 'https://play.google.com/store/apps/details?id=com.manuglezg.nestly', link: ['Verla en Google Play ↗', 'See it on Google Play ↗'], tags: ['React Native', 'Expo', 'Expo Router', 'TypeScript', 'React Navigation', 'AsyncStorage', 'Reanimated', 'Gesture Handler', 'React Native SVG', 'Chart Kit', 'Expo Notifications', 'Expo Localization', 'TelemetryDeck', 'Google AdMob', 'ESLint'],
    es: { short: 'Control de gastos sin conexión.',
      what: 'Una app para saber en qué se te va el dinero sin complicarte: apuntas lo que gastas, te marcas un límite y ves de un vistazo cuánto te queda. No hace falta crear cuenta.',
      does: [['Presupuestos', 'Eliges un periodo y cuánto quieres gastar.'], ['Gráficas por categoría', '20 categorías para ver dónde se va más.'], ['A tu manera', 'Más de 50 monedas, 5 idiomas y modo oscuro.']] },
    en: { short: 'Offline expense tracker.',
      what: 'An app to know where your money goes without fuss: log what you spend, set a limit and see what is left at a glance. No account needed.',
      does: [['Budgets', 'Pick a period and how much you want to spend.'], ['Charts by category', '20 categories to see where it goes.'], ['Your way', '50+ currencies, 5 languages and dark mode.']] },
  },
  fintech: {
    name: 'Trading Fintech', color: '#f2a900', cover: 'cover-fintech', imgs: ['cover-fintech'], tags: ['Python', 'NumPy', 'Pandas', 'ccxt', 'pyrate-limiter', 'Docker', 'Just'],
    es: { short: 'Un programa que decide cuándo comprar y vender.',
      what: 'Un programa que mira el precio de Bitcoin y Ethereum y decide solo cuándo comprar y cuándo vender, siguiendo reglas fijas en lugar de corazonadas. Su prioridad es no perder.',
      does: [['Sigue la tendencia', 'Solo compra cuando el precio viene subiendo con calma.'], ['Limita las pérdidas', 'Cada compra es pequeña y tiene un tope de pérdida.'], ['Sabe parar', 'Si la cartera cae demasiado, vende y espera.']] },
    en: { short: 'A program that decides when to buy and sell.',
      what: 'A program that watches Bitcoin and Ethereum prices and decides on its own when to buy and sell, following fixed rules instead of hunches. Its priority is not losing.',
      does: [['Follows the trend', 'Only buys when the price is rising calmly.'], ['Caps losses', 'Each buy is small and has a loss limit.'], ['Knows when to stop', 'If the portfolio drops too far, it sells and waits.']] },
  },
  shell: {
    name: 'Mini Shell', color: '#4ade80', cover: 'cover-shell', imgs: ['cover-shell'], tags: ['C', 'Linux', 'POSIX', 'fork', 'execvp', 'waitpid', 'signal', 'killpg', 'sigprocmask', 'termios'],
    es: { short: 'Una terminal hecha desde cero en C.',
      what: 'La terminal es esa ventana donde se escriben órdenes al ordenador. Esta es una versión sencilla, programada desde cero, que muestra qué pasa por dentro cada vez que se ejecuta un programa.',
      does: [['Ejecuta programas', 'Escribes una orden y la pone en marcha.'], ['Varias tareas a la vez', 'Puede dejar trabajos por detrás mientras sigues.'], ['Las controla', 'Las lista, las trae delante o las reanuda.']] },
    en: { short: 'A terminal built from scratch in C.',
      what: 'The terminal is that window where you type orders to the computer. This is a simple one, written from scratch, showing what happens inside every time a program runs.',
      does: [['Runs programs', 'You type a command and it starts it.'], ['Several tasks at once', 'It can leave jobs running behind.'], ['Controls them', 'Lists, brings forward or resumes them.']] },
  },
  solra: {
    name: 'SOLRA', color: '#ff4b45', cover: 'web-solra', imgs: ['web-solra', 'g-solra-2', 'g-solra-3', 'g-solra-4'],
    url: 'https://solraink.netlify.app/', link: ['Visitar la web ↗', 'Visit the site ↗'], tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'ScrollTrigger', 'Canvas', 'WebM', 'Google Fonts', 'WhatsApp', 'Netlify'],
    es: { short: 'Web de camisetas ilustradas a tinta.',
      what: 'Sitio web de SOLRA, una marca de camisetas de tirada corta. Reúne el catálogo ilustrado, con los detalles de cada diseño, y permite hacer el pedido directamente.',
      does: [['Diseño propio', 'Una estética de tinta y dibujo en toda la web.'], ['Catálogo', 'Cada camiseta con sus vistas y detalles ampliables.'], ['Pedido directo', 'Contacto por WhatsApp o Instagram.']] },
    en: { short: 'Website for ink-illustrated t-shirts.',
      what: 'Website of SOLRA, a short-run t-shirt brand. It brings together the illustrated catalogue, with the details of each design, and lets visitors order directly.',
      does: [['Own look', 'An ink and drawing style across the site.'], ['Catalogue', 'Each shirt with its views and zoomable details.'], ['Direct order', 'Contact through WhatsApp or Instagram.']] },
  },
  space: {
    name: 'SpaceFocus', color: '#8b6cff', cover: 'cover-space', imgs: ['g-space-1', 'g-space-2', 'g-space-3'], tall: true,
    url: 'https://play.google.com/store/apps/details?id=com.manuglezg.SpaceFocus', link: ['Verla en Google Play ↗', 'See it on Google Play ↗'], tags: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'React Navigation', 'AsyncStorage', 'Lottie', 'Expo Notifications', 'Expo Keep Awake', 'Expo Updates', 'Sentry', 'TelemetryDeck', 'Google AdMob', 'Noble Hashes'],
    es: { short: 'Concentrarse como una misión espacial.',
      what: 'Un temporizador para concentrarse convertido en juego. Cada sesión es un viaje en cohete: si aguantas, descubres un cuerpo celeste; si te vas de la app, la misión falla.',
      does: [['Misiones', 'Eliges cuántos minutos quieres concentrarte.'], ['Tu galaxia', 'Cada sesión completada añade algo a tu mapa.'], ['Hangar', 'Cohetes nuevos que desbloquear.']] },
    en: { short: 'Focus as a space mission.',
      what: 'A focus timer turned into a game. Each session is a rocket trip: stay and you discover a celestial body; leave the app and the mission fails.',
      does: [['Missions', 'Choose how many minutes to focus.'], ['Your galaxy', 'Each completed session adds to your map.'], ['Hangar', 'New rockets to unlock.']] },
  },
  poopit: {
    name: 'Poopit', color: '#f06fa4', cover: 'cover-popit', imgs: ['g-popit-1', 'g-popit-2', 'g-popit-3', 'g-popit-4'], tall: true,
    tags: ['React Native', 'Expo', 'Expo Router', 'TypeScript', 'Zustand', 'AsyncStorage', 'Reanimated', 'Gesture Handler', 'React Native SVG', 'Bottom Sheet', 'date-fns', 'Expo Print', 'Expo Notifications', 'Gemini 2.5 Flash', 'RevenueCat', 'Google AdMob', 'TelemetryDeck'],
    es: { short: 'Diario de salud digestiva.',
      what: 'Sí, una app para apuntar cuando vas al baño. La digestión dice mucho de la salud y casi nadie lleva un registro: Poopit lo hace rápido, discreto y sin vergüenza.',
      does: [['Registro en segundos', 'Con la escala de Bristol, la que usan los médicos para clasificar.'], ['Puntuación y gráficas', 'Cómo ha ido tu mes de un vistazo.'], ['Informe con IA', 'Un resumen de 30 días en lenguaje sencillo.']] },
    en: { short: 'A digestive health diary.',
      what: 'Yes, an app to log your bathroom visits. Digestion says a lot about health and hardly anyone tracks it: Poopit makes it quick, discreet and shame-free.',
      does: [['Log in seconds', 'Using the Bristol scale doctors use to classify.'], ['Score and charts', 'Your month at a glance.'], ['AI report', 'A plain-language 30-day summary.']] },
  },
};

function renderCards() {
  const es = lang === 'es';
  $$('[data-cards]').forEach(grid => {
    grid.innerHTML = grid.dataset.cards.split(',').map(id => {
      const p = PROJECTS[id];
      return `<button type="button" class="proj" data-open="${id}" style="--c:${p.color}">
        <span class="shot"><img src="img/${p.cover}.webp" alt="" loading="lazy"></span><b>${p.name}</b><span>${p[lang].short}</span><i>${es ? 'Ver la ficha →' : 'Open it →'}</i></button>`;
    }).join('') + `<div class="more"><b>+</b><span>${grid.dataset[es ? 'moreEs' : 'moreEn']}</span></div>`;
  });
}

// Ficha de proyecto
const tour = $('#tour');
let siblings = [], current = 0;

function renderTour() {
  const id = siblings[current], p = PROJECTS[id], t = p[lang], es = lang === 'es';
  const next = PROJECTS[siblings[(current + 1) % siblings.length]];
  tour.style.setProperty('--c', p.color);
  tour.innerHTML = `
    <header><div><h3 id="tour-title">${p.name}</h3><p>${t.short}</p></div>
      <button type="button" class="close" data-act="close" aria-label="${es ? 'Cerrar' : 'Close'}">✕</button></header>
    <div class="sheet">
      <div class="gallery${p.tall ? ' tall' : ''}">
        <figure><img src="img/${p.imgs[0]}.webp" alt="${p.name}"></figure>
        ${p.imgs.length > 1 ? `<div class="thumbs">${p.imgs.map((n, i) => `<button type="button" data-img="${n}" aria-label="${es ? 'Imagen' : 'Image'} ${i + 1}" aria-pressed="${!i}"><img src="img/${n}.webp" alt=""></button>`).join('')}</div>` : ''}
      </div>
      <div class="story">
        <h4>${es ? '¿Qué es?' : 'What is it?'}</h4><p class="lead">${t.what}</p>
        <h4>${es ? 'Qué hace' : 'What it does'}</h4>
        <ul>${t.does.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="techs"><h4>${es ? 'Tecnologías usadas' : 'Built with'}</h4>
      <div class="chips">${p.tags.map(x => `<span>${x}</span>`).join('')}</div></div>
    <footer><div class="go">${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">${p.link[es ? 0 : 1]}</a>` : ''}
      <button type="button" data-act="next">${es ? 'Siguiente' : 'Next'}: ${next.name} →</button></div></footer>`;
}

// la ficha se escala para caber entera en la pantalla, sin barra de desplazamiento
function fit() {
  tour.style.zoom = 1;
  tour.style.zoom = Math.min(1, (innerHeight - 16) / tour.scrollHeight);
}
addEventListener('resize', () => tour.open && fit());

main.addEventListener('click', e => {
  const card = e.target.closest('[data-open]');
  if (!card) return;
  siblings = card.closest('[data-cards]').dataset.cards.split(',');
  current = siblings.indexOf(card.dataset.open);
  renderTour();
  tour.showModal();
  fit();
});
tour.addEventListener('click', e => {
  if (e.target === tour) return tour.close(); // clic en el fondo
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.act === 'close') tour.close();
  if (btn.dataset.act === 'next') {
    current = (current + 1) % siblings.length;
    renderTour();
    fit();
    $('[data-act=next]', tour).focus({ preventScroll: true });
  }
  if (btn.dataset.img) {
    $('figure img', tour).src = `img/${btn.dataset.img}.webp`;
    $$('.thumbs button', tour).forEach(b => b.setAttribute('aria-pressed', b === btn));
  }
});

// Entrada: elegir dorsal
const gate = $('#gate');

gate.addEventListener('click', e => {
  const bib = e.target.closest('[data-go]');
  if (!bib) return;
  setMode(bib.dataset.go);
  if (calm) return gate.close();
  const r = bib.getBoundingClientRect();
  gate.style.setProperty('--x', r.left + r.width / 2 + 'px');
  gate.style.setProperty('--y', r.top + r.height / 2 + 'px');
  gate.classList.add('leaving', 'to-' + bib.dataset.go);
  setTimeout(() => gate.close(), 900);
});

function setMode(mode) {
  body.dataset.mode = MODES.includes(mode) ? mode : 'empresa';
  $$('.switch button').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === body.dataset.mode));
  finished = false;
  marks();
  onScroll();
}

function setLang(next) {
  lang = next;
  document.documentElement.lang = next;
  $$('[data-en]').forEach(el => {
    el.dataset.es ??= el.innerHTML;
    el.innerHTML = el.dataset[next];
  });
  $('#lang').textContent = next === 'es' ? 'EN' : 'ES';
  renderCards();
  marks();
  onScroll();
}

const maxScroll = () => document.documentElement.scrollHeight - innerHeight;

// Solo cuentan las secciones visibles del modo actual
function marks() {
  $('#marks').replaceChildren(...$$('main section').filter(s => s.offsetParent).map(s => {
    const a = document.createElement('a');
    a.href = '#' + s.id;
    a.textContent = s.getAttribute(lang === 'en' ? 'data-km-en' : 'data-km');
    a.title = a.textContent;
    const top = s.getBoundingClientRect().top + scrollY;
    a.style.left = Math.min(100, top / maxScroll() * 100) + '%';
    return a;
  }));
}

let finished = false;
function onScroll() {
  const p = Math.min(1, Math.max(0, scrollY / maxScroll()));
  const km = (p * 21.0975).toFixed(1);
  $('#km').innerHTML = (lang === 'es' ? km.replace('.', ',') : km) + ' <small>km</small>';
  $('.top').classList.toggle('solid', scrollY > 60);
  $('.runner').style.left = $('.done').style.width = p * 100 + '%';
  // en cuanto el corredor toca el punto de Contacto
  const goal = Math.min(maxScroll(), $('#meta').getBoundingClientRect().top + scrollY);
  if (scrollY >= goal - 4 && !finished) { finished = true; confetti(); }
}

function confetti() {
  if (calm) return;
  const c = $('#confetti'), g = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const colors = [getComputedStyle(body).getPropertyValue('--accent'), '#f3eee3', '#ffd23f'];
  const bits = Array.from({ length: 160 }, (_, i) => ({
    x: Math.random() * c.width, y: Math.random() * c.height * .6 - c.height * .2,
    vx: Math.random() * 2 - 1, vy: 2 + Math.random() * 4,
    a: Math.random() * 6, color: colors[i % 3],
  }));
  const start = performance.now();
  (function draw(now) {
    g.clearRect(0, 0, c.width, c.height);
    if (now - start > 4500) return;
    for (const b of bits) {
      b.x += b.vx; b.y += b.vy; b.a += .12;
      g.save(); g.translate(b.x, b.y); g.rotate(b.a);
      g.fillStyle = b.color; g.fillRect(-4, -7, 8, 14 * Math.abs(Math.cos(b.a)));
      g.restore();
    }
    requestAnimationFrame(draw);
  })(start);
}

// Apariciones
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  seen.unobserve(e.target);
  e.target.classList.add('in');
}), { threshold: .1 });
$$('.rv').forEach(el => seen.observe(el));

// Parallax de la salida
if (!calm && matchMedia('(hover: hover)').matches) {
  $('.hero').addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5;
    $('.name-back').style.setProperty('--x', x * -50 + 'px');
    $$('.model').forEach(m => m.style.setProperty('--x', x * 18 + 'px'));
    $('.name-front').style.setProperty('--x', x * 34 + 'px');
  });
}

$$('.switch button').forEach(b => b.addEventListener('click', () => {
  scrollTo({ top: 0, behavior: 'instant' });
  setMode(b.dataset.set);
}));
$('#lang').addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', () => { marks(); onScroll(); });
addEventListener('load', () => { marks(); onScroll(); });
document.fonts.ready.then(marks);

renderCards();
const asked = new URLSearchParams(location.search).get('modo');
setMode(asked);
if (!MODES.includes(asked)) {
  gate.showModal();
  gate.focus(); // sin esto el navegador deja marcado el primer dorsal
}
