'use strict';

// ════════════════════════════════════════════════════
//  WORKOUT DATA — loaded from data.js (script tag before this file)
// ════════════════════════════════════════════════════

// ════════════════════════════════════════════════════
//  STORAGE
// ════════════════════════════════════════════════════

const SK_X        = 'repsx_xvalue';
const SK_XPULL    = 'repsx_xpull';
const SK_SESSIONS = 'repsx_sessions';
const SK_PRs      = 'repsx_prs';

const loadX        = ()  => parseInt(localStorage.getItem(SK_X)) || 10;
const saveX        = v   => localStorage.setItem(SK_X, v);
const loadXPull    = ()  => parseInt(localStorage.getItem(SK_XPULL)) || 5;
const saveXPull    = v   => localStorage.setItem(SK_XPULL, v);
const loadSessions = ()  => { try { return JSON.parse(localStorage.getItem(SK_SESSIONS)) || []; } catch { return []; } };
const saveSessions = arr => localStorage.setItem(SK_SESSIONS, JSON.stringify(arr));
const loadPRs      = ()  => { try { return JSON.parse(localStorage.getItem(SK_PRs)) || {}; } catch { return {}; } };
const savePRs      = obj => localStorage.setItem(SK_PRs, JSON.stringify(obj));

// ════════════════════════════════════════════════════
//  STATE
// ════════════════════════════════════════════════════

let xValue   = loadX();
let xPull    = loadXPull();
let sessions = loadSessions();
let prs      = loadPRs();
let workout  = null;

let elapsedInterval = null;
let elapsedSeconds  = 0;
let restInterval    = null;
let restOnComplete  = null;
let restState       = null; // { remaining, total }
let timedState      = null; // { exIdx, setIdx, interval, remaining }

// ════════════════════════════════════════════════════
//  UTILS
// ════════════════════════════════════════════════════

const $       = id  => document.getElementById(id);
const fmt2    = n   => String(n).padStart(2, '0');
const fmtTime = s   => `${Math.floor(s / 60)}:${fmt2(s % 60)}`;
const uid     = ()  => Math.random().toString(36).slice(2, 9);

function fmtDuration(s) {
  if (s >= 60) return `${Math.floor(s / 60)}m${s % 60 > 0 ? ' ' + s % 60 + 's' : ''}`;
  return `${s}s`;
}

function showView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

// ════════════════════════════════════════════════════
//  AUDIO / HAPTICS
// ════════════════════════════════════════════════════

function beep(freq, dur) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = freq; o.type = 'sine';
    g.gain.setValueAtTime(0.18, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch {}
}

function beepDone()   { beep(1000, 0.1); setTimeout(() => beep(1200, 0.12), 130); if (navigator.vibrate) navigator.vibrate([80, 40, 80]); }
function beepRest()   { beep(600, 0.35); if (navigator.vibrate) navigator.vibrate(150); }
function beepEndRest(){ beep(880, 0.1); setTimeout(() => beep(1100, 0.1), 120); setTimeout(() => beep(1300, 0.15), 240); if (navigator.vibrate) navigator.vibrate([100, 60, 100, 60, 150]); }

// ════════════════════════════════════════════════════
//  REST TIMER
// ════════════════════════════════════════════════════

const REST_C = 2 * Math.PI * 50; // circumference r=50

function showRestTimer(seconds, onComplete) {
  if (!seconds) return;
  hideRestTimer();

  restOnComplete = onComplete || null;
  restState = { remaining: seconds, total: seconds };

  const fg    = $('rest-ring-fg');
  const num   = $('rest-num');
  const sheet = $('rest-sheet');

  fg.style.strokeDasharray  = REST_C;
  fg.style.strokeDashoffset = '0';
  num.textContent = fmtTime(seconds);
  sheet.classList.remove('hidden');
  $('wk-scroll').style.paddingBottom = '220px';
  beepRest();

  restInterval = setInterval(() => {
    restState.remaining--;
    num.textContent = fmtTime(restState.remaining);
    fg.style.strokeDashoffset = REST_C * (1 - restState.remaining / restState.total);
    if (restState.remaining <= 0) {
      hideRestTimer();
      beepEndRest();
      sendRestNotification();
      if (restOnComplete) restOnComplete();
    }
  }, 1000);
}

