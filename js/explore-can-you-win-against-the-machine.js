(() => {
  "use strict";

  const START = 10;
  const HOOK_FLIPS = 3; // the first flips are kind, so that you stay
  const HOOK_WIN = 0.7;
  const MODES = { friendly: 0.49, normal: 0.45, brutal: 0.4 };

  const TEXT = {
    en: {
      word: "GAMBLING!",
      title: { sub: "Can you beat the machine?", start: "Tap to begin" },
      story: {
        skip: "Skip",
        next: "Next",
        take: "Take the $10",
        lines: [
          "You know my face. They put it on slot machines.",
          "The person who made this game has friends who played. They were told: you will not win. They played anyway.",
          "Some ran out of money to top up.",
          "Some went to jail.",
          "Some took their own lives out of shame.",
          "In 2025, 12.3 million people in Indonesia paid money into online gambling.",
          "Everyone wants the big win. Money makes every problem go away, if you have none. The machine knows that.",
          "So here is $10. Heads or tails. Can you win it?",
        ],
      },
      game: {
        balance: "Balance",
        head: "Head",
        tail: "Tail",
        stake: "Stake: ${stake}",
        spinning: "...",
        won: "{side}! +${stake}",
        lost: "{side}. -${stake}",
        chart: "Your balance after each flip: {list}",
      },
      say: {
        start: ["Pick a side. The first one is only $1."],
        firstWin: ["See? Easy money."],
        win: ["You feel that? That is why people stay.", "Lucky hand. Again?", "Why stop now?", "Imagine if you had bet more."],
        streak: ["{n} in a row! You must be good at this."],
        peak: ["${balance}! You could leave now. You will not."],
        firstLoss: ["Only a small loss. You can win it back."],
        loss: ["So close. One more.", "Win it back. Everyone says that.", "The next one has to be yours. Right?", "The coin does not remember. You do."],
        losing: ["{n} losses in a row. It must turn soon. Must it?"],
        raise: ["The stake is ${stake} now. Small bets are boring."],
        low: ["That was the lunch money.", "Just ${balance} left. Go big, or go home?"],
        exit: ["Looking for the exit? I hid it in the top corner."],
      },
      end: {
        lose: "YOU LOSE!",
        left: "YOU LEFT WITH ${balance}",
        flips: "Flips",
        won: "Won",
        best: "Best",
        kept: "Left",
        again: "Play again",
        peak: "At flip {flip} you had ${best}. You kept going.",
        noPeak: "You never even got above $10.",
        door: "You found the door. I hid it on purpose. The machine never wants you to see it.",
        rigged: "It felt like 50/50. It was not. Your first 3 flips had a 70% chance, to hook you. After that, {chance}%.",
        show: "The spinning was just a show. I saw your pick first, then I chose the side.",
        house: "Real machines do not even need to cheat. They keep a small share of every bet, and time does the rest. An illegal site can also cheat, and nobody checks.",
        addiction: "About 60% of the money lost comes from people who gamble at harmful levels, says the WHO. The machine lives off the ones who cannot stop.",
        moral: "You cannot beat the machine. You can only stop playing.",
        ahead: "You are not behind, and that is rare. It only stays true if you never come back.",
        behind: "You lost ${lost}. Leaving is still the best move you made today.",
        help: "Is someone you know stuck in this? Talk to them. In Indonesia, call 119 ext. 8. It is free, day and night.",
      },
      menu: {
        open: "Open the secret menu",
        close: "Close the menu",
        title: "Secret menu",
        mode: "Difficulty",
        friendly: "Friendly",
        normal: "Normal",
        brutal: "Brutal",
        note: { friendly: "Feels fair. Slightly tilted.", normal: "Looks fair. Quietly tilted.", brutal: "Fast lesson." },
        stake: "Stake",
        all: "All in",
        stakeNote: "Zeus raises the stake as you play.",
        language: "Language",
        sound: "Sound",
        on: "On",
        off: "Off",
        walk: "Walk away with ${balance}",
        sources: "Sources:",
      },
    },
    id: {
      word: "JUDI!",
      title: { sub: "Bisa mengalahkan mesin?", start: "Ketuk untuk mulai" },
      story: {
        skip: "Lewati",
        next: "Lanjut",
        take: "Ambil $10",
        lines: [
          "Kamu kenal wajahku. Mereka memasangnya di mesin slot.",
          "Pembuat gim ini punya teman yang ikut main. Mereka sudah diberi tahu: kamu nggak akan menang. Mereka tetap main.",
          "Ada yang kehabisan uang untuk isi saldo.",
          "Ada yang masuk penjara.",
          "Ada yang mengakhiri hidupnya karena malu.",
          "Sepanjang 2025, 12,3 juta orang di Indonesia menyetor uang ke judi online.",
          "Semua orang ingin menang besar. Saat nggak punya uang, rasanya uang bisa membereskan semua masalah. Mesin tahu itu.",
          "Ini $10 buat kamu. Kepala atau ekor. Bisa menang?",
        ],
      },
      game: {
        balance: "Saldo",
        head: "Kepala",
        tail: "Ekor",
        stake: "Taruhan: ${stake}",
        spinning: "...",
        won: "{side}! +${stake}",
        lost: "{side}. -${stake}",
        chart: "Saldo kamu setelah tiap lemparan: {list}",
      },
      say: {
        start: ["Pilih satu sisi. Yang pertama cuma $1."],
        firstWin: ["Tuh, kan? Gampang."],
        win: ["Enak, ya? Itu yang bikin orang betah.", "Tanganmu hoki. Lagi?", "Masa berhenti sekarang?", "Coba tadi taruhannya lebih besar."],
        streak: ["Menang {n} kali beruntun! Kamu pasti jago."],
        peak: ["${balance}! Kamu bisa pergi sekarang. Tapi kamu nggak akan pergi."],
        firstLoss: ["Cuma kalah sedikit. Nanti juga balik modal."],
        loss: ["Nyaris. Sekali lagi.", "Balik modal dulu. Semua orang bilang begitu.", "Berikutnya pasti giliranmu. Iya, kan?", "Koin nggak punya ingatan. Kamu punya."],
        losing: ["Kalah {n} kali beruntun. Sebentar lagi pasti menang. Yakin?"],
        raise: ["Taruhannya sekarang ${stake}. Taruhan kecil itu membosankan."],
        low: ["Itu tadi uang makan siang.", "Sisa ${balance}. Pasang semua, atau pulang?"],
        exit: ["Cari pintu keluar? Aku sembunyikan di pojok atas."],
      },
      end: {
        lose: "KAMU KALAH!",
        left: "PULANG BAWA ${balance}",
        flips: "Lemparan",
        won: "Menang",
        best: "Puncak",
        kept: "Sisa",
        again: "Main lagi",
        peak: "Di lemparan ke-{flip} saldomu ${best}. Kamu tetap lanjut.",
        noPeak: "Saldomu nggak pernah lewat dari $10.",
        door: "Kamu menemukan pintunya. Aku sengaja menyembunyikannya. Mesin nggak pernah mau kamu melihatnya.",
        rigged: "Rasanya seperti 50/50, padahal nggak. Tiga lemparan pertama peluangmu 70%, biar kamu terpancing. Setelah itu, {chance}%.",
        show: "Koin yang berputar itu cuma pertunjukan. Aku lihat pilihanmu dulu, baru menentukan sisinya.",
        house: "Mesin sungguhan bahkan nggak perlu curang. Ia mengambil sedikit dari tiap taruhan, sisanya soal waktu. Situs ilegal bisa juga curang, dan nggak ada yang memeriksa.",
        addiction: "Menurut WHO, sekitar 60% uang yang kalah datang dari orang yang berjudi di tingkat berbahaya. Mesin hidup dari mereka yang nggak bisa berhenti.",
        moral: "Kamu nggak bisa mengalahkan mesin. Kamu cuma bisa berhenti main.",
        ahead: "Kamu nggak rugi, dan itu jarang. Tetap begitu asal kamu nggak kembali.",
        behind: "Kamu rugi ${lost}. Pergi tetap langkah terbaikmu hari ini.",
        help: "Ada orang dekatmu yang terjebak judi? Ajak bicara. Di Indonesia, telepon 119 ext. 8. Gratis, siang dan malam.",
      },
      menu: {
        open: "Buka menu rahasia",
        close: "Tutup menu",
        title: "Menu rahasia",
        mode: "Kesulitan",
        friendly: "Ramah",
        normal: "Normal",
        brutal: "Brutal",
        note: { friendly: "Terasa adil. Sedikit miring.", normal: "Kelihatan adil. Diam-diam miring.", brutal: "Pelajaran cepat." },
        stake: "Taruhan",
        all: "Semua",
        stakeNote: "Zeus menaikkan taruhan selama kamu main.",
        language: "Bahasa",
        sound: "Suara",
        on: "Nyala",
        off: "Mati",
        walk: "Pergi bawa ${balance}",
        sources: "Sumber:",
      },
    },
  };

  const $ = (id) => document.getElementById(id);
  const stage = $("stage");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  function recall(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch { /* private mode: play without memory */ }
  }

  const savedLang = recall("toy-lang");
  const setting = {
    lang: TEXT[savedLang] ? savedLang : /^id/i.test(navigator.language) ? "id" : "en",
    mode: "normal",
    stake: "zeus",
    sound: recall("toy-sound") === "off" ? "off" : "on",
  };
  let scene = "title";
  let page = 0;
  let run = null;
  let runId = 0;

  function t(key, values = {}) {
    let text = key.split(".").reduce((node, part) => node[part], TEXT[setting.lang]);
    if (Array.isArray(text)) text = pick(text);
    return text.replace(/\{(\w+)\}/g, (_, name) => values[name]);
  }

  // ---------------------------------------------------------------- sound
  let audio = null;
  function tone(freq, start, length, type = "square", volume = 0.04, slideTo = freq) {
    if (setting.sound === "off") return;
    try {
      audio ??= new AudioContext();
      const at = audio.currentTime + start;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, at);
      osc.frequency.exponentialRampToValueAtTime(slideTo, at + length);
      gain.gain.setValueAtTime(volume, at);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
      osc.connect(gain).connect(audio.destination);
      osc.start(at);
      osc.stop(at + length);
    } catch { /* no audio here: the game works without it */ }
  }
  const sounds = {
    letter: () => tone(150 + Math.random() * 40, 0, 0.04, "square", 0.018),
    tick: () => tone(1500, 0, 0.03, "square", 0.015),
    land: () => tone(1900, 0, 0.25, "triangle", 0.08),
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.07, 0.14)),
    lose: () => [330, 262, 196].forEach((f, i) => tone(f, i * 0.1, 0.18)),
    thunder: () => { tone(110, 0, 1.1, "sawtooth", 0.12, 28); tone(73, 0.08, 1.3, "square", 0.08, 24); },
  };

  // ---------------------------------------------------------------- pictures
  function load(name) {
    const image = new Image();
    image.src = `/img/gambling/${name}.png`;
    image.decode().then(() => { drawCoin(coinTurn, 0); drawZeus(); }, () => {});
    return image;
  }
  const art = Object.fromEntries(["zeus", "coin", "olympus", "floor", "clouds", "column"].map((name) => [name, load(name)]));

  function sheet(w, h) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    return canvas;
  }

  // Sky colours from top to horizon, and a tint laid over the land.
  const MOODS = {
    day: { sky: ["#2f55b4", "#4a7cd4", "#7db2ec", "#cfe6f4"], tint: "#ffffff" },
    gold: { sky: ["#4a6cc8", "#8aa8e4", "#ffd49a", "#fff0b8"], tint: "#fff0d0" },
    dusk: { sky: ["#2a2464", "#5a3a8c", "#b85a90", "#f4a06a"], tint: "#c8a0c0" },
    night: { sky: ["#0c0c28", "#16184a", "#262a6c", "#40488c"], tint: "#5a62a8", stars: true },
    storm: { sky: ["#100c20", "#221c3c", "#3a3054", "#5c4a68"], tint: "#706890", rain: true },
  };
  let mood = "day";
  let px = 2;
  let W = 0;
  let H = 0;
  let columnLeft = 0;
  const skies = {};
  const sceneCanvas = $("scene");
  const ctx = sceneCanvas.getContext("2d");
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  function skyFor(name) {
    if (skies[name]) return skies[name];
    const canvas = sheet(W, H);
    const g = canvas.getContext("2d");
    const picture = g.createImageData(W, H);
    const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    // The tint goes over the whole picture later, so take it out of the sky first.
    const tint = rgb(MOODS[name].tint);
    const stops = MOODS[name].sky.map((c) => rgb(c).map((v, i) => Math.min(255, (v * 255) / tint[i])));
    const steps = 12;
    const horizon = H - 60;
    const palette = Array.from({ length: steps + 1 }, (_, i) => {
      const at = (i / steps) * (stops.length - 1);
      const low = Math.min(Math.floor(at), stops.length - 2);
      return stops[low].map((v, k) => v + (stops[low + 1][k] - v) * (at - low));
    });
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const level = Math.min(1, y / horizon) * steps + BAYER[(y % 4) * 4 + (x % 4)] / 16 - 0.5;
        const color = palette[Math.max(0, Math.min(steps, Math.round(level)))];
        picture.data.set([color[0], color[1], color[2], 255], (y * W + x) * 4);
      }
    }
    g.putImageData(picture, 0, 0);
    return (skies[name] = canvas);
  }

  // The friends. h hair, s skin, c shirt, b trousers, k shoes, p phone.
  const FRIEND = ["...hhhh...", "..hhhhhh..", "..hhssss..", "..hsssks..", "...ssss...", "..cccc....", ".ccccccpp.", ".ccccsspp.", ".cccccc...", ".cckccc...", "..ckccc...", "..bbbbb...", "..bbbbb...", "..bb.bb...", "..bb.bb...", "..bb.bb...", "..kk.kkk.."];
  const SHIRTS = ["#d8503c", "#3a8ac0", "#4a9a5c", "#d89a34", "#8a5ab8"];
  const friends = SHIRTS.map((shirt, n) => {
    const body = { h: n % 2 ? "#3a2420" : "#1c1624", s: ["#c98a5c", "#b4754c", "#dca070"][n % 3], c: shirt, b: "#2c3458", k: "#1a1024", p: "#c8f4ff" };
    const flat = sheet(12, 19);
    const g = flat.getContext("2d");
    FRIEND.forEach((row, y) => [...row].forEach((c, x) => {
      if (c === ".") return;
      g.fillStyle = body[c];
      g.fillRect(x + 1, y + 1, 1, 1);
    }));
    const shadow = silhouette(flat, "#1a1024");
    const canvas = sheet(12, 19);
    const out = canvas.getContext("2d");
    for (const [x, y] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) out.drawImage(shadow, x, y);
    out.drawImage(flat, 0, 0);
    return canvas;
  });

  function silhouette(source, color) {
    const canvas = sheet(source.width, source.height);
    const g = canvas.getContext("2d");
    g.drawImage(source, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = color;
    g.fillRect(0, 0, canvas.width, canvas.height);
    return canvas;
  }
  const crowdShapes = ["#4a4a8c", "#3c3c78", "#303064", "#262654", "#1e1c46", "#161438", "#100e2c"].map((color) => silhouette(friends[0], color));

  // What stands on the marble while Zeus talks: friends who go dark one by one, then the 12.3 million.
  const STORY_MOODS = ["day", "dusk", "dusk", "dusk", "night", "night", "night", "dusk"];
  let storyChangedAt = 0;

  function drawFriends(now) {
    const since = now - storyChangedAt;
    const y = H - 44;
    const left = columnLeft + 100;
    if (page >= 5 && page <= 6) {
      for (let row = 0; row < crowdShapes.length; row++) {
        for (let i = 0; i * 11 < W + 11; i++) {
          const order = ((i * 37 + row * 71) % 97) / 97;
          if (!calm && since < order * 1400) continue;
          const x = i * 11 - (row % 2) * 5;
          const top = H - 58 + row * 8;
          ctx.drawImage(crowdShapes[row], x, top);
          ctx.fillStyle = (i * 13 + row * 7 + Math.floor(now / 700)) % 11 ? "#9adcff" : "#e8fbff";
          ctx.fillRect(x + 8, top + 7, 2, 2);
        }
      }
      return;
    }
    if (page < 1 || page > 4) return;
    friends.forEach((friend, i) => {
      const leavesOn = { 1: 2, 3: 3, 0: 4 }[i]; // the page that takes this friend, if any
      if (page > leavesOn) return;
      const leaving = page === leavesOn;
      const fade = leaving ? (calm ? 1 : Math.min(1, Math.max(0, (since - 500) / 1200))) : 0;
      if (fade === 1) return;
      const x = left + i * 17;
      const bob = calm || leaving ? 0 : (Math.floor(now / 480) + i) % 4 === 0 ? 1 : 0;
      ctx.fillStyle = `rgb(20 12 40 / ${45 * (1 - fade)}%)`;
      ctx.fillRect(x + 1, y + 18, 10, 2);
      for (let v = 0; v < 19; v++) {
        for (let u = 0; u < 12; u++) if (BAYER[(v % 4) * 4 + (u % 4)] / 16 >= fade) ctx.drawImage(friend, u, v, 1, 1, x + u, y + v + bob, 1, 1);
      }
      if (!leaving) {
        ctx.fillStyle = "rgb(200 244 255 / 22%)";
        ctx.fillRect(x + 4, y + 3 + bob, 6, 7);
      }
    });
  }

  let flashUntil = 0;
  function drawScene(now) {
    const look = MOODS[mood];
    const time = calm ? 0 : now;
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(skyFor(mood), 0, 0);
    if (look.stars) {
      for (let i = 0; i < W / 5; i++) {
        ctx.fillStyle = (i * 7 + Math.floor(time / 400)) % 13 ? "#8a94d8" : "#ffffff";
        ctx.fillRect((i * 167) % W, (i * i * 31 + i * 53) % Math.max(1, H - 110), 1, 1);
      }
    }
    for (let i = 0; i < 6; i++) {
      const span = W + 96;
      const x = ((i * 211 + (time / 1000) * (1.5 + (i % 3))) % span) - 96;
      ctx.drawImage(art.clouds, (i % 3) * 96, 0, 96, 32, Math.round(x), 6 + ((i * 47) % Math.max(40, H - 190)), 96, 32);
    }
    // The temple is at 520 of 960. Keep it right of the words on wide screens.
    const land = Math.round(Math.min(W * 0.72, 520)) - 520;
    ctx.drawImage(art.olympus, land, H - 56 - 170);
    ctx.drawImage(art.floor, Math.round(W / 2) - 480, H - 56);
    if (columnLeft > 60) {
      ctx.drawImage(art.column, columnLeft - 58, H - 36 - 220);
      ctx.drawImage(art.column, W - columnLeft + 14, H - 36 - 220);
    }
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = look.tint;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
    if (scene === "story") drawFriends(now);
    if (look.rain && !calm) {
      ctx.fillStyle = "rgb(170 190 240 / 55%)";
      for (let i = 0; i < W / 2.5; i++) ctx.fillRect((i * 97 + Math.floor(now / 40)) % W, (i * 173 + Math.floor(now / 5)) % H, 1, 5);
    }
    if (now < flashUntil && !calm) {
      ctx.fillStyle = "rgb(230 240 255 / 60%)";
      ctx.fillRect(0, 0, W, H);
    }
  }

  // Frames of img/gambling/zeus.png
  const POSE = { idle: 0, crackle: 1, blink: 2, talk: 3, grin: 4, wrath: 5, wrathCrackle: 6, wrathTalk: 7 };
  const zeusCtx = $("zeus").getContext("2d");
  let zeusMood = "calm";
  function drawZeus(now = 0) {
    const talking = typing && !calm && Math.floor(now / 130) % 2 === 0;
    const crackle = !calm && Math.floor(now / 90) % 23 < 2;
    let pose = crackle ? POSE.crackle : POSE.idle;
    if (zeusMood === "wrath") pose = talking ? POSE.wrathTalk : crackle ? POSE.wrathCrackle : POSE.wrath;
    else if (talking) pose = POSE.talk;
    else if (zeusMood === "grin") pose = POSE.grin;
    else if (!calm && now % 4200 < 140) pose = POSE.blink;
    zeusCtx.clearRect(0, 0, 96, 112);
    const breath = !calm && Math.floor(now / 900) % 2 ? 1 : 0;
    zeusCtx.drawImage(art.zeus, pose * 96, 0, 96, 112, 0, breath, 96, 112);
  }

  // ---------------------------------------------------------------- coin
  const coinCtx = $("coin").getContext("2d");
  let coinTurn = 0; // half turns: even shows the head, odd the tail
  const EDGES = ["#6a3a0e", "#a8641a"];
  let edges = null;
  let sparks = null; // { at, won }

  function drawCoin(turn, height, now = 0) {
    if (!art.coin.naturalWidth) return;
    if (!edges) {
      const face = sheet(64, 64);
      face.getContext("2d").drawImage(art.coin, 0, 0);
      edges = EDGES.map((color) => silhouette(face, color));
    }
    const g = coinCtx;
    const angle = turn * Math.PI;
    const wide = Math.max(2, Math.round((Math.abs(Math.cos(angle)) * 64) / 2) * 2);
    const thick = Math.round(Math.abs(Math.sin(angle)) * 9);
    const face = Math.cos(angle) >= 0 ? 0 : 1;
    const top = 22 - Math.round(height);
    const left = 44 - wide / 2 - Math.floor(thick / 2);
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, 88, 92);
    const shadow = Math.round((wide / 2 + 6) * (1 - height / 60));
    g.fillStyle = "rgb(20 12 40 / 40%)";
    g.fillRect(44 - shadow, 87, shadow * 2, 3);
    g.fillRect(46 - shadow, 86, shadow * 2 - 4, 5);
    for (let i = thick; i > 0; i--) g.drawImage(edges[i % 2], left + i, top, wide, 64);
    g.drawImage(art.coin, face * 64, 0, 64, 64, left, top, wide, 64);
    if (sparks && !calm) {
      const age = (now - sparks.at) / 600;
      if (age < 1) {
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2;
          const far = 30 + age * 22;
          g.fillStyle = sparks.won ? (i % 2 ? "#fff6c0" : "#ffd84a") : i % 2 ? "#8a7aa8" : "#4a3f6e";
          const size = age < 0.5 ? 3 : 2;
          g.fillRect(Math.round(44 + Math.cos(a) * far), Math.round(54 + Math.sin(a) * far * 0.8 + (sparks.won ? 0 : age * age * 26)), size, size);
        }
      } else sparks = null;
    }
  }

  // Spins fast, slows down for the suspense and stops flat on the side that came up.
  function spinCoin(side) {
    const from = coinTurn % 2;
    const to = 14 + side;
    const length = calm ? 350 : 1750;
    const begin = performance.now();
    let lastSide = -1;
    return new Promise((done) => {
      function frame(now) {
        const k = Math.max(0, Math.min(1, (now - begin) / length));
        if (k === 1) {
          coinTurn = side;
          drawCoin(side, 0, now);
          done();
          return;
        }
        if (!calm) {
          coinTurn = from + (to - from) * (1 - (1 - k) ** 2.3);
          const half = Math.floor(coinTurn + 0.5);
          if (half !== lastSide) { lastSide = half; sounds.tick(); }
          const height = k < 0.62 ? Math.sin((k / 0.62) * Math.PI) * 21 : k < 0.8 ? Math.sin(((k - 0.62) / 0.18) * Math.PI) * 4 : 0;
          drawCoin(coinTurn, height, now);
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  // ---------------------------------------------------------------- chart
  function drawChart() {
    const canvas = $("chart");
    const w = Math.max(40, Math.floor(canvas.clientWidth / px));
    const h = 32;
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext("2d");
    g.fillStyle = "rgb(26 16 36 / 72%)";
    g.fillRect(0, 0, w, h);
    const list = run.balances;
    const top = Math.max(START * 1.5, run.best);
    const yAt = (money) => Math.round(h - 4 - (money / top) * (h - 9));
    const gap = Math.min(12, (w - 10) / Math.max(1, list.length - 1));
    g.fillStyle = "#8a7ab8";
    for (let x = 2; x < w - 2; x += 4) g.fillRect(x, yAt(START), 2, 1);
    for (let i = 1; i < list.length; i++) {
      const [x0, x1] = [4 + (i - 1) * gap, 4 + i * gap];
      const [y0, y1] = [yAt(list[i - 1]), yAt(list[i])];
      const steps = Math.ceil(Math.max(x1 - x0, Math.abs(y1 - y0), 1));
      g.fillStyle = list[i] > list[i - 1] ? "#8df08a" : "#ff6a54";
      for (let s = 0; s <= steps; s++) g.fillRect(Math.round(x0 + ((x1 - x0) * s) / steps), Math.round(y0 + ((y1 - y0) * s) / steps), 2, 2);
    }
    const last = list.length - 1;
    g.fillStyle = "#ffffff";
    g.fillRect(Math.round(4 + last * gap) - 1, yAt(list[last]) - 1, 4, 4);
    canvas.setAttribute("aria-label", t("game.chart", { list: list.map((n) => `$${n}`).join(", ") }));
  }

  // ---------------------------------------------------------------- talking
  let typing = null; // { finish }
  function say(element, text) {
    typing?.finish();
    const shown = document.createElement("span");
    const rest = document.createElement("span");
    rest.className = "rest";
    rest.textContent = text;
    element.replaceChildren(shown, rest);
    if (element !== $("comment")) $("live").textContent = text;
    if (calm) { shown.textContent = text; rest.remove(); return; }
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      shown.textContent = text.slice(0, i);
      rest.textContent = text.slice(i);
      if (i % 3 === 0) sounds.letter();
      if (i >= text.length) typing?.finish();
    }, 26);
    typing = {
      finish() {
        clearInterval(timer);
        shown.textContent = text;
        rest.remove();
        typing = null;
      },
    };
  }

  // ---------------------------------------------------------------- scenes
  function show(next) {
    typing?.finish();
    scene = next;
    page = 0;
    stage.dataset.scene = next;
    for (const name of ["title", "story", "game", "end"]) $(name).hidden = name !== next;
    $("comment").hidden = next !== "game";
    $("stats").hidden = next !== "end";
    zeusMood = "calm";
    scrollTo(0, 0);
  }

  function showStory() {
    mood = STORY_MOODS[page];
    storyChangedAt = performance.now();
    const last = page === TEXT[setting.lang].story.lines.length - 1;
    $("story-next").textContent = t(last ? "story.take" : "story.next");
    $("skip").hidden = last;
    say($("story-text"), TEXT[setting.lang].story.lines[page]);
  }

  function startGame() {
    runId += 1;
    $("menu-open").classList.remove("hint");
    run = { balance: START, balances: [START], best: START, bestFlip: 0, wins: 0, streak: 0, hinted: false, busy: false, chance: MODES[setting.mode] };
    coinTurn = 0;
    sparks = null;
    show("game");
    mood = "day";
    drawCoin(0, 0);
    renderGame();
    comment("start");
    focusOn(document.querySelector("[data-pick]"));
  }

  const flips = () => run.balances.length - 1;

  function nextStake() {
    const asked = { 1: 1, 5: 5, all: run.balance, zeus: Math.max(1 + Math.floor(flips() / 4), Math.floor(run.balance / 8)) }[setting.stake];
    return Math.min(asked, run.balance);
  }

  function renderGame() {
    $("balance").textContent = `$${run.balance}`;
    if (!run.busy) $("result").textContent = t("game.stake", { stake: nextStake() });
    drawChart();
    renderMenu();
    for (const button of document.querySelectorAll("[data-pick]")) button.disabled = run.busy;
  }

  function comment(kind, values) {
    const text = t(`say.${kind}`, values);
    say($("comment"), text);
    return text;
  }

  function react(won, stakeBefore) {
    const n = Math.abs(run.streak);
    const values = { n, balance: run.balance, stake: nextStake() };
    if (won && run.wins === 1) return comment("firstWin");
    if (!won && flips() - run.wins === 1) return comment("firstLoss");
    if (!run.hinted && flips() >= 7) {
      run.hinted = true;
      $("menu-open").classList.add("hint");
      return comment("exit");
    }
    if (!won && run.balance <= 3) return comment("low", values);
    if (setting.stake === "zeus" && values.stake > stakeBefore && Math.random() < 0.6) return comment("raise", values);
    if (won && run.balance === run.best && run.balance >= 14) return comment("peak", values);
    if (n >= 3) return comment(won ? "streak" : "losing", values);
    return comment(won ? "win" : "loss", values);
  }

  async function flip(choice) {
    if (!run || run.busy || scene !== "game") return;
    const id = runId;
    const stake = nextStake();
    const chance = flips() < HOOK_FLIPS ? HOOK_WIN : MODES[setting.mode];
    // The pick comes first and the side is made to fit. The ending admits it.
    const won = Math.random() < chance;
    const side = won ? choice : 1 - choice;
    run.busy = true;
    typing?.finish();
    zeusMood = "calm";
    $("result").textContent = t("game.spinning");
    renderGame();
    await spinCoin(side);
    if (id !== runId || scene !== "game") return;

    run.balance += won ? stake : -stake;
    run.balances.push(run.balance);
    run.wins += won ? 1 : 0;
    run.streak = won ? Math.max(0, run.streak) + 1 : Math.min(0, run.streak) - 1;
    if (run.balance > run.best) { run.best = run.balance; run.bestFlip = flips(); }
    if (flips() > HOOK_FLIPS) run.chance = chance;
    sparks = { at: performance.now(), won };
    sounds.land();
    (won ? sounds.win : sounds.lose)();
    zeusMood = won ? "calm" : "grin";
    mood = run.balance >= 14 ? "gold" : run.balance >= 7 ? "day" : run.balance >= 4 ? "dusk" : "storm";

    const outcome = t(won ? "game.won" : "game.lost", { side: t(side ? "game.tail" : "game.head"), stake });
    $("result").textContent = outcome;
    const money = document.querySelector(".money");
    money.classList.remove("up", "down");
    money.classList.add(won ? "up" : "down");
    setTimeout(() => money.classList.remove("up", "down"), 900);
    renderGame();

    if (run.balance === 0) {
      $("live").textContent = outcome;
      if (!calm) stage.classList.add("shake");
      await wait(calm ? 600 : 1500);
      stage.classList.remove("shake");
      if (id === runId && scene === "game") showEnd(false);
      return;
    }
    const line = react(won, stake);
    $("live").textContent = `${outcome} ${t("game.balance")}: $${run.balance}. ${line}`;
    await wait(calm ? 0 : 650);
    if (id !== runId || scene !== "game") return;
    run.busy = false;
    renderGame();
    // Disabling a button drops the keyboard focus, so give it back.
    if (document.activeElement === document.body) focusOn(document.querySelector(`[data-pick="${choice}"]`));
  }

  function endPages() {
    const pages = [];
    if (run.left) pages.push("door");
    if (flips() > 0) {
      if (!run.left) pages.push(run.bestFlip ? "peak" : "noPeak");
      pages.push("rigged", "show");
    }
    pages.push("house", "addiction");
    pages.push(!run.left ? "moral" : run.balance >= START ? "ahead" : "behind");
    pages.push("help");
    return pages;
  }

  function showEndPage() {
    const pages = endPages();
    const values = { flip: run.bestFlip, best: run.best, balance: run.balance, lost: START - run.balance, chance: Math.round(run.chance * 100) };
    $("end-title").textContent = t(run.left ? "end.left" : "end.lose", values);
    $("end-page").textContent = `${page + 1}/${pages.length}`;
    $("end-next").hidden = page === pages.length - 1;
    $("stat-flips").textContent = flips();
    $("stat-won").textContent = run.wins;
    $("stat-best").textContent = `$${run.best}`;
    $("stat-left").textContent = `$${run.balance}`;
    say($("end-text"), t(`end.${pages[page]}`, values));
  }

  function showEnd(left) {
    run.left = left;
    run.busy = true;
    show("end");
    $("end").classList.toggle("free", left);
    mood = left ? "gold" : "storm";
    if (!left) {
      zeusMood = "wrath";
      flashUntil = performance.now() + 140;
      sounds.thunder();
    } else sounds.win();
    showEndPage();
    $("live").textContent = `${$("end-title").textContent} ${$("live").textContent}`;
    focusOn($("end-next"));
  }

  // ---------------------------------------------------------------- words and settings
  function renderText() {
    document.documentElement.lang = setting.lang;
    for (const element of document.querySelectorAll("[data-i18n]")) {
      element.textContent = t(element.dataset.i18n);
    }
    const word = TEXT[setting.lang].word;
    $("word").style.setProperty("--letters", word.length);
    $("word").setAttribute("aria-label", word);
    $("word").replaceChildren(...[...word].map((letter, i) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.ariaHidden = "true";
      span.style.setProperty("--i", i);
      return span;
    }));
    $("menu-open").ariaLabel = t("menu.open");
    $("menu-close").ariaLabel = t("menu.close");
    renderMenu();
    if (scene === "story") showStory();
    if (scene === "game") { renderGame(); if (!run.busy) comment(flips() ? "exit" : "start"); }
    if (scene === "end") showEndPage();
  }

  function renderMenu() {
    for (const group of document.querySelectorAll("[data-setting]")) {
      for (const button of group.children) button.ariaPressed = String(button.value === setting[group.dataset.setting]);
    }
    $("mode-note").textContent = t(`menu.note.${setting.mode}`);
    $("walk").hidden = scene !== "game";
    if (!run) return;
    $("walk").textContent = t("menu.walk", { balance: run.balance });
    $("walk").disabled = run.busy; // a coin in the air is already a bet
  }

  $("menu-open").addEventListener("click", () => {
    $("menu-open").classList.remove("hint");
    renderMenu();
    $("menu").showModal();
  });
  $("menu-close").addEventListener("click", () => $("menu").close());
  $("menu").addEventListener("click", (event) => {
    if (event.target === $("menu")) {
      const box = $("menu").getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) $("menu").close();
      return;
    }
    const button = event.target.closest("[data-setting] button");
    if (!button) return;
    const name = button.parentElement.dataset.setting;
    setting[name] = button.value;
    if (name === "sound") remember("toy-sound", button.value);
    if (name === "lang") { remember("toy-lang", button.value); renderText(); }
    else if (scene === "game") renderGame(); // draws the menu too
    else renderMenu();
  });
  $("walk").addEventListener("click", () => {
    $("menu").close();
    showEnd(true);
  });

  for (const button of document.querySelectorAll("[data-pick]")) button.addEventListener("click", () => flip(Number(button.dataset.pick)));
  $("again").addEventListener("click", startGame);
  $("skip").addEventListener("click", startGame);

  // Only move the focus for people who use a keyboard or a screen reader, so nobody else sees focus rings.
  let byKeyboard = false;
  function focusOn(element) {
    if (byKeyboard) element.focus({ preventScroll: true });
  }
  document.addEventListener("click", (event) => { byKeyboard = event.detail === 0; }, true);

  // Title, story and ending turn the page wherever you tap.
  stage.addEventListener("click", (event) => {
    if (event.target.closest("#menu-open, #skip, #again, .picks")) return;
    if (scene === "title") {
      show("story");
      showStory();
      focusOn($("story-next"));
    } else if (scene === "story") {
      if (typing) typing.finish();
      else if (page < TEXT[setting.lang].story.lines.length - 1) { page += 1; showStory(); }
      else startGame();
    } else if (scene === "end") {
      if (typing) typing.finish();
      else if (page < endPages().length - 1) {
        page += 1;
        showEndPage();
        if ($("end-next").hidden) focusOn($("again"));
      }
    }
  });

  // ---------------------------------------------------------------- size and clock
  function resize() {
    const wide = document.documentElement.clientWidth;
    px = Math.max(2, Math.min(Math.floor(wide / 190), Math.floor(innerHeight / 269)));
    document.documentElement.style.setProperty("--px", `${px}px`);
    W = Math.ceil(wide / px);
    H = Math.ceil(innerHeight / px);
    columnLeft = Math.max(0, Math.round((W - 190) / 2));
    sceneCanvas.width = W;
    sceneCanvas.height = H;
    sceneCanvas.style.width = `${W * px}px`;
    sceneCanvas.style.height = `${H * px}px`;
    for (const name in skies) delete skies[name];
    if (scene === "game") drawChart();
  }

  let lastTick = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    if (now - lastTick < 50) return; // 20 pictures a second look right for pixel art
    lastTick = now;
    drawScene(now);
    drawZeus(now);
    if (scene === "game" && !run.busy) drawCoin(coinTurn, calm ? 0 : Math.floor(now / 500) % 2, now);
    else if (scene === "game" && sparks) drawCoin(coinTurn, 0, now);
  }

  addEventListener("resize", resize);
  resize();
  renderText();
  requestAnimationFrame(tick);
})();
