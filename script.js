/* ---------- i18n ---------- */
(() => {
  const D = {
    en: {
      nav_about: "About",
      nav_work: "Work",
      nav_contact: "Contact",
      nav_aria: "Primary navigation",
      lang_aria: "Language",
      profiles_aria: "Profile links",
      eyebrow: "Product engineer · 10+ years",
      subtitle: "I take products from idea to production and keep them running.",
      intro:
        "Frontend, backend, infrastructure and analytics in one pair of hands. I use AI tools every day and build them into products and workflows.",
      commits: "commits",
      commits_one: "commit",
      best: "best",
      scene_aria: "Go Go Duck mini game. Pick a duck and press Start; Space or tap to jump.",
      pick: "Pick your duck:",
      picker_aria: "Duck",
      start: "▶ Start",
      restart: "↻ Play again",
      over: "merge conflict!",
      score: "Score",
      keys: "Space or tap: jump · M: sound",
      sound: "Sound",
      work_h: "Selected work",
      featured: "Project · 02",
      vigit: "Review AI-agent changes across Git worktrees without leaving Neovim.",
      view_gh: "View on GitHub",
      more: "More projects",
      about: "About",
      about_aria: "About Stepan",
      about_h: "End-to-end product engineer",
      about_p:
        "Over 10 years in development, from startups to financial products in construction. I work on the whole product: figure out what to build, design the interface, write the backend, set up infrastructure and read the metrics after release. Work moves fast because nothing waits on a handoff.",
      stack: "What I do",
      chips_aria: "Areas of work",
      c1: "Product",
      c2: "Frontend",
      c3: "Backend",
      c5: "Analytics",
      c6: "AI",
      press: "Contact",
      idea: "Let’s talk.",
      copy: "Copy Telegram handle",
      copied: "Copied!",
      quack: "Quack!",
      quack_action: "Quack",
      sentio_tag: "Main project · 01",
      sentio:
        "An AI platform for learning languages: you build whole sentences and get a clear breakdown of your mistakes.",
      open_site: "Open sentio.ink",
      sentio_note: "With he / she / it in the Present Simple, the negative uses does not.",
      sentio_example: "Sentence feedback",
      vigit_example: "Git changes",
      noteai_tag: "Project · 03",
      noteai:
        "A personal AI assistant that manages notes, tables and your schedule through chat. The app and its database run on your computer.",
      noteai_example: "Example messages",
      noteai_notes: "Notes",
      noteai_note: "“Add a charger to my packing list”",
      noteai_tables: "Tables",
      noteai_total: "“How much did I spend on taxis in May?”",
      noteai_planner: "Planner",
      noteai_event: "“Dinner with friends on Wednesday at 7:30 pm”",
      open_noteai: "Open NoteAI",
      reach: "The quickest way to reach me is Telegram.",
    },
    ru: {
      nav_about: "Обо мне",
      nav_work: "Работы",
      nav_contact: "Контакты",
      nav_aria: "Главная навигация",
      lang_aria: "Язык",
      profiles_aria: "Профили",
      eyebrow: "Продуктовый инженер · 10+ лет",
      subtitle: "Довожу продукты от идеи до продакшена и слежу, чтобы они работали.",
      intro:
        "Фронтенд, бэкенд, инфраструктура и аналитика в одних руках. Каждый день работаю с ИИ-инструментами и встраиваю их в продукты и процессы.",
      commits: "коммитов",
      commits_one: "коммит",
      commits_few: "коммита",
      best: "рекорд",
      scene_aria: "Мини-игра Go Go Duck. Выберите утку и нажмите Старт; Пробел или тап — прыжок.",
      pick: "Выберите утку:",
      picker_aria: "Утка",
      start: "▶ Старт",
      restart: "↻ Ещё раз",
      over: "merge-конфликт!",
      score: "Счёт",
      keys: "Пробел или тап — прыжок · M — звук",
      sound: "Звук",
      work_h: "Избранные работы",
      featured: "Проект · 02",
      vigit: "Просмотр изменений AI-агентов в Git worktrees, не выходя из Neovim.",
      view_gh: "Открыть на GitHub",
      more: "Другие проекты",
      about: "Обо мне",
      about_aria: "О Степане",
      about_h: "Инженер полного цикла",
      about_p:
        "Больше 10 лет в разработке: от стартапов до финансовых продуктов в строительстве. Работаю с продуктом целиком: разбираюсь, что нужно сделать, проектирую интерфейс, пишу бэкенд, настраиваю инфраструктуру и смотрю на метрики после релиза. Задачи движутся быстро, потому что их не нужно передавать из рук в руки.",
      stack: "Чем занимаюсь",
      chips_aria: "Направления работы",
      c1: "Продукт",
      c2: "Фронтенд",
      c3: "Бэкенд",
      c5: "Аналитика",
      c6: "ИИ",
      press: "Контакты",
      idea: "Давайте поговорим.",
      copy: "Скопировать ник в Telegram",
      copied: "Скопировано!",
      quack: "Кря!",
      quack_action: "Крякнуть",
      sentio_tag: "Основной проект · 01",
      sentio:
        "AI-платформа для изучения языков: строите предложения целиком и получаете понятный разбор ошибок.",
      open_site: "Открыть sentio.ink",
      sentio_note: "С he / she / it в Present Simple отрицание строится через does not.",
      sentio_example: "Разбор предложения",
      vigit_example: "Изменения в Git",
      noteai_tag: "Проект · 03",
      noteai:
        "Личный ИИ-помощник, который ведёт заметки, заполняет таблицы и планирует дела по вашим сообщениям в чате. Приложение и база данных работают на вашем компьютере.",
      noteai_example: "Примеры сообщений",
      noteai_notes: "Заметки",
      noteai_note: "«Добавь зарядку в список вещей»",
      noteai_tables: "Таблицы",
      noteai_total: "«Сколько я потратил на такси в мае?»",
      noteai_planner: "Ежедневник",
      noteai_event: "«В среду в 19:30 ужин с друзьями»",
      open_noteai: "Открыть NoteAI",
      reach: "Быстрее всего со мной связаться в Telegram.",
    },
  };
  let lang = "";
  try {
    lang = localStorage.getItem("gogoduck-lang") || "";
  } catch {}
  if (!Object.hasOwn(D, lang)) lang = /^ru/i.test(navigator.language || "") ? "ru" : "en";
  const pluralRules = { en: new Intl.PluralRules("en"), ru: new Intl.PluralRules("ru") };
  const listeners = [];
  window.GG = {
    t: (k) => D[lang][k] || k,
    commits: (n) => D[lang]["commits_" + pluralRules[lang].select(n)] || D[lang].commits,
    lang: () => lang,
    onLang: (fn) => listeners.push(fn),
  };
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = D[lang][el.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", D[lang][el.dataset.i18nAria]);
    });
    document
      .querySelectorAll(".lang button")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    listeners.forEach((fn) => fn());
  }
  document.querySelector(".lang").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-lang]");
    if (!b || !Object.hasOwn(D, b.dataset.lang)) return;
    lang = b.dataset.lang;
    try {
      localStorage.setItem("gogoduck-lang", lang);
    } catch {}
    apply();
  });
  GG.apply = apply;
})();