function hideRestTimer() {
  if (restInterval) { clearInterval(restInterval); restInterval = null; }
  restOnComplete = null;
  restState = null;
  $('rest-sheet').classList.add('hidden');
  if ($('wk-scroll')) $('wk-scroll').style.paddingBottom = '24px';
}

function adjustRest(delta) {
  if (!restState) return;
  restState.remaining = Math.max(1, restState.remaining + delta);
  restState.total     = Math.max(1, restState.total + delta);
  $('rest-num').textContent = fmtTime(restState.remaining);
  $('rest-ring-fg').style.strokeDashoffset = REST_C * (1 - restState.remaining / restState.total);
}

function sendRestNotification() {
  if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
    new Notification('REPS X — ¡Listo!', {
      body: 'Descanso terminado, siguiente set 💪',
      icon: './icon.svg',
      silent: true,
    });
  }
}

// ════════════════════════════════════════════════════
//  BUILD WORKOUT OBJECT
// ════════════════════════════════════════════════════

function buildWorkout(dayId) {
  const plan        = DAYS[dayId];
  const lastSession = [...sessions].reverse().find(s => s.dayId === dayId);
  return {
    dayId,
    dayTitle: `Día ${dayId} — ${plan.title}`,
    startTime: Date.now(),
    exercises: plan.exercises.map((ex, ei) => {
      const lastEx = lastSession?.exercises?.[ei];
      return {
        id:           uid(),
        name:         ex.name,
        part:         ex.part,
        note:         ex.note || '',
        type:         ex.type,
        restAfterSet: ex.restAfterSet,
        sets: ex.defaultSets(ex.useXPull ? xPull : xValue).map((s, si) => ({
          id:        uid(),
          target:    s.target,
          duration:  s.duration,
          actual:    null,
          completed: false,
          _inputVal: lastEx?.sets?.[si]?.actual ?? undefined,
        })),
      };
    }),
  };
}

// ════════════════════════════════════════════════════
//  RENDER — WORKOUT
// ════════════════════════════════════════════════════

function renderWorkout() {
  $('wk-day-label').textContent = workout.dayTitle;
  const scroll = $('wk-scroll');

  scroll.innerHTML = workout.exercises.map((ex, ei) => `
    <div class="ex-card" id="ex-${ex.id}">
      <div class="ex-card-top">
        <span class="ex-part">${ex.part}</span>
        <h3 class="ex-name">${ex.name}</h3>
        ${ex.note ? `<p class="ex-note">${ex.note}</p>` : ''}
      </div>
      <div class="sets-wrap" id="sets-${ex.id}">
        ${renderSetsTable(ex, ei)}
      </div>
      <button class="btn-add-set" data-ei="${ei}">+ Agregar set</button>
    </div>
  `).join('');
}

function renderSetsTable(ex, ei) {
  const isT = ex.type === 'timed';
  return `
    <div class="sets-head">
      <span>Set</span>
      <span>${isT ? 'Duración' : 'Objetivo'}</span>
      <span>Hecho</span>
      <span></span>
    </div>
    ${ex.sets.map((set, si) => renderSetRow(ex, ei, set, si)).join('')}
  `;
}

