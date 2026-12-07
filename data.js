'use strict';

const DAYS = {

  // ─── DAY 1 — Push / Core ───────────────────────────────────────────────────
  1: {
    title: 'Push / Core',
    exercises: [
      {
        name: 'Standard Push Ups',
        part: 'Part 1 — Push + Plank',
        note: 'Descansa 30s, luego plank. 1-2 min entre supersets.',
        type: 'reps',
        restAfterSet: 30,
        defaultSets: x => [
          { target: x + 5 },
          { target: x + 4 },
          { target: x + 3 },
          { target: x + 2 },
          { target: x + 1 },
          { target: x },
        ],
      },
      {
        name: 'Plank Hold',
        part: 'Part 1 — Push + Plank',
        type: 'timed',
        restAfterSet: 90,
        defaultSets: () => [
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
        ],
      },
      {
        name: 'Hanging Knee Raises',
        part: 'Part 2 — Rodillas + Laterales',
        note: '5 rondas. Lleva las rodillas al pecho. Descanso 30s-1min.',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Lateral Walking Push Ups',
        part: 'Part 2 — Rodillas + Laterales',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Sit Ups',
        part: 'Part 3 — Core Circuit',
        note: 'Sin descanso entre ejercicios. 30s-1min entre rondas.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Lying Leg Raises',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Side Plank Raises (izquierda)',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Side Plank Raises (derecha)',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Flutter Kicks',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 30,
        defaultSets: () => [
          { target: 20 },
          { target: 20 },
          { target: 20 },
        ],
      },
    ],
  },

  // ─── DAY 2 — Pull & Legs ──────────────────────────────────────────────────
  2: {
    title: 'Pull & Legs',
    exercises: [
      {
        name: 'Normal Pull Ups',
        part: 'Part 1',
        note: 'Descanso 1-2 min.',
        type: 'reps',
        restAfterSet: 90,
        useXPull: true,
        defaultSets: x => [
          { target: x + 1 },
          { target: x + 1 },
          { target: x + 1 },
          { target: x + 1 },
          { target: x + 1 },
          { target: x + 1 },
        ],
      },
      {
        name: 'Bodyweight Squats',
        part: 'Part 1',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
        ],
      },
      {
        name: 'Hammer Pull Ups (Neutral Grip)',
        part: 'Part 2',
        note: 'Descansa cuando estés listo.',
        type: 'reps',
        restAfterSet: 60,
        useXPull: true,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Walking Lunges',
        part: 'Part 2',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: () => [
          { target: 30 },
          { target: 30 },
          { target: 30 },
          { target: 30 },
          { target: 30 },
        ],
      },
      {
        name: 'Australian Pull Ups (Supinated)',
        part: 'Part 3',
        note: '10-15 reps según nivel. Descanso 1-3 min.',
        type: 'reps',
        restAfterSet: 120,
        defaultSets: () => [
          { target: 12 },
          { target: 12 },
          { target: 12 },
          { target: 12 },
          { target: 12 },
        ],
      },
    ],
  },

  // ─── DAY 3 — REST ─────────────────────────────────────────────────────────
  3: { title: 'Descanso', rest: true },

  // ─── DAY 4 — Cardio / Resistencia ─────────────────────────────────────────
  4: {
    title: 'Cardio / Resistencia',
    exercises: [
      {
        name: 'Handstand Wall Kick Ups',
        part: 'Part 1',
        note: '10 min continuo AMRAP. Descansa cuando necesites.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 600 }],
      },
      {
        name: 'Pull Ups / Assisted Pull Ups',
        part: 'Part 2',
        note: '10 min continuo.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 600 }],
      },
      {
        name: 'Push Ups',
        part: 'Part 3',
        note: '10 min continuo AMRAP.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 600 }],
      },
    ],
  },

  // ─── DAY 5 — REST ─────────────────────────────────────────────────────────
  5: { title: 'Descanso', rest: true },

  // ─── DAY 6 — Push & Core ──────────────────────────────────────────────────
  6: {
    title: 'Push & Core',
    exercises: [
      {
        name: 'Lateral Walking Push Ups',
        part: 'Part 1 — Push Circuit',
        note: 'Ronda 1: X reps + 20 sit-ups. Ronda 2: X reps + 10 knee raises. Ronda 3: X-2 reps + 5 knee raises + 10 sit-ups. Descanso 1-2 min entre ejercicios, 3-5 min entre rondas.',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: Math.max(x - 2, 1) },
        ],
      },
      {
        name: 'T-Push Ups',
        part: 'Part 1 — Push Circuit',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: Math.max(x - 2, 1) },
        ],
      },
      {
        name: 'Shoulder Tap Push Ups',
        part: 'Part 1 — Push Circuit',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: Math.max(x - 2, 1) },
        ],
      },
      {
        name: 'Wide Push Ups',
        part: 'Part 1 — Push Circuit',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: Math.max(x - 2, 1) },
        ],
      },
      {
        name: 'Plank Hold',
        part: 'Part 2 — Plank Series',
        note: '2 rondas unbroken: Plank 30s → Side Plank izq 30s → Side Plank der 30s.',
        type: 'timed',
        restAfterSet: 5,
        defaultSets: () => [
          { duration: 30 },
          { duration: 30 },
        ],
      },
      {
        name: 'Side Plank Hold (izquierda)',
        part: 'Part 2 — Plank Series',
        type: 'timed',
        restAfterSet: 5,
        defaultSets: () => [
          { duration: 30 },
          { duration: 30 },
        ],
      },
      {
        name: 'Side Plank Hold (derecha)',
        part: 'Part 2 — Plank Series',
        type: 'timed',
        restAfterSet: 60,
        defaultSets: () => [
          { duration: 30 },
          { duration: 30 },
        ],
      },
    ],
  },

  // ─── DAY 7 — Pull & Legs ──────────────────────────────────────────────────
  7: {
    title: 'Pull & Legs',
    exercises: [
      {
        name: 'Normal Pull Ups',
        part: 'Part 1',
        type: 'reps',
        restAfterSet: 90,
        useXPull: true,
        defaultSets: x => [
          { target: x + 2 },
          { target: x + 2 },
          { target: x + 1 },
          { target: x + 1 },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Bodyweight Squats',
        part: 'Part 1',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 15 },
          { target: 15 },
          { target: 20 },
          { target: 20 },
        ],
      },
      {
        name: 'Hammer Pull Ups (Neutral Grip)',
        part: 'Part 2',
        type: 'reps',
        restAfterSet: 60,
        useXPull: true,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Walking Lunges',
        part: 'Part 2',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: () => [
          { target: 30 },
          { target: 30 },
          { target: 30 },
          { target: 30 },
          { target: 30 },
        ],
      },
      {
        name: 'Australian Pull Ups (Supinated)',
        part: 'Part 3',
        note: '1-2s pausa en el top. Descanso 1-3 min.',
        type: 'reps',
        restAfterSet: 120,
        defaultSets: () => [
          { target: 12 },
          { target: 12 },
          { target: 12 },
          { target: 12 },
          { target: 12 },
        ],
      },
    ],
  },

  // ─── DAY 8 — REST ─────────────────────────────────────────────────────────
  8: { title: 'Descanso', rest: true },

  // ─── DAY 9 — Cardio / Resistencia ─────────────────────────────────────────
  9: {
    title: 'Cardio / Resistencia',
    exercises: [
      {
        name: 'Handstand Wall Kick Ups',
        part: 'Part 1',
        note: '10 min. Mejora tus reps vs el Día 4.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 600 }],
      },
      {
        name: 'Pull Ups / Assisted Pull Ups',
        part: 'Part 2',
        note: '10 min continuo.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 600 }],
      },
      {
        name: 'Australian Pull Ups (Supinated)',
        part: 'Part 3',
        note: '10-15 reps. Descanso 1-3 min.',
        type: 'reps',
        restAfterSet: 120,
        defaultSets: () => [
          { target: 12 },
          { target: 12 },
          { target: 12 },
          { target: 12 },
          { target: 12 },
        ],
      },
    ],
  },

  // ─── DAY 10 — REST ────────────────────────────────────────────────────────
  10: { title: 'Descanso', rest: true },

  // ─── DAY 11 — Push & Core ─────────────────────────────────────────────────
  11: {
    title: 'Push & Core',
    exercises: [
      {
        name: 'Standard Push Ups',
        part: 'Part 1 — Push + Plank',
        note: 'Directo al plank sin descanso. 1-2 min antes del siguiente set.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: x => [
          { target: x + 5 },
          { target: x + 4 },
          { target: x + 3 },
          { target: x + 3 },
          { target: x + 3 },
          { target: x + 3 },
        ],
      },
      {
        name: 'Plank Hold',
        part: 'Part 1 — Push + Plank',
        type: 'timed',
        restAfterSet: 90,
        defaultSets: () => [
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
        ],
      },
      {
        name: 'Hanging Knee Raises',
        part: 'Part 2',
        note: 'Descanso 30s-1min.',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Lateral Walking Push Ups',
        part: 'Part 2',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: x => [
          { target: Math.max(x - 2, 1) },
          { target: Math.max(x - 2, 1) },
          { target: Math.max(x - 2, 1) },
          { target: Math.max(x - 2, 1) },
          { target: Math.max(x - 2, 1) },
        ],
      },
      {
        name: 'Sit Ups',
        part: 'Part 3 — Core Circuit',
        note: 'Sin descanso entre ejercicios. 30s-1min entre rondas.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Lying Leg Raises',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Side Plank Raises (izquierda)',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Side Plank Raises (derecha)',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Flutter Kicks',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 30,
        defaultSets: () => [
          { target: 20 },
          { target: 20 },
          { target: 20 },
        ],
      },
    ],
  },

  // ─── DAY 12 — Pull & Legs ─────────────────────────────────────────────────
  12: {
    title: 'Pull & Legs',
    exercises: [
      {
        name: 'Normal Pull Ups',
        part: 'Part 1',
        note: 'Descanso 2-3 min.',
        type: 'reps',
        restAfterSet: 150,
        useXPull: true,
        defaultSets: x => [
          { target: x + 2 },
          { target: x + 2 },
          { target: x + 1 },
          { target: x + 1 },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Australian Pull Ups (Supinated)',
        part: 'Part 1',
        note: 'Pausa 1-2s en el top.',
        type: 'reps',
        restAfterSet: 150,
        useXPull: true,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Hammer Pull Ups (Neutral Grip)',
        part: 'Part 2',
        note: 'Descanso 1-2 min.',
        type: 'reps',
        restAfterSet: 90,
        useXPull: true,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Jump Squats',
        part: 'Part 2',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 15 },
          { target: 14 },
          { target: 13 },
          { target: 12 },
          { target: 11 },
        ],
      },
      {
        name: 'Jump Squats (con squat hold 10s)',
        part: 'Part 3 — Piernas',
        note: 'Mantén squat 10s ANTES de cada set, luego jump squats seguido.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Walking Lunges',
        part: 'Part 3 — Piernas',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 20 },
          { target: 22 },
          { target: 24 },
          { target: 26 },
          { target: 28 },
        ],
      },
    ],
  },

  // ─── DAY 13 — REST ────────────────────────────────────────────────────────
  13: { title: 'Descanso', rest: true },

  // ─── DAY 14 — Cardio EMOM/AMRAP ───────────────────────────────────────────
  14: {
    title: 'Cardio EMOM/AMRAP',
    exercises: [
      {
        name: 'Burpees (EMOM)',
        part: 'Part 1',
        note: 'EMOM: 7 burpees al inicio de cada minuto durante 10 minutos. El resto del minuto es tu descanso.',
        type: 'reps',
        restAfterSet: 53,
        defaultSets: () => [
          { target: 7 },
          { target: 7 },
          { target: 7 },
          { target: 7 },
          { target: 7 },
          { target: 7 },
          { target: 7 },
          { target: 7 },
          { target: 7 },
          { target: 7 },
        ],
      },
      {
        name: 'Handstand Wall Kick Ups',
        part: 'Part 2',
        note: '10 min AMRAP. Mejora forma y control.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 600 }],
      },
      {
        name: 'Burpees (EMOM)',
        part: 'Part 3',
        note: 'EMOM: 6 burpees al inicio de cada minuto durante 15 minutos.',
        type: 'reps',
        restAfterSet: 54,
        defaultSets: () => [
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
          { target: 6 },
        ],
      },
    ],
  },

  // ─── DAY 15 — REST ────────────────────────────────────────────────────────
  15: { title: 'Descanso', rest: true },

  // ─── DAY 16 — Push & Core ─────────────────────────────────────────────────
  16: {
    title: 'Push & Core',
    exercises: [
      {
        name: 'Lateral Walking Push Ups',
        part: 'Part 1 — Push Circuit',
        note: 'Rondas 1-2: X+2 reps + 30s plank. Ronda 3: X reps + 5 knee raises + 10 sit-ups. Descanso 1-2 min entre ejercicios, 3-5 min entre rondas.',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: x => [
          { target: x + 2 },
          { target: x + 2 },
          { target: x },
        ],
      },
      {
        name: 'T-Push Ups',
        part: 'Part 1 — Push Circuit',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: x => [
          { target: x + 2 },
          { target: x + 2 },
          { target: x },
        ],
      },
      {
        name: 'Shoulder Tap Push Ups',
        part: 'Part 1 — Push Circuit',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: x => [
          { target: x + 2 },
          { target: x + 2 },
          { target: x },
        ],
      },
      {
        name: 'Wide Push Ups',
        part: 'Part 1 — Push Circuit',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: x => [
          { target: x + 2 },
          { target: x + 2 },
          { target: x },
        ],
      },
      {
        name: 'Plank Hold',
        part: 'Part 2 — Plank Series',
        note: '2 rondas: Plank 1min → 30s descanso → Side Plank izq 40s → 30s descanso → Side Plank der 40s.',
        type: 'timed',
        restAfterSet: 30,
        defaultSets: () => [
          { duration: 60 },
          { duration: 60 },
        ],
      },
      {
        name: 'Side Plank Hold (izquierda)',
        part: 'Part 2 — Plank Series',
        type: 'timed',
        restAfterSet: 30,
        defaultSets: () => [
          { duration: 40 },
          { duration: 40 },
        ],
      },
      {
        name: 'Side Plank Hold (derecha)',
        part: 'Part 2 — Plank Series',
        type: 'timed',
        restAfterSet: 90,
        defaultSets: () => [
          { duration: 40 },
          { duration: 40 },
        ],
      },
    ],
  },

  // ─── DAY 17 — Pull & Legs ─────────────────────────────────────────────────
  17: {
    title: 'Pull & Legs',
    exercises: [
      {
        name: 'Normal Pull Ups (con hold 5s en top)',
        part: 'Part 1',
        note: 'En el último pull-up: 5s hold en el top. Descanso 2-3 min.',
        type: 'reps',
        restAfterSet: 150,
        useXPull: true,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Jump Squats',
        part: 'Part 1',
        type: 'reps',
        restAfterSet: 150,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Hammer Pull Ups (Neutral Grip)',
        part: 'Part 2',
        note: 'Descanso 2-3 min.',
        type: 'reps',
        restAfterSet: 150,
        useXPull: true,
        defaultSets: x => [
          { target: x + 1 },
          { target: x + 1 },
          { target: x + 1 },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Jump Squats',
        part: 'Part 2',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 15 },
          { target: 14 },
          { target: 13 },
          { target: 12 },
          { target: 11 },
        ],
      },
      {
        name: 'Walking Lunges',
        part: 'Part 2',
        note: 'Directo después de jump squats.',
        type: 'reps',
        restAfterSet: 150,
        defaultSets: () => [
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
        ],
      },
    ],
  },

  // ─── DAY 18 — REST ────────────────────────────────────────────────────────
  18: { title: 'Descanso', rest: true },

  // ─── DAY 19 — Push Test + Core ────────────────────────────────────────────
  19: {
    title: 'Push Test + Core',
    exercises: [
      {
        name: 'Standard Push Ups — TEST',
        part: 'Part 1 — Test',
        note: '30 min test: haz tantos sets de X push-ups como puedas. Descansa cuando necesites. Anota tus sets completados.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 1800 }],
      },
      {
        name: 'Core Circuit — AMRAP',
        part: 'Part 2 — Core',
        note: '10 min AMRAP: 20 sit-ups → 20 leg raises → 20 bicycle crunches → 20 mountain climbers. Tantas rondas como puedas.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 600 }],
      },
    ],
  },

  // ─── DAY 20 — Legs ────────────────────────────────────────────────────────
  20: {
    title: 'Legs',
    exercises: [
      {
        name: 'Squats',
        part: 'Part 1 — 2 Rondas',
        note: 'Descanso 1-2 min entre ejercicios, 4-5 min entre rondas.',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 50 },
          { target: 50 },
        ],
      },
      {
        name: 'Lunges',
        part: 'Part 1 — 2 Rondas',
        note: '25 cada pierna.',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 50 },
          { target: 50 },
        ],
      },
      {
        name: 'Cossack Squats',
        part: 'Part 1 — 2 Rondas',
        note: '25 cada lado.',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 50 },
          { target: 50 },
        ],
      },
      {
        name: 'Glute Bridges (Hip Thrusts)',
        part: 'Part 1 — 2 Rondas',
        type: 'reps',
        restAfterSet: 240,
        defaultSets: () => [
          { target: 50 },
          { target: 50 },
        ],
      },
      {
        name: 'Jump Squats',
        part: 'Part 2 — 5 Rondas',
        note: 'Mínimo descanso entre ejercicios. 1-2 min entre rondas.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Jumping Lunges',
        part: 'Part 2 — 5 Rondas',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
        ],
      },
    ],
  },

  // ─── DAY 21 — Pull Test ───────────────────────────────────────────────────
  21: {
    title: 'Pull Test',
    exercises: [
      {
        name: 'Pull Ups — TEST',
        part: 'Part 1 — Test',
        note: '30 min: haz tantos sets de X pull-ups como puedas. Cuando no puedas hacer X, baja las reps pero sigue.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 1800 }],
      },
    ],
  },

  // ─── DAY 22 — REST ────────────────────────────────────────────────────────
  22: { title: 'Descanso', rest: true },

  // ─── DAY 23 — Push & Core ─────────────────────────────────────────────────
  23: {
    title: 'Push & Core',
    exercises: [
      {
        name: 'Standard Push Ups',
        part: 'Part 1 — Sets 1-3',
        note: 'Sets 1-3: X reps → Plank 30s → X reps (ciclo). Sets 4-5: X reps → Push Up Position Hold 1 min. Descanso 1-3 min entre sets.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Plank Hold (30s)',
        part: 'Part 1 — Sets 1-3',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [
          { duration: 30 },
          { duration: 30 },
          { duration: 30 },
        ],
      },
      {
        name: 'Push Up Position Hold (1 min)',
        part: 'Part 1 — Sets 4-5',
        type: 'timed',
        restAfterSet: 90,
        defaultSets: () => [
          { duration: 60 },
          { duration: 60 },
        ],
      },
      {
        name: 'Hanging Knee Raises',
        part: 'Part 2',
        note: 'Descanso 30s-1min.',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'T-Push Ups',
        part: 'Part 2',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Sit Ups',
        part: 'Part 3 — Core Circuit',
        note: 'Sin descanso entre ejercicios. 1-2 min entre rondas.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 20 },
          { target: 20 },
          { target: 20 },
        ],
      },
      {
        name: 'Lying Leg Raises',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Side Plank Raises (izquierda)',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Side Plank Raises (derecha)',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Flutter Kicks',
        part: 'Part 3 — Core Circuit',
        type: 'reps',
        restAfterSet: 30,
        defaultSets: () => [
          { target: 20 },
          { target: 20 },
          { target: 20 },
        ],
      },
    ],
  },

  // ─── DAY 24 — Legs ────────────────────────────────────────────────────────
  24: {
    title: 'Legs',
    exercises: [
      {
        name: 'Squats',
        part: 'Part 1 — 2 Rondas',
        note: 'Mínimo o cero descanso entre ejercicios. 3-4 min entre rondas.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 50 },
          { target: 50 },
        ],
      },
      {
        name: 'Lunges',
        part: 'Part 1 — 2 Rondas',
        note: '25 cada pierna.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 50 },
          { target: 50 },
        ],
      },
      {
        name: 'Cossack Squats',
        part: 'Part 1 — 2 Rondas',
        note: '25 cada lado.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 50 },
          { target: 50 },
        ],
      },
      {
        name: 'Glute Bridges (Hip Thrusts)',
        part: 'Part 1 — 2 Rondas',
        type: 'reps',
        restAfterSet: 210,
        defaultSets: () => [
          { target: 50 },
          { target: 50 },
        ],
      },
      {
        name: 'Jump Squats',
        part: 'Part 2 — 5 Rondas',
        note: 'Mínimo a cero descanso entre ejercicios. 1-2 min entre rondas.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Jumping Lunges',
        part: 'Part 2 — 5 Rondas',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
          { target: 20 },
        ],
      },
    ],
  },

  // ─── DAY 25 — Pull ────────────────────────────────────────────────────────
  25: {
    title: 'Pull',
    exercises: [
      {
        name: 'Normal Pull Ups (hold top 5s + deadhang 10s)',
        part: 'Part 1',
        note: 'Después del último pull-up: 5s hold en el top → 10s deadhang sin soltar la barra. Descanso 2-3 min.',
        type: 'reps',
        restAfterSet: 150,
        useXPull: true,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Australian Pull Ups (Supinated)',
        part: 'Part 2',
        note: 'Sets ascendentes. Descanso mínimo, luego directo al Handstand Hold.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 16 },
          { target: 17 },
          { target: 18 },
          { target: 19 },
          { target: 20 },
        ],
      },
      {
        name: 'Handstand Hold (con pared)',
        part: 'Part 2',
        type: 'timed',
        restAfterSet: 150,
        defaultSets: () => [
          { duration: 10 },
          { duration: 10 },
          { duration: 10 },
          { duration: 10 },
          { duration: 10 },
        ],
      },
    ],
  },

  // ─── DAY 26 — REST ────────────────────────────────────────────────────────
  26: { title: 'Descanso', rest: true },

  // ─── DAY 27 — Push & Core ─────────────────────────────────────────────────
  27: {
    title: 'Push & Core',
    exercises: [
      {
        name: 'Standard Push Ups',
        part: 'Part 1 — Sets 1-3 (Unbroken)',
        note: 'Sets 1-3 unbroken: X+5 push-ups → Plank Hold → Mountain Climbers. Sin soltar entre ejercicios. Descanso 2-4 min entre sets.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: x => [
          { target: x + 5 },
          { target: x + 5 },
          { target: x + 5 },
        ],
      },
      {
        name: 'Plank Hold',
        part: 'Part 1 — Sets 1-3 (Unbroken)',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [
          { duration: 30 },
          { duration: 40 },
          { duration: 60 },
        ],
      },
      {
        name: 'Mountain Climbers',
        part: 'Part 1 — Sets 1-3 (Unbroken)',
        type: 'reps',
        restAfterSet: 180,
        defaultSets: () => [
          { target: 40 },
          { target: 30 },
          { target: 20 },
        ],
      },
      {
        name: 'Shoulder Tap Push Ups',
        part: 'Part 1 — Sets 4-5 (Unbroken)',
        note: 'Directo al Plank Hold + máximo push-ups.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: x => [
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Plank Hold',
        part: 'Part 1 — Sets 4-5 (Unbroken)',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [
          { duration: 30 },
          { duration: 30 },
        ],
      },
      {
        name: 'Push Ups (AMRAP)',
        part: 'Part 1 — Sets 4-5 (Unbroken)',
        note: 'Máximo reps — ingresa cuántas hiciste.',
        type: 'reps',
        restAfterSet: 180,
        defaultSets: () => [
          { target: 1 },
          { target: 1 },
        ],
      },
      {
        name: 'Hanging Knee Raises',
        part: 'Part 2',
        note: '5 rondas. Descanso 30s-1min.',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Decline Push Ups',
        part: 'Part 2',
        note: 'Elige reps que puedas mantener las 5 rondas.',
        type: 'reps',
        restAfterSet: 60,
        defaultSets: () => [
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
          { target: 10 },
        ],
      },
      {
        name: 'Sit Ups',
        part: 'Part 2',
        type: 'reps',
        restAfterSet: 90,
        defaultSets: () => [
          { target: 30 },
          { target: 30 },
          { target: 30 },
          { target: 30 },
          { target: 30 },
        ],
      },
    ],
  },

  // ─── DAY 28 — Pull ────────────────────────────────────────────────────────
  28: {
    title: 'Pull',
    exercises: [
      {
        name: 'Normal Pull Ups (hold top + hold medio + deadhang)',
        part: 'Part 1',
        note: 'Después del último pull-up: 5s hold en el top → 5s hold a 90° de codo → 5s deadhang. Descanso 2-3 min.',
        type: 'reps',
        restAfterSet: 150,
        useXPull: true,
        defaultSets: x => [
          { target: x },
          { target: x },
          { target: x },
          { target: x },
          { target: x },
        ],
      },
      {
        name: 'Australian Pull Ups (Supinated)',
        part: 'Part 2',
        note: 'Descendente 20 a 11. Cada set: superset con Handstand Hold. Descanso mínimo.',
        type: 'reps',
        restAfterSet: 0,
        defaultSets: () => [
          { target: 20 },
          { target: 19 },
          { target: 18 },
          { target: 17 },
          { target: 16 },
          { target: 15 },
          { target: 14 },
          { target: 13 },
          { target: 12 },
          { target: 11 },
        ],
      },
      {
        name: 'Handstand Hold (con pared)',
        part: 'Part 2',
        type: 'timed',
        restAfterSet: 150,
        defaultSets: () => [
          { duration: 7 },
          { duration: 7 },
          { duration: 7 },
          { duration: 7 },
          { duration: 7 },
          { duration: 7 },
          { duration: 7 },
          { duration: 7 },
          { duration: 7 },
          { duration: 7 },
        ],
      },
    ],
  },

  // ─── DAY 29 — REST ────────────────────────────────────────────────────────
  29: { title: 'Descanso', rest: true },

  // ─── DAY 30 — Full Body Challenge ─────────────────────────────────────────
  30: {
    title: 'Full Body Challenge',
    exercises: [
      {
        name: 'Full Body Challenge — 1 Hora',
        part: 'Part 1',
        note: '1 Ronda = X push-ups + X pull-ups + 20 jump squats. Tantas rondas como puedas en 1 hora. Registra tu total de rondas completadas.',
        type: 'timed',
        restAfterSet: 0,
        defaultSets: () => [{ duration: 3600 }],
      },
    ],
  },
};