/* ---------- Ducks: original pixel art drawn in code ---------- */
const Ducks = (() => {
  const DW = 25,
    DH = 22;
  // prettier-ignore
  const LIST = [
    {
      id: "classic", name: { en: "Classic", ru: "Классика" },
      acc: "phones", pitch: 1,
      P: {
        B: "#ffd447", b: "#f2a81d", w: "#fff1a8", h: "#ffd447",
        O: "#ff8b3d", o: "#c9561a", A: "#8fffd2", a: "#3fb98e",
      },
    },
    {
      id: "mallard", name: { en: "Mallard", ru: "Кряква" },
      acc: "ring", pitch: 0.82,
      P: {
        B: "#b09a84", b: "#7d6a5a", w: "#e8dcc8", h: "#2f9e5a",
        O: "#ffd447", o: "#c9a21d", A: "#ffffff", a: "#cfd3e0",
      },
    },
    {
      id: "night", name: { en: "Night shift", ru: "Ночная смена" },
      acc: "band", pitch: 0.7, K: "#05060d",
      P: {
        B: "#5a6190", b: "#3a3f63", w: "#8a92c4", h: "#5a6190",
        O: "#ff8b3d", o: "#c9561a", A: "#c77dff", a: "#8a4fd1",
      },
    },
    {
      id: "snow", name: { en: "Snowball", ru: "Снежок" },
      acc: "beanie", pitch: 1.15,
      P: {
        B: "#f4f1ea", b: "#c9cede", w: "#ffffff", h: "#f4f1ea",
        O: "#ff8b3d", o: "#c9561a", A: "#ff5a5a", a: "#c23b3b",
      },
    },
    {
      id: "cool", name: { en: "Cool", ru: "Крутая" },
      acc: "shades", pitch: 1.3,
      P: {
        B: "#ff9ecf", b: "#e06aa8", w: "#ffd1ea", h: "#ff9ecf",
        O: "#ffd447", o: "#c9a21d", A: "#05060d", a: "#3a3f5c",
      },
    },
  ];

  function grid(d, o) {
    const g = Array.from({ length: DH }, () => Array(DW).fill(null));
    const set = (x, y, c) => {
      if (x >= 0 && x < DW && y >= 0 && y < DH) g[y][x] = c;
    };
    const rect = (x, y, w, h, c) => {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, c);
    };
    const ell = (cx, cy, rx, ry, c) => {
      for (let y = 0; y < DH; y++)
        for (let x = 0; x < DW; x++)
          if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) g[y][x] = c;
    };
    const recolorRow = (y, from, to) => {
      for (let x = 0; x < DW; x++) if (g[y][x] === from) g[y][x] = to;
    };

    ell(10, 13, 8.6, 5.3, "B");
    rect(1, 8, 2, 3, "B");
    set(0, 7, "B");
    for (let y = 16; y < DH; y++) recolorRow(y, "B", "b");
    ell(16, 7, 5, 4.6, "h");
    rect(20, 6, 4, 2, "O");
    rect(20, 8, 3, 1, "o");
    const wing = o.wing || 0;
    if (wing === 1) ell(7, 9, 3, 3.4, "w");
    else if (wing === 2) ell(7, 11.5, 4, 2.6, "w");
    else ell(8, 13, 4.2, 2.6, "w");
    let maxY = 0;
    for (let y = 0; y < DH; y++)
      for (let x = 0; x < DW; x++) if (g[y][x] === "w") maxY = Math.max(maxY, y);
    recolorRow(maxY, "w", "b");

    if (d.acc === "phones") {
      rect(14, 1, 6, 1, "A");
      set(19, 2, "A");
      rect(14, 2, 1, 3, "A");
      rect(13, 5, 4, 4, "A");
      rect(13, 8, 4, 1, "a");
    }
    if (d.acc === "ring") {
      recolorRow(10, "h", "A");
      recolorRow(11, "h", "A");
    }
    if (d.acc === "band") {
      recolorRow(3, "h", "A");
      recolorRow(4, "h", "A");
      set(12, 4, "A");
      set(11, 5, "a");
      set(10, 5, "A");
      set(10, 6, "a");
    }
    if (d.acc === "beanie") {
      recolorRow(3, "h", "A");
      rect(14, 2, 5, 1, "A");
      rect(15, 1, 3, 1, "A");
      recolorRow(4, "h", "a");
      set(16, 0, "W");
      set(17, 0, "W");
    }

    const legs = o.jump
      ? [
          [8, -1, 1],
          [13, 1, 1],
        ]
      : o.stand
        ? [
            [8, 0, 0],
            [13, 1, 0],
          ]
        : [0, 1].map((i) => {
            const t = ((o.leg || 0) + i * 2) % 4;
            return [i ? 13 : 8, [-2, 0, 2, 0][t], t & 1];
          });
    for (const [bx, dx, lift] of legs) {
      const x = bx + dx;
      rect(x, 19, 1, 2 - lift, "O");
      rect(x, 20 - lift, 3, 1, "O");
    }

    const src = g.map((r) => r.slice());
    for (let y = 0; y < DH; y++)
      for (let x = 0; x < DW; x++) {
        if (src[y][x]) continue;
        if (
          (y > 0 && src[y - 1][x]) ||
          (y < DH - 1 && src[y + 1][x]) ||
          (x > 0 && src[y][x - 1]) ||
          (x < DW - 1 && src[y][x + 1])
        )
          g[y][x] = "K";
      }
    if (d.acc === "shades") {
      rect(16, 5, 5, 2, "A");
      rect(14, 5, 2, 1, "A");
      set(17, 5, "W");
    } else if (o.blink) rect(18, 6, 2, 1, "E");
    else {
      rect(18, 5, 2, 2, "E");
      set(18, 5, "W");
    }
    return g;
  }

  function canvasOf(d, o) {
    const c = document.createElement("canvas");
    c.width = DW;
    c.height = DH;
    const x = c.getContext("2d"),
      g = grid(d, o);
    const pal = { ...d.P, K: d.K || "#2b1b17", E: "#05060d", W: "#ffffff" };
    for (let j = 0; j < DH; j++)
      for (let i = 0; i < DW; i++)
        if (g[j][i]) {
          x.fillStyle = pal[g[j][i]];
          x.fillRect(i, j, 1, 1);
        }
    return c;
  }

  const cache = {};
  function frames(id) {
    if (cache[id]) return cache[id];
    const d = LIST.find((x) => x.id === id) || LIST[0];
    const idle = canvasOf(d, { stand: true }),
      blink = canvasOf(d, { stand: true, blink: true });
    const run = [0, 1, 2, 3].map((i) => canvasOf(d, { leg: i }));
    const sheet = document.createElement("canvas");
    sheet.width = DW * 4;
    sheet.height = DH;
    run.forEach((f, i) => sheet.getContext("2d").drawImage(f, i * DW, 0));
    return (cache[id] = {
      d,
      idle,
      blink,
      run,
      up: canvasOf(d, { jump: true, wing: 1 }),
      mid: canvasOf(d, { jump: true, wing: 2 }),
      idleURL: idle.toDataURL(),
      blinkURL: blink.toDataURL(),
      sheetURL: sheet.toDataURL(),
    });
  }
  return { DW, DH, LIST, frames };
})();