function renderSetRow(ex, ei, set, si) {
  if (set.completed) {
    const display = ex.type === 'timed' ? fmtDuration(set.duration) : set.actual;
    return `
      <div class="set-row done" id="set-${set.id}">
        <span class="set-num">${si + 1}</span>
        <span class="set-target">${ex.type === 'timed' ? fmtDuration(set.duration) : set.target}</span>
        <span class="set-actual">${display}</span>
        <span class="set-check">✓</span>
      </div>`;
  }

  if (ex.type === 'timed') {
    const isRunning = timedState && timedState.exIdx === ei && timedState.setIdx === si;
    return `
      <div class="set-row" id="set-${set.id}">
        <span class="set-num">${si + 1}</span>
        <span class="set-target">${fmtDuration(set.duration)}</span>
        <span class="set-actual dim">—</span>
        ${isRunning
          ? `<span class="set-countdown" id="tcnt-${ei}-${si}">...</span>`
          : `<button class="btn-set-start" data-ei="${ei}" data-si="${si}">▶ Start</button>`
        }
      </div>`;
  }

  const val = set._inputVal !== undefined ? set._inputVal : set.target;
  return `
    <div class="set-row" id="set-${set.id}">
      <span class="set-num">${si + 1}</span>
      <span class="set-target dim">${set.target}</span>
      <input class="set-input" type="number" inputmode="numeric"
        value="${val}" min="0" max="999"
        data-ei="${ei}" data-si="${si}">
      <button class="btn-set-done" data-ei="${ei}" data-si="${si}">✓ Done</button>
    </div>`;
}

function rerenderSets(ei) {
  const ex = workout.exercises[ei];
  const wrap = $(`sets-${ex.id}`);
  if (!wrap) return;
  wrap.innerHTML = renderSetsTable(ex, ei);
  updateFinishBtn();
}

function updateFinishBtn() {
  const allDone = workout.exercises.every(ex => ex.sets.every(s => s.completed));
  $('btn-finish-wk').classList.toggle('all-done', allDone);
}

// ════════════════════════════════════════════════════
//  WORKOUT EVENTS (delegated)
// ════════════════════════════════════════════════════

function attachWorkoutEvents() {
  const scroll = $('wk-scroll');

  scroll.addEventListener('click', e => {
    const doneBtn = e.target.closest('.btn-set-done');
    if (doneBtn) { completeRepSet(+doneBtn.dataset.ei, +doneBtn.dataset.si); return; }

    const startBtn = e.target.closest('.btn-set-start');
    if (startBtn) { startTimedSet(+startBtn.dataset.ei, +startBtn.dataset.si); return; }

    const addBtn = e.target.closest('.btn-add-set');
    if (addBtn) { addSet(+addBtn.dataset.ei); return; }
  });

  scroll.addEventListener('input', e => {
    const inp = e.target.closest('.set-input');
    if (inp) {
      const ei = +inp.dataset.ei, si = +inp.dataset.si;
      workout.exercises[ei].sets[si]._inputVal = parseInt(inp.value) || 0;
    }
  });
}

// ════════════════════════════════════════════════════
//  SET ACTIONS
// ════════════════════════════════════════════════════

function completeRepSet(ei, si) {
  const ex  = workout.exercises[ei];
  const set = ex.sets[si];
  const inp = document.querySelector(`.set-input[data-ei="${ei}"][data-si="${si}"]`);
  set.actual    = inp ? (parseInt(inp.value) || 0) : set.target;
  set.completed = true;

  if (set.actual > 0 && (!prs[ex.name] || set.actual > prs[ex.name])) {
    prs[ex.name] = set.actual;
    savePRs(prs);
    showPRToast(ex.name);
  }

  rerenderSets(ei);
  beepDone();
  scrollToNextExercise(ei);
  if (ex.restAfterSet > 0) showRestTimer(ex.restAfterSet);
}

function scrollToNextExercise(doneEi) {
  if (!workout.exercises[doneEi].sets.every(s => s.completed)) return;
  const nextEi = workout.exercises.findIndex((ex, i) => i > doneEi && ex.sets.some(s => !s.completed));
  if (nextEi === -1) return;
  const card = $(`ex-${workout.exercises[nextEi].id}`);
  if (card) setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
}

