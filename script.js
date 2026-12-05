'use strict';

const CONFIG = {
  recipientName: 'My Lovey Evanie',
  recipientFullName: 'Merry Evanie Dapar',
  senderName: 'Your Lovey Kelvy',
  facebookUrl: 'https://www.facebook.com/Raiden234/',
  messengerUrl: 'https://m.me/Raiden234',
  music: {
    title: 'Summer Paradise',
    artist: 'Simple Plan feat. Taka from ONE OK ROCK',
    youtubeVideoId: 'QBmTGlUmgpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=QBmTGlUmgpg',
    embedUrl: 'https://www.youtube.com/embed/QBmTGlUmgpg?rel=0&playsinline=1'
  },
  photosDirectory: 'assets/photos/'
};

const PHOTO_DATA = [
  { src: 'photo-01.webp', caption: 'The flowers you bought me for my hard hatting as a PhilSA intern. I still remember how much that gesture meant to me, Love. ♡', alt: 'A selfie together with the blue flowers you bought me for my PhilSA internship hard hatting' },
  { src: 'photo-02.webp', caption: 'The first time I saw you at Redemptorist Church. You looked like an angel the moment I laid my eyes on you.', alt: 'A photograph connected to our first meeting at Redemptorist Church' },
  { src: 'photo-03.webp', caption: 'Our first night out, going home late after roaming around Davao together. I loved having that time with you.', alt: 'Our first night out together, with Davao lights behind us' },
  { src: 'photo-04.webp', caption: 'Our day in Samal felt like our own little Summer Paradise. The blue sea, the ride, and having you beside me made it a day I still wish I could relive.', alt: 'Our island trip to Samal, together on a blue jet ski' },
  { src: 'photo-05.webp', caption: 'Tandag, one year ago. I went there because I wanted to celebrate that day right beside you.', alt: 'A photograph from the day we celebrated together in Tandag' },
  { src: 'photo-06.webp', caption: 'I came to Cotabato to cheer you up when you were homesick during your internship. I wanted you to feel close to someone who cared.', alt: 'A photograph from my visit to Cotabato during your internship' },
  { src: 'photo-07.webp', caption: 'You were afraid of the snake, but you still held it with me so we could have our picture together. I love that memory.', alt: 'Together holding a snake at Davao Crocodile Park' },
  { src: 'photo-09.webp', caption: 'We started the photo-booth session while we were still arguing. The pictures still had to be taken.', alt: 'Our first playful pose in the red photo booth' },
  { src: 'photo-10.webp', caption: 'The staff asked us to leave the argument until after the pictures. We kept going, one pose at a time.', alt: 'Our second playful pose in the red photo booth' },
  { src: 'photo-11.webp', caption: 'Somewhere between the poses, we stopped arguing and started laughing.', alt: 'Our third playful pose in the red photo booth' },
  { src: 'photo-08.webp', caption: 'And our very last picture was me kissing your cheek. That is still one of my favorite little memories. ♡', alt: "The final photo booth picture, with Kelvy kissing Evanie's cheek" }
];

const FLOWER_WISHES = [
  'I wish I could be beside you right now, hold you close, kiss your cheek, and tell you how deeply I love you, Love.',
  'I miss your laugh, your voice, and the little stories about your day. I miss being the person you get to share them with.',
  'I still want to take you on dates, bring you flowers, hold your hand, and make you feel loved in the little everyday ways.',
  'I want to know you as you are today, keep learning your heart, and fall in love with the person you continue to become.',
  'I want us to make new memories, Love, and give ourselves the chance to do things better this time.',
  'I think about seeing you again, hearing your voice, and finally holding you close. I long for that day so much.',
  'I want to stand beside you, pray with you, support your dreams, and thank God for every step we get to take together.',
  'My heart still chooses you, my Lovey Evanie. I love you so much, and I want us to grow into a more patient and mature love, with God guiding us. ❤️'
];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const petalLayer = document.getElementById('petalLayer');
const fireflyLayer = document.getElementById('fireflyLayer');
const welcomeOverlay = document.getElementById('welcomeOverlay');
const openGardenButton = document.getElementById('openGarden');
const musicToggle = document.getElementById('musicToggle');
const youtubePanel = document.getElementById('youtubePanel');
let currentPhoto = 0;
let lastFocusedElement = null;

function makePetals() {
  if (reducedMotion || !petalLayer) return;
  const count = window.innerWidth < 620 ? 10 : 18;
  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.setProperty('--x', `${Math.random() * 100}%`);
    petal.style.setProperty('--size', `${6 + Math.random() * 10}px`);
    petal.style.setProperty('--r', `${Math.random() * 180}deg`);
    petal.style.setProperty('--duration', `${15 + Math.random() * 19}s`);
    petal.style.setProperty('--delay', `${-Math.random() * 30}s`);
    petal.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
    petal.style.setProperty('--opacity', `${0.25 + Math.random() * 0.4}`);
    petalLayer.appendChild(petal);
  }
}