/* ---------- Chiptune: original loop + sound effects, Web Audio ---------- */
const Sound = (() => {
  let ac = null,
    master,
    music,
    sfx,
    noiseBuf,
    timer = 0,
    nextT = 0,
    step = 0,
    on = true;
  try {
    on = localStorage.getItem("gogoduck-sound") !== "off";
  } catch {}
  const gameSources = new Set();
  const quackSources = new Set();
  const S = 60 / 144 / 4;
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // prettier-ignore
  const MEL = [
    69, 0, 72, 0, 76, 0, 72, 0, 74, 0, 76, 0, 79, 0, 76, 0,
    72, 0, 77, 0, 76, 0, 72, 0, 69, 0, 72, 0, 74, 0, 0, 0,
    76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 81, 0, 79, 0,
    79, 0, 76, 74, 0, 71, 0, 74, 0, 79, 0, 0, 74, 0, 71, 0,
  ];
  const BASS = [45, 41, 48, 43];

  function ensure() {
    if (ac) return true;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return false;
    try {
      ac = new C();
      master = ac.createGain();
      master.gain.value = 0.45;
      master.connect(ac.destination);
      music = ac.createGain();
      music.gain.value = 0.55;
      music.connect(master);
      sfx = ac.createGain();
      sfx.gain.value = 0.8;
      sfx.connect(master);
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
      return true;
    } catch {
      ac = null;
      return false;
    }
  }
  function resume() {
    if (!on || document.hidden || !ensure()) return false;
    master.gain.value = 0.45;
    ac.resume().catch(() => {});
    return true;
  }
  function track(source, sources) {
    sources.add(source);
    source.addEventListener("ended", () => sources.delete(source), { once: true });
  }
  function stopSources(sources) {
    for (const source of sources) {
      source.stop();
      source.disconnect();
    }
    sources.clear();
  }
  function stop() {
    clearInterval(timer);
    timer = 0;
    stopSources(gameSources);
  }
  function suspend() {
    stop();
    stopSources(quackSources);
    if (!ac) return;
    master.gain.value = 0;
    ac.suspend().catch(() => {});
  }
  function tone(type, f, t, dur, vol, dest, slide) {
    const o = ac.createOscillator(),
      g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.02);
    track(o, gameSources);
  }
  function noise(t, dur, vol) {
    const s = ac.createBufferSource(),
      f = ac.createBiquadFilter(),
      g = ac.createGain();
    s.buffer = noiseBuf;
    f.type = "highpass";
    f.frequency.value = 5000;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f);
    f.connect(g);
    g.connect(music);
    s.start(t);
    s.stop(t + dur + 0.01);
    track(s, gameSources);
  }
  function schedule() {
    if (!on || document.hidden || ac.state !== "running") return;
    nextT = Math.max(nextT, ac.currentTime);
    while (nextT < ac.currentTime + 0.12) {
      const i = step % 64,
        bar = i >> 4,
        b = i & 15;
      if (MEL[i]) tone("square", hz(MEL[i]), nextT, S * 1.7, 0.08, music);
      if (b % 4 === 0) tone("triangle", hz(BASS[bar]), nextT, S * 3.4, 0.26, music);
      if (b % 4 === 2) tone("triangle", hz(BASS[bar] + 12), nextT, S * 1.4, 0.16, music);
      if (b % 8 === 0) tone("sine", 160, nextT, 0.13, 0.55, music, 45);
      if (b % 2 === 1) noise(nextT, 0.035, 0.1);
      if (b === 4 || b === 12) noise(nextT, 0.1, 0.22);
      nextT += S;
      step++;
    }
  }
  return {
    start() {
      if (timer || !resume()) return;
      step = 0;
      nextT = ac.currentTime + 0.06;
      schedule();
      timer = setInterval(schedule, 25);
    },
    stop,
    suspend,
    jump() {
      if (timer && ac.state === "running") tone("square", 480, ac.currentTime, 0.13, 0.1, sfx, 980);
    },
    coin() {
      if (!timer || ac.state !== "running") return;
      const t = ac.currentTime;
      tone("square", 988, t, 0.08, 0.09, sfx);
      tone("square", 1319, t + 0.08, 0.18, 0.09, sfx);
    },
    hit() {
      if (!on || document.hidden || ac?.state !== "running") return;
      const t = ac.currentTime;
      tone("square", 440, t, 0.12, 0.14, sfx, 220);
      tone("square", 330, t + 0.12, 0.12, 0.14, sfx, 165);
      tone("square", 220, t + 0.24, 0.35, 0.14, sfx, 70);
    },
    quack(p = 1) {
      if (!resume()) return;
      const t = ac.currentTime + 0.01;
      [0, 0.17].forEach((off, i) => {
        const o = ac.createOscillator(),
          o2 = ac.createOscillator(),
          f = ac.createBiquadFilter(),
          g = ac.createGain();
        const f0 = (i ? 470 : 560) * p;
        o.type = "sawtooth";
        o2.type = "square";
        o.frequency.setValueAtTime(f0, t + off);
        o.frequency.exponentialRampToValueAtTime(f0 * 0.62, t + off + 0.15);
        o2.frequency.setValueAtTime(f0 * 1.01, t + off);
        o2.frequency.exponentialRampToValueAtTime(f0 * 0.6, t + off + 0.15);
        f.type = "bandpass";
        f.Q.value = 3.5;
        f.frequency.setValueAtTime(1500 * p, t + off);
        f.frequency.exponentialRampToValueAtTime(850 * p, t + off + 0.15);
        g.gain.setValueAtTime(0.0001, t + off);
        g.gain.exponentialRampToValueAtTime(0.55, t + off + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + off + 0.16);
        o.connect(f);
        o2.connect(f);
        f.connect(g);
        g.connect(sfx);
        o.start(t + off);
        o2.start(t + off);
        o.stop(t + off + 0.18);
        o2.stop(t + off + 0.18);
        track(o, quackSources);
        track(o2, quackSources);
      });
    },
    get on() {
      return on;
    },
    setOn(v) {
      on = v;
      try {
        localStorage.setItem("gogoduck-sound", v ? "on" : "off");
      } catch {}
      if (!on) suspend();
    },
  };
})();

