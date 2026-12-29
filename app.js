'use strict';

const SITE_CONFIG = {
  // Temporary construction gate until 10:00 PM Guasave, Sinaloa (UTC-7)
  constructionMode: true,
  openAtISO: '2026-12-28T22:00:00-07:00',

  // First date: January 24, 2026 at 00:00 Mexico CST (UTC-6)
  startYear: 2026,
  startMonth: 0, // January (0-indexed)
  startDay: 24,
  mexicoOffsetMs: -6 * 60 * 60 * 1000,

  // Hash of password verified via hashPass()
  passwordHash: 'b01f1c8d4ebda911',

  // Optional Google Calendar embed URL (kept empty while calendar is private)
  googleCalendarEmbedUrl: ''
};

// Uniform 2xn window-grid photos (12 photos -> 2x6 exact grid)
const PHOTOS = [
  { src: 'photos/recuerdo-01.jpg', alt: 'Recuerdo 1 con Zharia' },
  { src: 'photos/recuerdo-02.jpg', alt: 'Recuerdo 2 con Zharia' },
  { src: 'photos/recuerdo-03.jpg', alt: 'Recuerdo 3 con Zharia' },
  { src: 'photos/recuerdo-04.jpg', alt: 'Recuerdo 4 con Zharia' },
  { src: 'photos/recuerdo-05.jpg', alt: 'Recuerdo 5 con Zharia' },
  { src: 'photos/recuerdo-06.jpg', alt: 'Recuerdo 6 con Zharia' },
  { src: 'photos/recuerdo-07.jpg', alt: 'Recuerdo 7 con Zharia' },
  { src: 'photos/recuerdo-08.jpg', alt: 'Recuerdo 8 con Zharia' },
  { src: 'photos/recuerdo-09.jpg', alt: 'Recuerdo 9 con Zharia' },
  { src: 'photos/recuerdo-10.jpg', alt: 'Recuerdo 10 con Zharia' },
  { src: 'photos/recuerdo-11.jpg', alt: 'Recuerdo 11 con Zharia' },
  { src: 'photos/recuerdo-12.jpg', alt: 'Recuerdo 12 con Zharia' }
];

// Featured last photo (wider, displayed below the 2xn grid)
const FEATURED_PHOTO = {
  src: 'photos/primera-cita.jpg',
  alt: 'Nuestra primera cita de noche',
  caption: 'Gracias por haber sido siempre tú conmigo'
};

// Gantt timeline range: 2027-01-01 to 2027-05-05 (slight cushion after Terapia 6/6 ends 2027-05-03)
const GANTT_RANGE = {
  start: '2027-01-01',
  end: '2027-05-05',
  months: [
    { label: 'Enero', start: '2027-01-01', end: '2027-02-01' },
    { label: 'Febrero', start: '2027-02-01', end: '2027-03-01' },
    { label: 'Marzo', start: '2027-03-01', end: '2027-04-01' },
    { label: 'Abril', start: '2027-04-01', end: '2027-05-01' }
  ]
};