function showPRToast(name) {
  const t = document.createElement('div');
  t.className = 'pr-toast';
  t.textContent = `🏅 Nuevo récord: ${name}`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function startTimedSet(ei, si) {
  if (timedState) { clearInterval(timedState.interval); }
  const ex  = workout.exercises[ei];
  const set = ex.sets[si];
  timedState = { exIdx: ei, setIdx: si, remaining: set.duration };
  rerenderSets(ei);

  timedState.interval = setInterval(() => {
    timedState.remaining--;
    const el = $(`tcnt-${ei}-${si}`);
    if (el) el.textContent = timedState.remaining + 's';
    if (timedState.remaining <= 0) {
      clearInterval(timedState.interval);
      timedState = null;
      set.completed = true;
      set.actual    = set.duration;
      rerenderSets(ei);
      beepDone();
      if (ex.restAfterSet > 0) showRestTimer(ex.restAfterSet);
    }
  }, 1000);
}

function addSet(ei) {
  const ex   = workout.exercises[ei];
  const last = ex.sets[ex.sets.length - 1];
  ex.sets.push({
    id:        uid(),
    target:    last ? (last.target || 10) : 10,
    duration:  last ? (last.duration || 30) : 30,
    actual:    null,
    completed: false,
    _inputVal: undefined,
  });
  rerenderSets(ei);
}

// ════════════════════════════════════════════════════
//  RENDER — HOME
// ════════════════════════════════════════════════════

function renderHome() {
  $('xp-val').textContent = xValue;
  $('xl-val').textContent = xPull;

  const doneDayIds = new Set(sessions.map(s => s.dayId));
  const nextDayId  = Object.keys(DAYS).map(Number).sort((a, b) => a - b)
    .find(id => !DAYS[id].rest && !doneDayIds.has(id));

  const grid = $('day-grid');
  grid.innerHTML = Object.entries(DAYS).map(([id, day]) => {
    const idN   = parseInt(id);
    const count = sessions.filter(s => s.dayId === idN).length;
    if (day.rest) {
      return `
        <div class="day-btn rest-day">
          <div class="day-btn-top"><span class="day-num">Día ${idN}</span></div>
          <span class="day-title-label">${day.title}</span>
          <span class="rest-icon">🌙</span>
        </div>`;
    }
    const isNext = idN === nextDayId;
    return `
      <div class="day-btn${isNext ? ' next-day' : ''}" data-day="${idN}" role="button" tabindex="0">
        <div class="day-btn-top">
          <span class="day-num">Día ${idN}</span>
          ${count > 0 ? `<span class="done-badge">${count}✓</span>` : isNext ? '<span class="next-badge">Siguiente</span>' : ''}
        </div>
        <span class="day-title-label">${day.title}</span>
        <span class="ex-count">${day.exercises.length} ejercicios</span>
      </div>`;
  }).join('');

  grid.querySelectorAll('.day-btn:not(.rest-day)').forEach(btn => {
    const dayId = parseInt(btn.dataset.day);
    btn.addEventListener('click', () => startWorkout(dayId));

    let pressTimer;
    btn.addEventListener('touchstart', () => {
      pressTimer = setTimeout(() => {
        pressTimer = null;
        if (confirm(`¿Marcar Día ${dayId} como completado sin entrenar?`)) {
          markDayDone(dayId);
        }
      }, 600);
    }, { passive: true });
    btn.addEventListener('touchend',  () => clearTimeout(pressTimer));
    btn.addEventListener('touchmove', () => clearTimeout(pressTimer));
  });
}

// ════════════════════════════════════════════════════
//  RENDER — HISTORY
// ════════════════════════════════════════════════════

function computeStreak() {
  if (!sessions.length) return 0;
  const toDay  = ts => { const d = new Date(ts); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
  const ms1d   = 86400000;
  const today  = toDay(Date.now());
  const unique = [...new Set(sessions.map(s => toDay(s.savedAt)))].sort((a, b) => b - a);
  if (unique[0] !== today && unique[0] !== today - ms1d) return 0;
  let streak = 1;
  for (let i = 1; i < unique.length; i++) {
    if (unique[i - 1] - unique[i] === ms1d) streak++;
    else break;
  }
  return streak;
}

function renderHistory() {
  const list        = $('hist-list');
  const totalSets   = sessions.reduce((a, s) =>
    a + s.exercises.reduce((b, ex) => b + ex.sets.filter(st => st.completed).length, 0), 0);
  const streak      = computeStreak();

  const statsHtml = `
    <div class="summary-stats" style="margin-bottom:20px">
      <div class="stat-box"><span class="stat-val">${sessions.length}</span><span class="stat-lbl">Entrenos</span></div>
      <div class="stat-box"><span class="stat-val">${streak}</span><span class="stat-lbl">Racha</span></div>
      <div class="stat-box"><span class="stat-val">${totalSets}</span><span class="stat-lbl">Sets totales</span></div>
    </div>`;

  if (!sessions.length) {
    list.innerHTML = statsHtml + '<p class="empty-hist">Todavía no tienes entrenamientos registrados.</p>';
    return;
  }
  list.innerHTML = statsHtml + [...sessions].reverse().map((s, i) => {
    const originalIdx = sessions.length - 1 - i;
    const d       = new Date(s.savedAt);
    const dateStr = d.toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' });
    const sets    = s.exercises.reduce((a, ex) => a + ex.sets.filter(st => st.completed).length, 0);
    return `
      <div class="hist-item" data-idx="${originalIdx}" role="button">
        <div class="hist-left">
          <span class="hist-day">${s.dayTitle}</span>
          <span class="hist-date dim">${dateStr}</span>
        </div>
        <div class="hist-right">
          <span class="hist-stat">${sets} sets</span>
          <span class="hist-stat dim">${fmtTime(s.duration || 0)}</span>
        </div>
      </div>`;
  }).join('');

  list.querySelectorAll('.hist-item').forEach(item => {
    item.addEventListener('click', () => {
      renderSessionDetail(sessions[+item.dataset.idx]);
      showView('view-session-detail');
    });
  });
}

function renderSessionDetail(session) {
  $('detail-title').textContent = session.dayTitle;
  const d       = new Date(session.savedAt);
  const dateStr = d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });

  let html = `<p class="dim" style="font-size:12px;margin-bottom:16px">${dateStr} · ${fmtTime(session.duration || 0)}</p>`;

  html += session.exercises.map(ex => {
    const done = ex.sets.filter(s => s.completed);
    if (!done.length) return '';
    return `
      <div class="ex-card" style="margin-bottom:12px">
        <div class="ex-card-top" style="margin-bottom:10px">
          <span class="ex-part">${ex.part}</span>
          <h3 class="ex-name">${ex.name}</h3>
        </div>
        <div class="sets-head">
          <span>Set</span><span>Objetivo</span><span>Hecho</span><span></span>
        </div>
        ${done.map((s, i) => `
          <div class="set-row done">
            <span class="set-num">${i + 1}</span>
            <span class="set-target">${s.target ?? '—'}</span>
            <span class="set-actual">${s.actual ?? '—'}</span>
            <span class="set-check">✓</span>
          </div>`).join('')}
      </div>`;
  }).filter(Boolean).join('');

  if (session.note) {
    html += `
      <div class="card" style="padding:12px 16px;margin-top:4px;margin-bottom:12px">
        <p style="font-size:11px;font-weight:700;color:var(--dim);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px">Nota</p>
        <p style="font-size:14px;line-height:1.5">${session.note}</p>
      </div>`;
  }

  $('detail-scroll').innerHTML = html;
}