/* ---------- Game ---------- */
(() => {
  const $ = (id) => document.getElementById(id);
  const scene = $("scene");
  const cv = $("cv");
  const ctx = cv.getContext("2d");
  const hudCommits = $("commits");
  const hudCommitLabel = document.querySelector('[data-i18n="commits"]');
  const hudBest = $("best");
  const soundBtn = $("sound");
  const ovTitle = $("ovTitle");
  const ovSub = $("ovSub");
  const picker = $("picker");
  const startBtn = $("startBtn");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  const H = 90,
    GY = 74,
    DX = 26,
    GRAV = 900,
    JUMP_V = 250;
  const visibleThreshold = 0.5;
  let W = 160;
  let scenery;
  let state = "ready";
  let duckId = "classic";
  let dist = 0,
    speed = 92,
    spawnAt = 200;
  let y = 0,
    vy = 0,
    obstacles = [];
  let score = 0,
    lastMilestone = 0,
    best = 0;
  let raf = 0,
    last = 0,
    time = 0;
  let visible = false;

  try {
    best = Number(localStorage.getItem("gogoduck-best")) || 0;
    duckId = localStorage.getItem("gogoduck-duck") || duckId;
  } catch {}
  if (!Ducks.LIST.some((d) => d.id === duckId)) duckId = "classic";
  hudBest.textContent = best;

  function resize() {
    const aspectRatio = cv.clientWidth / cv.clientHeight;
    const width = Math.max(110, Math.min(240, Math.round(aspectRatio * H) || 160));
    if (scenery && W === width) return;
    W = width;
    cv.width = W;
    cv.height = H;
    scenery = createScenery(W, H, GY);
    draw();
  }

  const duckButtons = Ducks.LIST.map((d) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "radio");
    button.dataset.id = d.id;

    const img = new Image();
    img.alt = "";
    img.src = Ducks.frames(d.id).idleURL;
    button.append(img);
    picker.append(button);
    return button;
  });

  function renderPicker() {
    duckButtons.forEach((button, index) => {
      const duck = Ducks.LIST[index];
      const selected = duck.id === duckId;
      button.setAttribute("aria-label", duck.name[GG.lang()]);
      button.setAttribute("aria-checked", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
  }

  function bold(value) {
    const b = document.createElement("b");
    b.textContent = value;
    return b;
  }

  function renderOverlay() {
    scene.dataset.state = state;
    if (state === "over") {
      ovTitle.textContent = GG.t("over");
      ovSub.replaceChildren(
        GG.t("score") + " ",
        bold(score),
        " · " + GG.t("best") + " ",
        bold(best),
      );
      startBtn.textContent = GG.t("restart");
    } else {
      ovSub.replaceChildren(GG.t("pick") + " ", bold(Ducks.frames(duckId).d.name[GG.lang()]));
      startBtn.textContent = GG.t("start");
    }
  }

  function renderScore() {
    hudCommits.textContent = score;
    hudCommitLabel.textContent = GG.commits(score);
  }

  function renderSound() {
    soundBtn.setAttribute("aria-pressed", String(Sound.on));
    soundBtn.setAttribute("aria-label", GG.t("sound"));
  }

  function toggleSound() {
    Sound.setOn(!Sound.on);
    renderSound();
    syncGame();
  }

  function pickDuck(id) {
    duckId = id;
    try {
      localStorage.setItem("gogoduck-duck", id);
    } catch {}
    renderPicker();
    renderOverlay();
    draw();
    updateAvatar();
  }

  picker.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-id]");
    if (button) pickDuck(button.dataset.id);
  });
  const pickerDirections = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  picker.addEventListener("keydown", (e) => {
    const offset = pickerDirections[e.key];
    const index = duckButtons.indexOf(e.target);
    if (!offset || index < 0) return;
    e.preventDefault();
    e.stopPropagation();
    const length = duckButtons.length;
    const next = duckButtons[(index + offset + length) % length];
    pickDuck(next.dataset.id);
    next.focus({ preventScroll: true });
  });

  function canvasInViewport() {
    const { top, bottom, height } = cv.getBoundingClientRect();
    const visibleHeight =
      Math.min(bottom, document.documentElement.clientHeight) - Math.max(top, 0);
    return height > 0 && visibleHeight >= height * visibleThreshold;
  }

  function startGame() {
    if (state === "play") return;
    state = "play";
    dist = 0;
    speed = 92;
    spawnAt = 200;
    y = 0;
    vy = 0;
    obstacles = [];
    score = 0;
    lastMilestone = 0;
    renderScore();
    renderOverlay();
    cv.scrollIntoView({ block: "nearest", behavior: "instant" });
    visible = canvasInViewport();
    scene.focus({ preventScroll: true });
    syncGame();
  }

  function gameOver() {
    const gameHasFocus = document.activeElement === scene;
    state = "over";
    Sound.stop();
    Sound.hit();
    if (score > best) {
      best = score;
      hudBest.textContent = best;
      try {
        localStorage.setItem("gogoduck-best", best);
      } catch {}
    }
    if (!reduce.matches) {
      scene.classList.remove("hit");
      void scene.offsetWidth;
      scene.classList.add("hit");
    }
    renderOverlay();
    if (gameHasFocus) startBtn.focus({ preventScroll: true });
  }

  function jump() {
    if (state !== "play" || !visible || document.hidden || y !== 0 || vy !== 0) return;
    vy = JUMP_V;
    Sound.jump();
  }

  function update(dt) {
    speed = 92 + Math.min(80, dist / 60);
    dist += speed * dt;
    if (dist >= spawnAt) {
      const big = Math.random() < Math.min(0.4, dist / 6000);
      const w = big ? 12 + Math.floor(Math.random() * 4) : 7 + Math.floor(Math.random() * 5);
      const h = big ? 11 + Math.floor(Math.random() * 3) : 7 + Math.floor(Math.random() * 4);
      obstacles.push({ x: W + 10, w, h });
      spawnAt = dist + speed * 0.8 + 34 + Math.random() * 80;
    }
    for (const o of obstacles) o.x -= speed * dt;
    while (obstacles.length && obstacles[0].x + obstacles[0].w < -4) obstacles.shift();
    if (y > 0 || vy > 0) {
      vy -= GRAV * dt;
      y += vy * dt;
      if (y <= 0) {
        y = 0;
        vy = 0;
      }
    }
    const top = GY - 21 - y,
      bx = DX + 5,
      by = top + 8,
      bw = 13,
      bh = 12;
    for (const o of obstacles) {
      const oy = GY - o.h;
      if (bx < o.x + o.w && bx + bw > o.x && by < oy + o.h && by + bh > oy) return gameOver();
    }
    const c = Math.floor(dist / 25);
    if (c !== score) {
      score = c;
      renderScore();
    }
    if (score >= lastMilestone + 25) {
      lastMilestone = score - (score % 25);
      Sound.coin();
    }
  }
  function crate(o) {
    const x = Math.round(o.x),
      yy = GY - o.h;
    ctx.fillStyle = "#05060d";
    ctx.fillRect(x, yy, o.w, o.h);
    ctx.fillStyle = "#ff8b3d";
    ctx.fillRect(x + 1, yy + 1, o.w - 2, o.h - 2);
    ctx.fillStyle = "#ffd447";
    for (let i = 1; i < o.w - 1; i++) {
      const j = Math.round((i * (o.h - 3)) / (o.w - 3));
      ctx.fillRect(x + i, yy + 1 + j, 1, 1);
      ctx.fillRect(x + i, yy + o.h - 2 - j, 1, 1);
    }
  }

  function draw() {
    if (!scenery) return;
    scenery.draw(ctx, dist, time);
    obstacles.forEach(crate);

    ctx.imageSmoothingEnabled = false;
    const frames = Ducks.frames(duckId);
    const idle = !reduce.matches && Math.sin(time * 1.3) > 0.97 ? frames.blink : frames.idle;
    if (state === "ready") {
      const scale = 1.65;
      const width = Math.round(Ducks.DW * scale);
      const height = Math.round(Ducks.DH * scale);
      const x = Math.round(W * 0.23 - width / 2);
      ctx.drawImage(idle, x, GY - Math.round(21 * scale), width, height);
      return;
    }

    let sprite = idle;
    if (state === "play") {
      sprite = frames.run[Math.floor(dist / 5) % 4];
      if (y > 0 || vy > 0) sprite = vy > 0 ? frames.up : frames.mid;
    }
    ctx.drawImage(sprite, DX, Math.round(GY - 21 - y));
  }

  function shouldAnimate() {
    return visible && !document.hidden && (state === "play" || !reduce.matches);
  }

  function loop(t) {
    raf = 0;
    if (!shouldAnimate()) return;

    if (!last) last = t;
    const dt = Math.max(0, Math.min(0.05, (t - last) / 1000));
    last = t;
    if (!reduce.matches) time += dt;
    if (state === "play") update(dt);
    draw();

    if (shouldAnimate()) raf = requestAnimationFrame(loop);
  }

  function syncGame() {
    if (document.hidden) Sound.suspend();
    else if (!visible) Sound.stop();
    else if (state === "play") Sound.start();

    if (!shouldAnimate()) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    } else if (!raf) {
      last = 0;
      raf = requestAnimationFrame(loop);
    }
  }

  startBtn.addEventListener("click", startGame);
  soundBtn.addEventListener("click", toggleSound);
  scene.addEventListener("pointerdown", (e) => {
    if (state !== "play" || e.button !== 0 || e.target.closest("button")) return;
    e.preventDefault();
    scene.focus({ preventScroll: true });
    jump();
  });
  scene.addEventListener("keydown", (e) => {
    if (e.code === "KeyM" && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (!e.repeat) toggleSound();
      return;
    }

    if (e.code !== "Space" && e.code !== "ArrowUp") return;
    if (e.target === startBtn && e.repeat && e.code === "Space") {
      e.preventDefault();
      return;
    }
    if (e.target !== scene) return;

    e.preventDefault();
    if (e.repeat) return;
    if (state === "play") jump();
    else startGame();
  });

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= visibleThreshold;
      syncGame();
    },
    { threshold: visibleThreshold },
  ).observe(cv);
  new ResizeObserver(resize).observe(cv);

  /* Avatar and footer parade */
  const avatar = $("avatar");
  const avatarBox = avatar.parentElement;
  const navDuck = document.querySelector(".nav__duck");
  const road = $("road");
  let blinkTimer = 0,
    blinkRestore = 0;

  function quackLabel(duck) {
    return GG.t("quack_action") + " — " + duck.name[GG.lang()];
  }

  function updateAvatar() {
    const frames = Ducks.frames(duckId);
    avatar.src = frames.idleURL;
    navDuck.src = frames.idleURL;
    avatarBox.setAttribute("aria-label", quackLabel(frames.d));
  }

  function syncAvatarMotion() {
    if (reduce.matches || document.hidden) {
      clearInterval(blinkTimer);
      clearTimeout(blinkRestore);
      blinkTimer = 0;
      avatar.src = Ducks.frames(duckId).idleURL;
    } else if (!blinkTimer) {
      blinkTimer = setInterval(() => {
        avatar.src = Ducks.frames(duckId).blinkURL;
        blinkRestore = setTimeout(() => {
          avatar.src = Ducks.frames(duckId).idleURL;
        }, 140);
      }, 3200);
    }
  }

  const parade = Ducks.LIST.map((duck, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "march";
    button.style.backgroundImage = "url(" + Ducks.frames(duck.id).sheetURL + ")";
    button.style.setProperty("--order", index);
    button.dataset.id = duck.id;
    road.append(button);
    return button;
  });

  function quackAt(el, id) {
    Sound.quack(Ducks.frames(id).d.pitch * (0.95 + Math.random() * 0.1));
    el.querySelector(".quack")?.remove();
    const bubble = document.createElement("span");
    bubble.className = "quack";
    bubble.textContent = GG.t("quack");
    bubble.setAttribute("aria-hidden", "true");
    el.append(bubble);
    setTimeout(() => bubble.remove(), 950);
    if (!reduce.matches) {
      el.classList.add("hop");
      setTimeout(() => el.classList.remove("hop"), 160);
    }
  }
  road.addEventListener("click", (e) => {
    const button = e.target.closest(".march");
    if (button) quackAt(button, button.dataset.id);
  });
  avatarBox.addEventListener("click", () => quackAt(avatarBox, duckId));

  GG.onLang(() => {
    renderPicker();
    renderOverlay();
    renderScore();
    renderSound();
    updateAvatar();
    parade.forEach((button, index) => {
      button.setAttribute("aria-label", quackLabel(Ducks.LIST[index]));
    });
  });
  GG.apply();
  resize();
  syncAvatarMotion();

  document.addEventListener("visibilitychange", () => {
    syncGame();
    syncAvatarMotion();
  });
  reduce.addEventListener("change", () => {
    syncGame();
    syncAvatarMotion();
    if (!raf && visible && !document.hidden) draw();
  });

  const copyBtn = $("copy");
  const copyLabel = copyBtn.querySelector('[data-i18n="copy"]');
  let resetCopyLabel;
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("@sweybwery");
      copyLabel.textContent = GG.t("copied");
    } catch {
      copyLabel.textContent = "@sweybwery";
    }
    clearTimeout(resetCopyLabel);
    resetCopyLabel = setTimeout(() => {
      copyLabel.textContent = GG.t("copy");
    }, 1600);
  });
})();