// Goals synced 1-to-1 with the "Metas - Zharia" Google Calendar
const GOALS = [
  {
    title: 'Leer libro Z',
    dateLabel: '1 ene – 31 ene 2027',
    status: 'Mes completo',
    statusClass: 'status-en-marcha',
    barClass: 'bar-pink',
    barLabel: 'Enero completo',
    startDate: '2027-01-01',
    endDate: '2027-02-01',
    eventUrl: 'https://www.google.com/calendar/event?eid=YWo4bGZ1MXZuY29la2hjMDM3Z2R1aWF1MjggODcxM2RjOTY2YjQzZDg2NWE3ZDZjNjI0MGZjZjNlZjJlYzc4YjYzMzQxMGZjZjE1YWM1YTI1NjExMmU3MmEyZEBn'
  },
  {
    title: 'Escrito: cómo me sirve el libro Z en mi relación con Zharia',
    dateLabel: '1 feb – 7 feb 2027',
    status: '1.ª sem. feb',
    statusClass: 'status-constante',
    barClass: 'bar-magenta',
    barLabel: 'S1',
    startDate: '2027-02-01',
    endDate: '2027-02-08',
    eventUrl: 'https://www.google.com/calendar/event?eid=N3Q3Y3FwZzY0dmttOGVnYnMydThnYWx1ZTQgODcxM2RjOTY2YjQzZDg2NWE3ZDZjNjI0MGZjZjNlZjJlYzc4YjYzMzQxMGZjZjE1YWM1YTI1NjExMmU3MmEyZEBn'
  },
  {
    title: 'Ir a terapia (1/6)',
    dateLabel: '15 feb – 21 feb 2027',
    status: '3.ª sem. feb',
    statusClass: 'status-proximo',
    barClass: 'bar-coral',
    barLabel: '1/6',
    startDate: '2027-02-15',
    endDate: '2027-02-22',
    eventUrl: 'https://www.google.com/calendar/event?eid=b3JsOTFtZGQzbHF1YW0wbjI5cHBhdHVsMGcgODcxM2RjOTY2YjQzZDg2NWE3ZDZjNjI0MGZjZjNlZjJlYzc4YjYzMzQxMGZjZjE1YWM1YTI1NjExMmU3MmEyZEBn'
  },
  {
    title: 'Ir a terapia (2/6)',
    dateLabel: '1 mar – 7 mar 2027',
    status: 'Cada 2 sem.',
    statusClass: 'status-proximo',
    barClass: 'bar-coral',
    barLabel: '2/6',
    startDate: '2027-03-01',
    endDate: '2027-03-08',
    eventUrl: 'https://www.google.com/calendar/event?eid=MGM5ZDg5dXM5ZmE2czR2N2kyNjMxYWlhMGcgODcxM2RjOTY2YjQzZDg2NWE3ZDZjNjI0MGZjZjNlZjJlYzc4YjYzMzQxMGZjZjE1YWM1YTI1NjExMmU3MmEyZEBn'
  },
  {
    title: 'Ir a terapia (3/6)',
    dateLabel: '15 mar – 21 mar 2027',
    status: 'Cada 2 sem.',
    statusClass: 'status-proximo',
    barClass: 'bar-coral',
    barLabel: '3/6',
    startDate: '2027-03-15',
    endDate: '2027-03-22',
    eventUrl: 'https://www.google.com/calendar/event?eid=czJzcHR1c2Q4Zm40aXN2b2RnZG1razVqNzQgODcxM2RjOTY2YjQzZDg2NWE3ZDZjNjI0MGZjZjNlZjJlYzc4YjYzMzQxMGZjZjE1YWM1YTI1NjExMmU3MmEyZEBn'
  },
  {
    title: 'Ir a terapia (4/6)',
    dateLabel: '29 mar – 4 abr 2027',
    status: 'Cada 2 sem.',
    statusClass: 'status-proximo',
    barClass: 'bar-coral',
    barLabel: '4/6',
    startDate: '2027-03-29',
    endDate: '2027-04-05',
    eventUrl: 'https://www.google.com/calendar/event?eid=czRub2E0cGVzbXVmYjFjcHBtMjlqdWg0azggODcxM2RjOTY2YjQzZDg2NWE3ZDZjNjI0MGZjZjNlZjJlYzc4YjYzMzQxMGZjZjE1YWM1YTI1NjExMmU3MmEyZEBn'
  },
  {
    title: 'Ir a terapia (5/6)',
    dateLabel: '12 abr – 18 abr 2027',
    status: 'Cada 2 sem.',
    statusClass: 'status-proximo',
    barClass: 'bar-coral',
    barLabel: '5/6',
    startDate: '2027-04-12',
    endDate: '2027-04-19',
    eventUrl: 'https://www.google.com/calendar/event?eid=djlrdGtkaDJlYjFmMWo1bmhmYm1lMTFnNWcgODcxM2RjOTY2YjQzZDg2NWE3ZDZjNjI0MGZjZjNlZjJlYzc4YjYzMzQxMGZjZjE1YWM1YTI1NjExMmU3MmEyZEBn'
  },
  {
    title: 'Ir a terapia (6/6)',
    dateLabel: '26 abr – 2 may 2027',
    status: 'Cada 2 sem.',
    statusClass: 'status-proximo',
    barClass: 'bar-coral',
    barLabel: '6/6',
    startDate: '2027-04-26',
    endDate: '2027-05-03',
    eventUrl: 'https://www.google.com/calendar/event?eid=dWEyNjRxb2QyaTEyYThsYWI2c2xmazNpODAgODcxM2RjOTY2YjQzZDg2NWE3ZDZjNjI0MGZjZjNlZjJlYzc4YjYzMzQxMGZjZjE1YWM1YTI1NjExMmU3MmEyZEBn'
  }
];

function hashPass(str) {
  const s = 'zharia_v1::' + str;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= (c + i * 31);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return ((h1 >>> 0).toString(16).padStart(8, '0')) + ((h2 >>> 0).toString(16).padStart(8, '0'));
}