// ════════════════════════════════════════════════════
//  RENDER — SUMMARY
// ════════════════════════════════════════════════════

function renderSummary() {
  if (!workout) return;
  const duration  = workout._duration ?? Math.round((Date.now() - workout.startTime) / 1000);
  const totalSets = workout.exercises.reduce((a, ex) => a + ex.sets.filter(s => s.completed).length, 0);
  const totalReps = workout.exercises.reduce((a, ex) =>
    a + ex.sets.filter(s => s.completed && s.actual).reduce((b, s) => b + (s.actual || 0), 0), 0);

  $('summary-sub').textContent = workout.dayTitle;
  $('summary-stats').innerHTML = `
    <div class="stat-box"><span class="stat-val">${fmtTime(duration)}</span><span class="stat-lbl">Duración</span></div>
    <div class="stat-box"><span class="stat-val">${workout.exercises.length}</span><span class="stat-lbl">Ejercicios</span></div>
    <div class="stat-box"><span class="stat-val">${totalSets}</span><span class="stat-lbl">Sets</span></div>
    <div class="stat-box"><span class="stat-val">${totalReps}</span><span class="stat-lbl">Reps</span></div>
  `;
  $('session-note').value = '';

  $('btn-save-session').onclick = () => {
    const dur  = workout._duration ?? Math.round((Date.now() - workout.startTime) / 1000);
    const note = $('session-note').value.trim();
    sessions.push({
      id:        uid(),
      dayId:     workout.dayId,
      dayTitle:  workout.dayTitle,
      savedAt:   Date.now(),
      duration:  dur,
      note,
      exercises: workout.exercises.map(ex => ({
        name: ex.name,
        part: ex.part,
        sets: ex.sets.map(s => ({ target: s.target, actual: s.actual, completed: s.completed })),
      })),
    });
    saveSessions(sessions);
    stopWorkoutCleanup();
    renderHome();
    renderHistory();
    showView('view-history');
  };

  $('btn-discard').onclick = () => {
    stopWorkoutCleanup();
    renderHome();
    showView('view-home');
  };
}