function makeFireflies() {
  if (reducedMotion || !fireflyLayer) return;
  const count = window.innerWidth < 620 ? 12 : 22;
  for (let i = 0; i < count; i += 1) {
    const fly = document.createElement('span');
    fly.className = 'firefly';
    fly.style.setProperty('--x', `${Math.random() * 100}%`);
    fly.style.setProperty('--y', `${8 + Math.random() * 84}%`);
    fly.style.setProperty('--s', `${2 + Math.random() * 3}px`);
    fly.style.setProperty('--duration', `${3 + Math.random() * 5}s`);
    fly.style.setProperty('--delay', `${-Math.random() * 5}s`);
    fly.style.setProperty('--dx', `${-28 + Math.random() * 56}px`);
    fly.style.setProperty('--dy', `${-30 + Math.random() * 60}px`);
    fireflyLayer.appendChild(fly);
  }
}

function createFlower({ left, bottom = 10, height = 170, scale = 1, type = 'rose', wish = '', interactive = false, index = 0 }) {
  const flower = document.createElement(interactive ? 'button' : 'div');
  flower.className = 'flower';
  flower.style.setProperty('--left', `${left}%`);
  flower.style.setProperty('--bottom', `${bottom}px`);
  flower.style.setProperty('--height', `${height}px`);
  flower.style.setProperty('--scale', scale);
  flower.style.setProperty('--grow-delay', `${index * 0.13}s`);
  flower.style.setProperty('--bloom-delay', `${0.7 + index * 0.13}s`);
  if (interactive) {
    flower.type = 'button';
    flower.setAttribute('aria-label', 'Open a personal message from Kelvy');
    flower.dataset.wish = wish;
    flower.addEventListener('click', () => showFlowerMessage(wish, flower));
  } else {
    flower.setAttribute('aria-hidden', 'true');
  }
  const stem = document.createElement('span');
  stem.className = 'flower-stem';
  const leafLeft = document.createElement('span');
  leafLeft.className = 'flower-leaf left';
  const leafRight = document.createElement('span');
  leafRight.className = 'flower-leaf right';
  const head = document.createElement('span');
  head.className = `flower-head ${type}`;
  const petalCount = type === 'tulip' ? 5 : 6;
  for (let p = 0; p < petalCount; p += 1) {
    const petal = document.createElement('i');
    petal.className = 'flower-petal';
    head.appendChild(petal);
  }
  const center = document.createElement('b');
  center.className = 'flower-center';
  head.appendChild(center);
  flower.append(stem, leafLeft, leafRight, head);
  return flower;
}

function populateGardens() {
  const hero = document.getElementById('heroFlowers');
  const interactive = document.getElementById('interactiveFlowers');
  const finale = document.getElementById('finalFlowerBed');
  const finalBloom = document.getElementById('finalFlowers');
  const heroPositions = [8, 20, 31, 42, 55, 67, 79, 91];
  heroPositions.forEach((left, i) => {
    hero.appendChild(createFlower({ left, bottom: 8 + (i % 3) * 7, height: 115 + (i % 4) * 21, scale: .52 + (i % 3) * .12, type: i % 3 === 0 ? 'daisy' : i % 3 === 1 ? 'tulip' : 'rose', index: i }));
  });
  const interactivePositions = [7, 19, 31, 43, 56, 68, 80, 92];
  interactivePositions.forEach((left, i) => {
    interactive.appendChild(createFlower({ left, bottom: 8 + (i % 2) * 8, height: 170 + (i % 4) * 26, scale: .72 + (i % 3) * .12, type: i % 3 === 0 ? 'daisy' : i % 3 === 1 ? 'tulip' : 'rose', wish: FLOWER_WISHES[i], interactive: true, index: i }));
  });
  const finalePositions = [4, 13, 23, 34, 46, 57, 68, 78, 89, 97];
  finalePositions.forEach((left, i) => {
    finale.appendChild(createFlower({ left, bottom: 0 + (i % 3) * 6, height: 140 + (i % 4) * 28, scale: .55 + (i % 3) * .12, type: i % 3 === 0 ? 'daisy' : i % 3 === 1 ? 'tulip' : 'rose', index: i }));
  });
  [18, 37, 63, 82].forEach((left, i) => {
    finalBloom.appendChild(createFlower({ left, bottom: 0, height: 94 + (i % 2) * 16, scale: .58, type: i % 2 ? 'daisy' : 'rose', index: i }));
  });
}

function growFlowers() {
  if (reducedMotion) {
    document.querySelectorAll('.flower').forEach((flower) => flower.classList.add('is-grown'));
    return;
  }
  const groups = [document.getElementById('heroFlowers'), document.getElementById('interactiveFlowers'), document.getElementById('finalFlowerBed'), document.getElementById('finalFlowers')];
  groups.forEach((group, groupIndex) => {
    if (!group) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.flower').forEach((flower) => flower.classList.add('is-grown'));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: groupIndex === 1 ? .06 : .02 });
    observer.observe(group);
  });
}