function mexicoDateToUtcMs(year, month, day, hour = 0, minute = 0, second = 0) {
  return Date.UTC(year, month, day, hour, minute, second) - SITE_CONFIG.mexicoOffsetMs;
}

function computeElapsedFromStart(nowMs) {
  const startMs = mexicoDateToUtcMs(
    SITE_CONFIG.startYear,
    SITE_CONFIG.startMonth,
    SITE_CONFIG.startDay
  );

  if (nowMs <= startMs) {
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let months = 0;
  while (true) {
    const nextMonthIndex = SITE_CONFIG.startMonth + months + 1;
    const candidateYear = SITE_CONFIG.startYear + Math.floor(nextMonthIndex / 12);
    const candidateMonth = ((nextMonthIndex % 12) + 12) % 12;
    const lastDayOfCandidate = new Date(Date.UTC(candidateYear, candidateMonth + 1, 0)).getUTCDate();
    const candidateDay = Math.min(SITE_CONFIG.startDay, lastDayOfCandidate);
    const candidateMs = mexicoDateToUtcMs(candidateYear, candidateMonth, candidateDay);
    if (candidateMs <= nowMs) {
      months += 1;
    } else {
      break;
    }
  }

  const lastAnnivMonthIndex = SITE_CONFIG.startMonth + months;
  const annivYear = SITE_CONFIG.startYear + Math.floor(lastAnnivMonthIndex / 12);
  const annivMonth = ((lastAnnivMonthIndex % 12) + 12) % 12;
  const lastDayOfAnniv = new Date(Date.UTC(annivYear, annivMonth + 1, 0)).getUTCDate();
  const annivDay = Math.min(SITE_CONFIG.startDay, lastDayOfAnniv);
  const annivMs = mexicoDateToUtcMs(annivYear, annivMonth, annivDay);

  let remainingSec = Math.floor((nowMs - annivMs) / 1000);
  const days = Math.floor(remainingSec / 86400);
  remainingSec %= 86400;
  const hours = Math.floor(remainingSec / 3600);
  remainingSec %= 3600;
  const minutes = Math.floor(remainingSec / 60);
  const seconds = remainingSec % 60;

  return { months, days, hours, minutes, seconds };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function isoDayToMs(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

// Export helpers when tested in Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { hashPass, computeElapsedFromStart, SITE_CONFIG, GOALS, PHOTOS, FEATURED_PHOTO };
}

if (typeof document !== 'undefined') {
  const viewConstruction = document.getElementById('view-construction');
  const viewLock = document.getElementById('view-lock');
  const viewMain = document.getElementById('view-main');
  const btnLock = document.getElementById('btn-lock');

  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  const tMonths = document.getElementById('t-months');
  const tDays = document.getElementById('t-days');
  const tHours = document.getElementById('t-hours');
  const tMinutes = document.getElementById('t-minutes');
  const tSeconds = document.getElementById('t-seconds');

  const loginForm = document.getElementById('login-form');
  const passwordInput = document.getElementById('password-input');
  const passwordError = document.getElementById('password-error');
  const togglePasswordBtn = document.getElementById('toggle-password');
  const eyeIconShow = document.getElementById('eye-icon-show');
  const eyeIconHide = document.getElementById('eye-icon-hide');
  const scrollDownBtn = document.getElementById('scroll-down-btn');

  const galleryContainer = document.getElementById('gallery-container');
  const ganttWrapper = document.getElementById('gantt-wrapper');
  const calendarEmbedContainer = document.getElementById('calendar-embed-container');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const SESSION_KEY = 'zharia_unlocked';
  const params = new URLSearchParams(window.location.search);
  const isPreview = params.get('preview') === '1';

  let constructionTimer = null;
  let elapsedTimer = null;

  function showOnly(target) {
    viewConstruction.classList.add('hidden');
    viewLock.classList.add('hidden');
    viewMain.classList.add('hidden');
    btnLock.classList.add('hidden');

    if (target === 'construction') {
      viewConstruction.classList.remove('hidden');
    } else if (target === 'lock') {
      viewLock.classList.remove('hidden');
      setTimeout(() => passwordInput.focus(), 60);
    } else if (target === 'main') {
      viewMain.classList.remove('hidden');
      btnLock.classList.remove('hidden');
      startElapsedClock();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function updateElapsedClock() {
    const elapsed = computeElapsedFromStart(Date.now());
    tMonths.textContent = String(elapsed.months);
    tDays.textContent = String(elapsed.days);
    tHours.textContent = pad2(elapsed.hours);
    tMinutes.textContent = pad2(elapsed.minutes);
    tSeconds.textContent = pad2(elapsed.seconds);
  }

  function startElapsedClock() {
    updateElapsedClock();
    if (elapsedTimer) clearInterval(elapsedTimer);
    elapsedTimer = setInterval(updateElapsedClock, 1000);
  }

  function updateConstructionCountdown() {
    const openAtMs = new Date(SITE_CONFIG.openAtISO).getTime();
    const diffMs = openAtMs - Date.now();
    if (diffMs <= 0) {
      if (constructionTimer) {
        clearInterval(constructionTimer);
        constructionTimer = null;
      }
      showOnly('lock');
      return;
    }

    const totalSec = Math.floor(diffMs / 1000);
    const hours = Math.floor(totalSec / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    cdHours.textContent = pad2(hours);
    cdMinutes.textContent = pad2(minutes);
    cdSeconds.textContent = pad2(seconds);
  }

  function openLightbox(src, alt, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Recuerdo con Zharia';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.remove('hidden');
  }

  function renderGallery() {
    if (!PHOTOS.length && !FEATURED_PHOTO) {
      galleryContainer.innerHTML = `
        <div class="gallery-empty">
          <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="3.5"></rect>
            <path d="M12 15.2s-4-2.5-4-5.2a2.25 2.25 0 0 1 4-1.4 2.25 2.25 0 0 1 4 1.4c0 2.7-4 5.2-4 5.2z"></path>
          </svg>
          <p>Muy pronto aquí aparecerán nuestras fotos de cada cita.</p>
        </div>
      `;
      return;
    }

    galleryContainer.innerHTML = '';

    if (PHOTOS.length) {
      const grid = document.createElement('div');
      grid.className = 'gallery-grid';

      PHOTOS.forEach((photo, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `photo-card collage-${idx + 1}`;
        card.innerHTML = `
          <img src="${photo.src}" alt="${photo.alt || 'Recuerdo con Zharia'}" loading="lazy" />
          ${photo.caption ? `<p class="photo-caption">${photo.caption}</p>` : ''}
        `;
        card.addEventListener('click', () => openLightbox(photo.src, photo.alt, photo.caption));
        grid.appendChild(card);
      });

      galleryContainer.appendChild(grid);
    }

    if (FEATURED_PHOTO) {
      const wrap = document.createElement('div');
      wrap.className = 'featured-photo-wrap';

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'featured-photo-card';
      card.innerHTML = `
        <img src="${FEATURED_PHOTO.src}" alt="${FEATURED_PHOTO.alt}" loading="lazy" />
        <p class="featured-photo-caption">${FEATURED_PHOTO.caption}<span class="featured-heart" aria-hidden="true">♥</span></p>
      `;
      card.addEventListener('click', () =>
        openLightbox(FEATURED_PHOTO.src, FEATURED_PHOTO.alt, FEATURED_PHOTO.caption)
      );

      wrap.appendChild(card);
      galleryContainer.appendChild(wrap);
    }
  }

  function renderGantt() {
    const rangeStartMs = isoDayToMs(GANTT_RANGE.start);
    const rangeEndMs = isoDayToMs(GANTT_RANGE.end);
    const totalMs = rangeEndMs - rangeStartMs;

    const board = document.createElement('div');
    board.className = 'gantt-board';

    const header = document.createElement('div');
    header.className = 'gantt-header';

    const monthsHtml = GANTT_RANGE.months
      .map((m) => {
        const leftPct = ((isoDayToMs(m.start) - rangeStartMs) / totalMs) * 100;
        const widthPct = ((isoDayToMs(m.end) - isoDayToMs(m.start)) / totalMs) * 100;
        return `<span class="gantt-month-label" style="left:${leftPct.toFixed(2)}%; width:${widthPct.toFixed(2)}%;">${m.label}</span>`;
      })
      .join('');

    header.innerHTML = `
      <span>Meta / compromiso</span>
      <div class="gantt-months">${monthsHtml}</div>
      <span>Calendar</span>
    `;
    board.appendChild(header);

    const dividersHtml = GANTT_RANGE.months
      .slice(1)
      .map((m) => {
        const leftPct = ((isoDayToMs(m.start) - rangeStartMs) / totalMs) * 100;
        return `<span class="gantt-divider" style="left:${leftPct.toFixed(2)}%;"></span>`;
      })
      .join('');

    GOALS.forEach((goal) => {
      const startMs = isoDayToMs(goal.startDate);
      const endMs = isoDayToMs(goal.endDate);
      const leftPct = ((startMs - rangeStartMs) / totalMs) * 100;
      const widthPct = ((endMs - startMs) / totalMs) * 100;

      const row = document.createElement('div');
      row.className = 'gantt-row';
      row.innerHTML = `
        <div class="gantt-goal-info">
          <span class="gantt-goal-title">${goal.title}</span>
          <span class="gantt-goal-dates">${goal.dateLabel}</span>
          <span class="gantt-status ${goal.statusClass}">${goal.status}</span>
        </div>
        <div class="gantt-track" aria-label="${goal.title}: ${goal.dateLabel}">
          ${dividersHtml}
          <span class="gantt-bar ${goal.barClass}" style="left:${leftPct.toFixed(2)}%; width:${widthPct.toFixed(2)}%;" title="${goal.title} (${goal.dateLabel})">${goal.barLabel}</span>
        </div>
        <a class="gcal-link" href="${goal.eventUrl}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2.5"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          Ver
        </a>
      `;
      board.appendChild(row);
    });

    const legend = document.createElement('div');
    legend.className = 'gantt-legend';
    legend.innerHTML = `
      <span class="legend-item"><span class="legend-dot bar-pink"></span>Lectura</span>
      <span class="legend-item"><span class="legend-dot bar-magenta"></span>Escrito</span>
      <span class="legend-item"><span class="legend-dot bar-coral"></span>Terapia (cada 2 semanas, 6 sesiones)</span>
    `;

    const note = document.createElement('p');
    note.className = 'gantt-note';
    note.textContent = 'Sincronizado con el calendario «Metas - Zharia» en Google Calendar (enero – mayo 2027).';

    ganttWrapper.innerHTML = '';
    ganttWrapper.appendChild(board);
    ganttWrapper.after(legend, note);

    if (SITE_CONFIG.googleCalendarEmbedUrl) {
      calendarEmbedContainer.innerHTML = `<iframe src="${SITE_CONFIG.googleCalendarEmbedUrl}" title="Calendario de metas para Zharia"></iframe>`;
      calendarEmbedContainer.classList.remove('hidden');
    }
  }

  // Password visibility toggle
  togglePasswordBtn.addEventListener('click', () => {
    const showing = passwordInput.type === 'text';
    passwordInput.type = showing ? 'password' : 'text';
    eyeIconShow.classList.toggle('hidden', !showing);
    eyeIconHide.classList.toggle('hidden', showing);
    togglePasswordBtn.setAttribute('aria-pressed', String(!showing));
    togglePasswordBtn.setAttribute('aria-label', showing ? 'Mostrar contraseña' : 'Ocultar contraseña');
  });

  // Password validation
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = passwordInput.value.trim();

    if (hashPass(val) === SITE_CONFIG.passwordHash) {
      passwordError.classList.add('hidden');
      passwordError.textContent = '';
      sessionStorage.setItem(SESSION_KEY, '1');
      showOnly('main');
    } else {
      passwordError.textContent = 'Incorrecto. Verifica la fecha e intenta de nuevo.';
      passwordError.classList.remove('hidden');
      loginForm.classList.remove('shake');
      void loginForm.offsetWidth;
      loginForm.classList.add('shake');
      passwordInput.select();
    }
  });

  // Lock button
  btnLock.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    if (elapsedTimer) {
      clearInterval(elapsedTimer);
      elapsedTimer = null;
    }
    passwordInput.value = '';
    passwordInput.type = 'password';
    eyeIconShow.classList.remove('hidden');
    eyeIconHide.classList.add('hidden');
    togglePasswordBtn.setAttribute('aria-pressed', 'false');
    passwordError.classList.add('hidden');
    passwordError.textContent = '';
    showOnly('lock');
  });

  // Scroll down button
  scrollDownBtn.addEventListener('click', () => {
    const target = document.getElementById('citas');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Lightbox controls
  lightboxClose.addEventListener('click', () => lightbox.classList.add('hidden'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
      lightbox.classList.add('hidden');
    }
  });

  // Initialize dynamic sections
  renderGallery();
  renderGantt();

  // Route to the right initial view
  const openAtMs = new Date(SITE_CONFIG.openAtISO).getTime();
  const isConstructionActive = SITE_CONFIG.constructionMode && Date.now() < openAtMs && !isPreview;

  if (isConstructionActive) {
    showOnly('construction');
    updateConstructionCountdown();
    constructionTimer = setInterval(updateConstructionCountdown, 1000);
  } else if (sessionStorage.getItem(SESSION_KEY) === '1') {
    showOnly('main');
  } else {
    showOnly('lock');
  }
}
