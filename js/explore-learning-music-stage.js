(function () {
  "use strict";

  // Pixel stage shared by the song page and the lessons: one player per track.
  // Sprites are the left half of a 16 x 16 figure; the right half is mirrored.
  const INK = "#120a24";
  const COLORS = ["#ff7a59", "#ffd23f", "#4fd1c5", "#b794f6"];
  const RAINBOW = ["#ff6b6b", "#ff9f43", "#ffd93d", "#8bdc65", "#2ec4a6", "#a78bfa", "#ff8ad1"];
  const SHADES = { k: INK, w: "#fff4e0", p: "#ff9eb5", y: "#ffb627" };
  const PLAYERS = [
    "..k..... .kck.... .kcckkkk .kcccccc kccccccc kccccccc kccccccc kcpccccp kcccccww .kcccccc ..kkkkkk ..kcccww .kccccww .kccccww .kccccww ..kkkkkk",
    ".kkk.... kcckkkkk kckccccc .kcccccc kccccccc kccccccc kcccccww kcpccwwk kcccccww .kcccccc ..kkkkkk .kccccww .kccccww .kccccww .kccccww ..kkkkkk",
    ".......p .......k .kkkkkkk .kcccccc kkckkkkk kkckkkkk kkckkkkk .kckkkkk .kcccccc .kkkkkkk ...kkccc .kkkkkkk .kcccccc .kccwwpp .kcccccc .kkkkkkk",
    ".......k ......kc ...kkkkc ..kccccc .kcccccc .kcccccc .kcccccc .kcpcccy .kccccyy .kccccck kccccccc kkcccwww kkccwwww .kccwwww ..kkkkkk ....yy..",
  ];
  const SKIES = [
    ["#0d0b24", "#15123a", "#1f1a4d"],
    ["#15123a", "#2a1a5e", "#45237a"],
    ["#2a1a5e", "#5b2a86", "#a2397f"],
    ["#3d1f73", "#9c3587", "#f0627a"],
    ["#5b2a86", "#e0457b", "#ff9a56"],
  ];
  // Finishing a lesson puts its decoration on the stage.
  const GIFTS = ["beats", "notes-scales", "chords", "basslines", "melodies", "song-structure"];
  const PARTY_TICKS = 32;

  function painter(g) {
    return function (fill, x, y, w, h) {
      g.fillStyle = fill;
      g.fillRect(Math.round(x), Math.round(y), w, h);
    };
  }

  function drawPlayer(box, t, cx, awake, hit, tick, crown) {
    const color = COLORS[t];
    const x = cx - 8;
    // A small groove on every beat, a real jump on every note the player plays.
    const y = 22 - (hit ? 3 : awake && tick % 4 < 2 ? 1 : 0);
    PLAYERS[t].split(" ").forEach(function (row, j) {
      for (let i = 0; i < 8; i++) {
        if (row[i] === ".") continue;
        const fill = row[i] === "c" ? color : SHADES[row[i]];
        box(fill, x + i, y + j, 1, 1);
        box(fill, x + 15 - i, y + j, 1, 1);
      }
    });
    if (crown) {
      box(INK, cx - 5, y - 4, 10, 6);
      box("#ffd23f", cx - 4, y - 1, 8, 2);
      for (const cap of [-4, -1, 2]) box("#ffd23f", cx + cap, y - 3, 2, 2);
    }
    const eye = t === 2 ? "#7dfcf0" : INK;
    const open = awake && tick % 32 !== 31;
    for (const left of [x + 4, x + 10]) box(eye, left, open ? y + 4 : y + 6, 2, open ? 3 : 1);
    if (!awake) {
      const z = SHADES.w;
      box(z, cx + 8, 14, 4, 1);
      box(z, cx + 10, 15, 1, 1);
      box(z, cx + 9, 16, 1, 1);
      box(z, cx + 8, 17, 4, 1);
    }
    if (t === 0) {
      box(INK, cx - 7, 32, 14, 11);
      box(SHADES.w, cx - 6, 33, 12, 9);
      box(color, cx - (hit ? 4 : 3), hit ? 34 : 35, hit ? 8 : 6, hit ? 7 : 5);
      for (const side of [-1, 1]) {
        const down = hit && (tick % 8 < 4) === (side === 1);
        box("#ffd23f", cx + side * 11 - 3, 31, 6, 1);
        box(INK, cx + side * 11, 32, 1, 10);
        if (awake) box(SHADES.w, cx + side * 9 - 1, down ? 29 : 25, 2, 2);
      }
    } else if (t === 1) {
      const sway = hit ? 1 : 0;
      for (let i = 0; i < 13; i++) box("#8a4b2a", cx - 1 + i, 36 - i + sway, 2, 2);
      box(INK, cx - 8, 33 + sway, 10, 8);
      box("#e0457b", cx - 7, 34 + sway, 8, 6);
      box(SHADES.w, cx - 4, 36 + sway, 2, 2);
    } else if (t === 2) {
      box(INK, cx - 12, 32, 24, 7);
      box(SHADES.w, cx - 11, 33, 22, 5);
      for (let i = 0; i < 7; i++) box(INK, cx - 9 + i * 3, 33, 1, 3);
      if (hit) for (const key of [0, 2, 4]) box(color, cx - 11 + ((key + (tick >> 4)) % 7) * 3, 36, 2, 2);
      box(INK, cx - 9, 39, 2, 4);
      box(INK, cx + 7, 39, 2, 4);
    } else {
      if (hit) box("#7a1f3d", cx - 1, y + 9, 2, 2);
      box("#9aa0b5", cx + 5, 31, 1, 12);
      box("#d7dbe8", cx + 4, 28, 3, 3);
      box("#9aa0b5", cx + 3, 42, 5, 1);
    }
    if (!awake) return;
    for (const start of [0, 8]) {
      const age = (tick + t * 3 + start) % 16;
      const ny = 18 - age * 2;
      const nx = cx + 9 + (age % 4 < 2 ? 0 : 1);
      if (ny < -6) continue;
      box(color, nx + 2, ny, 1, 5);
      box(color, nx, ny + 4, 3, 2);
      box(color, nx + 3, ny, 2, 1);
    }
  }

  function drawRainbow(box, W) {
    const cx = W >> 1;
    RAINBOW.forEach(function (fill, band) {
      const r = 33 - band;
      for (let dx = -r; dx <= r; dx++) {
        const y = Math.round(38 - Math.sqrt(r * r - dx * dx));
        const next = Math.round(38 - Math.sqrt(Math.max(0, r * r - (Math.abs(dx) + 1) * (Math.abs(dx) + 1))));
        box(fill, cx + dx, y, 1, Math.max(1, next - y));
      }
    });
  }

  function drawBeams(g, box, W, tick) {
    g.globalAlpha = 0.2;
    ["#ff7a59", "#4fd1c5", "#ffd23f"].forEach(function (fill, i) {
      const from = (W * (i + 0.5)) / 3;
      const lean = [0.35, 0, -0.35][i] + ((tick >> 2) % 4 < 2 ? 0.12 : -0.12);
      for (let y = 0; y < 50; y++) box(fill, from + y * lean - 2 - y * 0.16, y, Math.round(4 + y * 0.32), 1);
    });
    g.globalAlpha = 1;
  }

  // scene: active and hits are per track, level (0 to 4) sets the sky and the crowd,
  // gifts is a list of finished lesson slugs, party counts ticks since a celebration (or null).
  function draw(canvas, scene) {
    const g = canvas.getContext("2d");
    const box = painter(g);
    const W = canvas.width;
    const { active, hits, tick, level, gifts, party } = scene;
    const has = (slug) => gifts.includes(slug);
    SKIES[level].forEach((fill, i) => box(fill, 0, i * 12, W, 12));
    for (let i = 1; i < 22 - level * 5; i++) box("#fff4e0", (i * i * 31 + i * 53) % W, (i * 29) % 25, 1, 1);
    if (has("notes-scales")) drawRainbow(box, W);
    const cx = W >> 1;
    if (has("song-structure")) {
      box("#9aa0b5", cx, 0, 1, 4);
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
          if ((x === 0 || x === 4) && (y === 0 || y === 4)) continue;
          box((x + y * 2 + (tick >> 1)) % 4 === 0 ? RAINBOW[(x * y + (tick >> 2)) % 7] : (x + y) % 2 ? "#d7dbe8" : "#9aa0b5", cx - 5 + x * 2, 4 + y * 2, 2, 2);
        }
      }
    } else {
      const moon = level > 1 ? "#ffe08a" : "#e8e4ff";
      box(moon, cx - 5, 3, 10, 6);
      box(moon, cx - 3, 1, 6, 10);
    }
    // The skyline is an equaliser: more tracks, taller bars.
    for (let x = 0, i = 0; x < W; x += 9, i++) {
      const h = 8 + ((i * 7) % 6) + (level && ((i * 7 + (tick >> 1) * 5) % 6) * level);
      box("#1b1240", x, 36 - h, 8, h);
      for (let wy = 38 - h; wy < 34; wy += 4) if ((i + wy) % 3 === 0) box("#ffd23f", x + 2, wy, 2, 2);
    }
    box("#3a1f4f", 0, 36, W, 14);
    box("#5c3270", 0, 36, W, 1);
    for (let x = 6; x < W; x += 14) box("#2c1740", x, 37, 1, 13);
    if (has("basslines")) {
      const pump = hits[1] || hits[0] ? 1 : 0;
      for (const side of [0.25, 0.75]) {
        const x = Math.round(W * side) - 5;
        box(INK, x, 19, 11, 20);
        box("#4a3a7a", x + 1, 20, 9, 18);
        box(INK, x + 3, 22, 5, 5);
        box("#d7dbe8", x + 5, 24, 1, 1);
        box(INK, x + 2 - pump, 29 - pump, 7 + pump * 2, 7 + pump * 2);
        box("#d7dbe8", x + 4 - pump, 31 - pump, 3 + pump * 2, 3 + pump * 2);
      }
    }
    if (has("chords")) drawBeams(g, box, W, tick);
    active.forEach((on, t) => drawPlayer(box, t, Math.round((W * (t + 0.5)) / 4), on, on && hits[t], tick, t === 0 && has("beats")));
    if (has("melodies")) {
      box("#fff4e0", 0, 0, W, 1);
      for (let x = 1, i = 0; x < W; x += 9, i++) for (let y = 0; y < 4; y++) box(RAINBOW[i % 7], x + y, 1 + y, 7 - y * 2, 1);
    }
    box("#24123a", 0, 50, W, 14);
    // The crowd grows with the level.
    for (let x = 2, i = 0; x < W; x += 10, i++) {
      if ((i * 3) % 4 >= level) continue;
      const y = 54 + (i % 2) * 2 - ((tick + i) % 4 < 2 ? 2 : 0);
      box("#0d0720", x, y, 6, 6);
      box("#0d0720", x - 1, y + 6, 8, 12);
      if ((level === 4 || party !== null) && i % 3 === 0) box("#0d0720", x + 7, y - 5, 2, 12);
    }
    if (party === null) return;
    for (let i = 0; i < 48; i++) {
      const y = party * 3 - ((i * 17) % 40);
      if (y >= 0 && y < 62) box(RAINBOW[i % 7], (i * 37 + (party + i) % 3) % W, y, 2, (party + i) % 2 ? 2 : 1);
    }
  }

  // Whole pixels only: pick the zoom that gets closest to the wanted number of columns.
  function fit(canvas, columns) {
    const width = canvas.parentElement.clientWidth;
    const px = Math.max(2, Math.round(width / columns));
    canvas.width = Math.floor(width / px);
    canvas.style.width = canvas.width * px + "px";
  }

  function giftsOf(progress) {
    return GIFTS.filter((slug) => progress.lessons[slug] !== undefined && progress.lessons[slug].starred === true);
  }

  Object.assign(window.LM || (window.LM = {}), {
    stage: { draw: draw, fit: fit, giftsOf: giftsOf, partyTicks: PARTY_TICKS },
  });
})();