// ════════════════════════════════════════════════════
//  WORKOUT LIFECYCLE
// ════════════════════════════════════════════════════

function markDayDone(dayId) {
  const plan = DAYS[dayId];
  sessions.push({
    id:        uid(),
    dayId,
    dayTitle:  `Día ${dayId} — ${plan.title}`,
    savedAt:   Date.now(),
    duration:  0,
    note:      'Marcado como completado',
    exercises: [],
  });
  saveSessions(sessions);
  renderHome();
}

function startWorkout(dayId) {
  workout        = buildWorkout(dayId);
  elapsedSeconds = 0;
  if (elapsedInterval) clearInterval(elapsedInterval);
  elapsedInterval = setInterval(() => {
    elapsedSeconds++;
    $('wk-elapsed').textContent = fmtTime(elapsedSeconds);
  }, 1000);
  renderWorkout();
  attachWorkoutEvents();
  updateFinishBtn();
  showView('view-workout');
}

function stopWorkoutCleanup() {
  if (elapsedInterval) { clearInterval(elapsedInterval); elapsedInterval = null; }
  if (timedState)      { clearInterval(timedState.interval); timedState = null; }
  hideRestTimer();
  workout = null;
}

// ════════════════════════════════════════════════════
//  INIT
// ════════════════════════════════════════════════════

function init() {
  renderHome();

  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }

  // X steppers
  $('xp-dec').addEventListener('click', () => {
    if (xValue > 1) { xValue--; saveX(xValue); renderHome(); }
  });
  $('xp-inc').addEventListener('click', () => {
    xValue++; saveX(xValue); renderHome();
  });
  $('xl-dec').addEventListener('click', () => {
    if (xPull > 1) { xPull--; saveXPull(xPull); renderHome(); }
  });
  $('xl-inc').addEventListener('click', () => {
    xPull++; saveXPull(xPull); renderHome();
  });

  // History
  $('btn-history').addEventListener('click', () => { renderHistory(); showView('view-history'); });
  $('hist-back').addEventListener('click', () => showView('view-home'));

  // Session detail
  $('detail-back').addEventListener('click', () => { renderHistory(); showView('view-history'); });

  // Workout
  $('btn-abandon').addEventListener('click', () => {
    if (confirm('¿Salir? El progreso no se guardará.')) {
      stopWorkoutCleanup();
      renderHome();
      showView('view-home');
    }
  });
  $('btn-finish-wk').addEventListener('click', () => {
    if (elapsedInterval) { clearInterval(elapsedInterval); elapsedInterval = null; }
    if (timedState)      { clearInterval(timedState.interval); timedState = null; }
    hideRestTimer();
    workout._duration = elapsedSeconds;
    renderSummary();
    showView('view-summary');
  });

  // Rest controls
  $('btn-skip-rest').addEventListener('click', hideRestTimer);
  $('rest-minus').addEventListener('click', () => adjustRest(-30));
  $('rest-plus').addEventListener('click',  () => adjustRest(+30));
}

document.addEventListener('DOMContentLoaded', init);