function showFlowerMessage(message, flower) {
  const box = document.getElementById('flowerMessage');
  if (!box) return;
  box.querySelector('p').textContent = message;
  box.querySelector('.message-hint').textContent = 'a little wish, just for you';
  flower.classList.add('flower-touched');
  window.setTimeout(() => flower.classList.remove('flower-touched'), 550);
}

function setupReveals() {
  const elements = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
  elements.forEach((el) => observer.observe(el));
}

function setupHeader() {
  const header = document.getElementById('topbar');
  const update = () => header.classList.toggle('scrolled', window.scrollY > 20);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function setupLightbox() {
  const box = document.getElementById('lightbox');
  const image = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');
  const count = document.getElementById('lightboxCount');
  const close = document.getElementById('lightboxClose');
  const prev = document.getElementById('lightboxPrev');
  const next = document.getElementById('lightboxNext');
  const buttons = document.querySelectorAll('[data-photo]');

  function renderPhoto() {
    const photo = PHOTO_DATA[currentPhoto];
    image.src = `${CONFIG.photosDirectory}${photo.src}`;
    image.alt = photo.alt;
    caption.textContent = photo.caption;
    count.textContent = `${String(currentPhoto + 1).padStart(2, '0')} / ${PHOTO_DATA.length}`;
  }
  function openPhoto(index) {
    lastFocusedElement = document.activeElement;
    currentPhoto = Math.max(0, Math.min(PHOTO_DATA.length - 1, Number(index)));
    renderPhoto();
    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    close.focus();
  }
  function closePhoto() {
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
  }
  function move(delta) {
    currentPhoto = (currentPhoto + delta + PHOTO_DATA.length) % PHOTO_DATA.length;
    renderPhoto();
  }
  buttons.forEach((button) => button.addEventListener('click', () => openPhoto(button.dataset.photo)));
  close.addEventListener('click', closePhoto);
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  box.addEventListener('click', (event) => { if (event.target === box) closePhoto(); });
  document.addEventListener('keydown', (event) => {
    if (!box.classList.contains('open')) return;
    if (event.key === 'Escape') closePhoto();
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
}

function setupMusic() {
  if (!musicToggle || !youtubePanel) return;
  const frame = youtubePanel.querySelector('iframe');
  const closeButton = document.getElementById('youtubeClose');
  function setOpen(open) {
    youtubePanel.hidden = !open;
    musicToggle.setAttribute('aria-expanded', String(open));
    musicToggle.setAttribute('aria-label', open ? 'Close the YouTube player' : 'Open the YouTube player for Summer Paradise');
    if (open && frame && !frame.getAttribute('src')) {
      frame.setAttribute('src', frame.dataset.src || CONFIG.music.embedUrl);
    }
    if (!open && frame && frame.getAttribute('src')) {
      // Removing the iframe source stops playback immediately when the panel closes.
      frame.setAttribute('src', 'about:blank');
    }
  }
  musicToggle.addEventListener('click', () => setOpen(youtubePanel.hidden));
  if (closeButton) closeButton.addEventListener('click', () => { setOpen(false); musicToggle.focus(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !youtubePanel.hidden) {
      setOpen(false);
      musicToggle.focus();
    }
  });
}

function setupWelcome() {
  openGardenButton.addEventListener('click', () => {
    welcomeOverlay.classList.add('is-closed');
    document.body.classList.remove('locked');
    document.getElementById('top').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    window.setTimeout(() => welcomeOverlay.setAttribute('aria-hidden', 'true'), 1000);
  });
}

function setupFinalScene() {
  const finale = document.getElementById('finale');
  const finalPhoto = document.getElementById('finalPhoto');
  if (!('IntersectionObserver' in window)) {
    finale.classList.add('finale-entered');
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        finale.classList.add('finale-entered');
        if (finalPhoto) finalPhoto.classList.add('is-visible');
        observer.disconnect();
      }
    });
  }, { threshold: .15 });
  observer.observe(finale);
}

function setupGardenReplay() {
  const replay = document.getElementById('gardenReplay');
  if (!replay) return;
  replay.addEventListener('click', () => {
    const flowers = [...document.querySelectorAll('#interactiveFlowers .flower')];
    flowers.forEach((flower) => flower.classList.remove('is-grown'));
    window.setTimeout(() => {
      flowers.forEach((flower, index) => {
        window.setTimeout(() => flower.classList.add('is-grown'), reducedMotion ? 0 : index * 115);
      });
    }, reducedMotion ? 0 : 180);
    const message = document.getElementById('flowerMessage');
    message.querySelector('p').textContent = 'I would choose to make more memories with you, Love. ♡';
    message.querySelector('.message-hint').textContent = 'one more wish for you';
  });
}

function setupPWA() {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('service-worker.js?v=9').catch((error) => {
        console.warn('Service worker registration failed:', error);
      });
    });
  }
}

function init() {
  document.body.classList.add('locked');
  makePetals();
  makeFireflies();
  populateGardens();
  growFlowers();
  setupReveals();
  setupHeader();
  setupLightbox();
  setupMusic();
  setupWelcome();
  setupFinalScene();
  setupGardenReplay();
  setupPWA();
}

document.addEventListener('DOMContentLoaded', init);
