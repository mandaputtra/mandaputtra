(function () {
  "use strict";

  const KEY_PROGRESS = "lm:progress:v1";
  const KEY_LANG = "lm:lang:v1";

  const LM_TEXT = {
    id: {
      back: "Explore",
      title: "Buat Lagu",
      intro: "Band-nya masih tidur. Ketuk kotak untuk membangunkan pemainnya.",
      tap: "Satu kotak per kolom, ketuk lagi untuk berhenti. Ketuk pemain untuk ganti polanya.",
      noAudio: "Browser ini tidak bisa memutar suara.",
      song: "Lagu kamu",
      stop: "Berhenti",
      resume: "Ketuk untuk lanjut bermain",
      silent: "Tidak ada suara? Minta orang dewasa memeriksa suaranya.",
      grownUps: "Untuk orang dewasa: pelankan volume, terutama saat memakai headphone.",
      unofficial: "Tidak resmi. Tidak dibuat oleh atau berafiliasi dengan Ableton.",
      inspired: "Terinspirasi dari Ableton Learning Music",
      noscript: "Halaman ini butuh JavaScript untuk memutar suara.",
      track0: "Drum",
      track1: "Bass",
      track2: "Akord",
      track3: "Melodi",
      starting: ", akan mulai",
      stopping: ", akan berhenti",
      quotes: {
        title: "Kenapa mending main musik daripada judi",
        next: "Kutipan lain",
        help: "Hotline kesehatan jiwa Kemenkes: 119 ext. 8",
        shame: {
          text: "Stigma dan rasa malu sering membuat orang enggan mencari bantuan.",
          source: "WHO, 2024 (terjemahan)",
        },
        nearmiss: {
          text: "Dibanding kalah telak, nyaris menang terasa lebih tidak enak, tetapi justru menambah keinginan bermain.",
          source: "Clark dkk., Neuron, 2009 (terjemahan)",
        },
        disorder: {
          text: "Kecanduan judi adalah gangguan kejiwaan.",
          source: "Kementerian Kesehatan RI, 2024",
        },
        anxiety: {
          text: "Masalah mental emosional [akibat judi online]: gangguan ansietas (cemas), gangguan depresi […]",
          source: "Kementerian Kesehatan RI, 2024",
        },
        design: {
          text: "[Mesin judi elektronik] dapat menyesatkan penggunanya lewat fitur desain yang mendorong mereka bermain lebih lama.",
          source: "WHO, 2024 (terjemahan)",
        },
        family: {
          text: "Untuk setiap orang yang berjudi pada tingkat berisiko tinggi, rata-rata enam orang lain (biasanya bukan penjudi) ikut terdampak.",
          source: "WHO, 2024 (terjemahan)",
        },
      },
      party: {
        full: "Band lengkap!",
      },
      jam: {
        title: "Main bareng band",
        hint: "Ketuk nada apa saja saat band bermain. Semuanya cocok.",
      },
      home: {
        lessons: {
          title: "Hias panggungmu",
          hint: "Selesaikan satu pelajaran untuk mendapat satu hiasan panggung.",
        },
        gift: {
          beats: "Mahkota drumer",
          "notes-scales": "Pelangi tujuh nada",
          chords: "Lampu sorot",
          basslines: "Pengeras suara",
          melodies: "Bendera warna-warni",
          "song-structure": "Bola disko",
        },
      },
      lesson: {
        beats: {
          title: "Ketukan",
          crumb: "Buat Lagu",
          listName: "Ketukan dan Pola Drum",
          step1: {
            heading: "Misi 1: Detak kick",
            say: "Kick berbunyi dum, seperti detak jantung lagu. Satu ketukan panjangnya empat kotak.",
            try: "Ketuk Kick di kotak 5, 9, dan 13.",
          },
          step2: {
            heading: "Misi 2: Tepuk tangan",
            say: "Kick sudah main di setiap ketukan. Tepuk tangan ikut di ketukan dua dan empat.",
            try: "Ketuk Clap di kotak 5 dan 13.",
          },
          step3: {
            heading: "Misi 3: Hat yang cepat",
            say: "Closed Hat berbunyi cik. Dalam satu ketukan ada dua cik, jadi drumnya terasa cepat.",
            try: "Sambung Closed Hat di kotak 9, 11, 13, dan 15.",
          },
          step4: {
            heading: "Misi 4: Bunyi cesss",
            say: "Open Hat berbunyi panjang: cesss. Di ujung pola, bunyinya mengajak kita kembali ke awal.",
            try: "Nyalakan Open Hat di kotak 15, lalu matikan Closed Hat di kotak yang sama.",
          },
        },
        "notes-scales": {
          title: "Nada dan Tangga Nada",
          crumb: "Buat Lagu",
          listName: "Nada dan Tangga Nada",
          step1: {
            heading: "Misi 1: Nada rumah",
            say: "Ini nada C, rumah kita di pelajaran ini. Kotak yang lebih atas bunyinya lebih tinggi.",
            try: "Ketuk C4 di kolom 3, 5, dan 7.",
          },
          step2: {
            heading: "Misi 2: Naik tangga",
            say: "Nada bisa naik seperti kaki di anak tangga. Setiap langkah bunyinya sedikit lebih tinggi.",
            try: "Ketuk D4, E4, lalu F4 di kolom 2, 3, dan 4.",
          },
          step3: {
            heading: "Misi 3: Tujuh nada",
            say: "Tangga ini punya tujuh nada, dan tiap nada punya warna sendiri. Kita sudah punya empat.",
            try: "Sambung dengan G4, A4, dan B4.",
          },
          step4: {
            heading: "Misi 4: Sampai di puncak",
            say: "Sesudah B, kita bertemu C lagi. Namanya sama, bunyinya lebih tinggi.",
            try: "Satu anak tangga hilang di kolom 7. Isi dengan B4.",
          },
        },
        chords: {
          title: "Akord",
          crumb: "Buat Lagu",
          listName: "Akord dan Progresi",
          step1: {
            heading: "Misi 1: Nada yang berteman",
            say: "Akord adalah beberapa nada yang berbunyi bersama. Di sini ada empat: Am, F, C, dan G.",
            try: "Ketuk tombol putar, lalu dengarkan keempat akord sampai habis.",
          },
          step2: {
            heading: "Misi 2: Ganti akord",
            say: "Lagu ini baru punya satu akord. Dengarkan rasanya saat akordnya berganti.",
            try: "Pilih C di kolom 3 dan 4.",
          },
          step3: {
            heading: "Misi 3: Teman baru",
            say: "Akord F mau ikut main. Dengan tiga akord, lagunya terasa lebih ramai.",
            try: "Pilih F di kolom 2.",
          },
          step4: {
            heading: "Misi 4: Jalan pulang",
            say: "Akord G terasa seperti jalan pulang. Sesudah G, telinga kita menunggu Am.",
            try: "Pilih G di kolom 4.",
          },
        },
        basslines: {
          title: "Garis Bass",
          crumb: "Buat Lagu",
          listName: "Garis Bass",
          step1: {
            heading: "Misi 1: Langkah pertama",
            say: "Bass berbunyi rendah dan menjaga lagu tetap kokoh. Nada utamanya bernama Dasar.",
            try: "Ketuk Dasar di kolom 1.",
          },
          step2: {
            heading: "Misi 2: Langkah beruang",
            say: "Bass bisa berjalan seperti beruang: dum, diam, dum, diam.",
            try: "Ketuk Dasar di kolom 3.",
          },
          step3: {
            heading: "Misi 3: Lompat ke Kelima",
            say: "Kelima lebih tinggi daripada Dasar. Kalau bergantian, bassnya seperti berjalan.",
            try: "Ganti kolom 3 menjadi Kelima.",
          },
          step4: {
            heading: "Misi 4: Lompatan besar",
            say: "Oktaf adalah nada Dasar versi tinggi. Pas untuk satu lompatan besar.",
            try: "Ketuk Oktaf di kolom 3.",
          },
        },
        melodies: {
          title: "Melodi",
          crumb: "Buat Lagu",
          listName: "Melodi",
          step1: {
            heading: "Misi 1: Pilihanmu sendiri",
            say: "Melodi adalah bagian lagu yang bisa kamu senandungkan. Melodi ini selalu pulang ke C.",
            try: "Isi kolom 6 dan 7 dengan nada pilihanmu.",
          },
          step2: {
            heading: "Misi 2: Ulang, lalu ubah",
            say: "Awalnya sama dengan misi 1. Bagian yang diulang membuat lagu mudah diingat.",
            try: "Isi kolom 5 dan 6 dengan nada pilihanmu.",
          },
          step3: {
            heading: "Misi 3: Perosotan nada",
            say: "Melodi bisa meluncur turun seperti di perosotan, dari G sampai C.",
            try: "Ketuk E4 di kolom 3 dan D4 di kolom 4.",
          },
          step4: {
            heading: "Misi 4: Pulang ke rumah",
            say: "Melodi ini terputus sebelum sampai rumah. Rumahnya nada C.",
            try: "Ketuk C4 di kolom 7, lalu dengarkan sampai habis.",
          },
        },
        "song-structure": {
          title: "Struktur Lagu",
          crumb: "Buat Lagu",
          listName: "Struktur Lagu",
          step1: {
            heading: "Misi 1: Bangunkan penyanyi",
            say: "Drum, bass, dan akord sudah bermain. Penyanyinya masih tidur.",
            try: "Ketuk tombol Melodi.",
          },
          step2: {
            heading: "Misi 2: Tanya dan jawab",
            say: "Lagu tersusun dari blok. Blok A seperti bertanya, blok B seperti menjawab.",
            try: "Pilih B di kolom 3 dan 4.",
          },
          step3: {
            heading: "Misi 3: Main lempar bola",
            say: "A dan B juga bisa bergantian, seperti main lempar bola.",
            try: "Susun menjadi A, B, A, B.",
          },
          step4: {
            heading: "Misi 4: Susun ceritanya",
            say: "Sekarang ada empat blok. Kalau urutannya berubah, cerita lagunya ikut berubah.",
            try: "Susun menjadi B, A, C, D.",
          },
        },
      },
      toy: {
        lane: {
          openhat: "Open Hat",
          hat: "Closed Hat",
          clap: "Clap",
          kick: "Kick",
        },
        beat: "Ketukan",
        value: {
          off: "Mati",
          root: "Dasar",
          fifth: "Kelima",
          octave: "Oktaf",
        },
        layer: {
          drums: "Drum",
          bass: "Bass",
          chords: "Akord",
          melody: "Melodi",
        },
        group: {
          piano: "Nada",
          chords: "Akord",
          arrange: "Blok lagu",
          beats: "Pola drum",
        },
      },
      ui: {
        speak: "Bacakan",
        gift: "Hiasan baru untuk panggungmu:",
        cheer: {
          step1: "Hore, pas banget!",
          step2: "Penontonnya bertambah!",
          step3: "Band-nya senang!",
          step4: "Semua misi selesai!",
        },
        play: "Putar",
        stop: "Berhenti",
        mute: "Bisukan",
        clear: "Hapus",
        tempo: "Tempo",
        next: "Lanjut",
        back: "Kembali",
        done: "Selesai",
        star: "Bintang",
        cta: {
          song: "Buat lagumu sendiri",
        },
        silent: "Tidak ada suara",
        credit: {
          audio: "Suara oleh Tone.js",
          bird: "Ilustrasi burung: domain publik",
        },
      },
    },
    en: {
      back: "Explore",
      title: "Make a Song",
      intro: "The band is asleep. Tap a box to wake a player.",
      tap: "One box per column, tap it again to stop. Tap a player to switch the pattern.",
      noAudio: "This browser cannot play the sounds.",
      song: "Your song",
      stop: "Stop",
      resume: "Tap to keep playing",
      silent: "No sound? Ask a grown-up to check the sound.",
      grownUps: "Grown-ups: keep the volume low, especially with headphones.",
      unofficial: "Unofficial. Not made by or affiliated with Ableton.",
      inspired: "Inspired by Ableton Learning Music",
      noscript: "This page needs JavaScript to play sounds.",
      track0: "Drums",
      track1: "Bass",
      track2: "Chords",
      track3: "Melody",
      starting: ", starting",
      stopping: ", stopping",
      quotes: {
        title: "Why play music instead of gambling",
        next: "Another quote",
        help: "Indonesian Ministry of Health mental health hotline: 119 ext. 8",
        shame: {
          text: "Stigma and shame often prevent people from seeking help.",
          source: "WHO, 2024",
        },
        nearmiss: {
          text: "Compared to “full-misses,” near-misses were experienced as less pleasant, but increased desire to play.",
          source: "Clark et al., Neuron, 2009",
        },
        disorder: {
          text: "Gambling addiction is a mental disorder.",
          source: "Indonesian Ministry of Health, 2024 (translated)",
        },
        anxiety: {
          text: "Mental and emotional problems [from online gambling]: anxiety disorder, depressive disorder […]",
          source: "Indonesian Ministry of Health, 2024 (translated)",
        },
        design: {
          text: "[Electronic gambling machines] can mislead users with design features that encourage extended use.",
          source: "WHO, 2024",
        },
        family: {
          text: "For every person who gambles at high-risk levels, an average of six others (usually non-gamblers) are affected.",
          source: "WHO, 2024",
        },
      },
      party: {
        full: "The whole band!",
      },
      jam: {
        title: "Play with the band",
        hint: "Tap any note while the band plays. They all fit.",
      },
      home: {
        lessons: {
          title: "Decorate your stage",
          hint: "Finish a lesson to win one decoration for your stage.",
        },
        gift: {
          beats: "Drummer's crown",
          "notes-scales": "Seven-note rainbow",
          chords: "Spotlights",
          basslines: "Big speakers",
          melodies: "Colourful flags",
          "song-structure": "Disco ball",
        },
      },
      lesson: {
        beats: {
          title: "Beats",
          crumb: "Make a Song",
          listName: "Beats and Drum Patterns",
          step1: {
            heading: "Mission 1: The kick",
            say: "The kick goes boom, like the heartbeat of a song. One beat is four boxes long.",
            try: "Tap Kick at boxes 5, 9 and 13.",
          },
          step2: {
            heading: "Mission 2: Clap along",
            say: "The kick already plays on every beat. Clapping joins in on beats two and four.",
            try: "Tap Clap at boxes 5 and 13.",
          },
          step3: {
            heading: "Mission 3: The quick hat",
            say: "The Closed Hat goes tick. Two ticks fit in one beat, so the drums feel fast.",
            try: "Keep the Closed Hat going at boxes 9, 11, 13 and 15.",
          },
          step4: {
            heading: "Mission 4: The long tsss",
            say: "The Open Hat rings long: tsss. At the end of the pattern it pulls us back to the start.",
            try: "Turn on Open Hat at box 15, then turn off Closed Hat in the same box.",
          },
        },
        "notes-scales": {
          title: "Notes and Scales",
          crumb: "Make a Song",
          listName: "Notes and Scales",
          step1: {
            heading: "Mission 1: The home note",
            say: "This is C, our home in this lesson. Boxes higher up sound higher.",
            try: "Tap C4 in columns 3, 5 and 7.",
          },
          step2: {
            heading: "Mission 2: Climb the stairs",
            say: "Notes can climb like feet on stairs. Every step sounds a little higher.",
            try: "Tap D4, E4, then F4 in columns 2, 3 and 4.",
          },
          step3: {
            heading: "Mission 3: Seven notes",
            say: "These stairs have seven notes, and every note has its own colour. We have four so far.",
            try: "Keep climbing with G4, A4 and B4.",
          },
          step4: {
            heading: "Mission 4: Reach the top",
            say: "After B we meet C again. Same name, higher sound.",
            try: "One stair is missing in column 7. Fill it with B4.",
          },
        },
        chords: {
          title: "Chords",
          crumb: "Make a Song",
          listName: "Chords and Progressions",
          step1: {
            heading: "Mission 1: Notes that are friends",
            say: "A chord is a few notes sounding together. Here are four: Am, F, C and G.",
            try: "Tap play, then listen to all four chords until the end.",
          },
          step2: {
            heading: "Mission 2: Change the chord",
            say: "This song only has one chord so far. Hear how it feels when the chord changes.",
            try: "Pick C in columns 3 and 4.",
          },
          step3: {
            heading: "Mission 3: A new friend",
            say: "The F chord wants to play too. Three chords give the song more to say.",
            try: "Pick F in column 2.",
          },
          step4: {
            heading: "Mission 4: The way home",
            say: "The G chord feels like the road home. After G, our ears wait for Am.",
            try: "Pick G in column 4.",
          },
        },
        basslines: {
          title: "Basslines",
          crumb: "Make a Song",
          listName: "Basslines",
          step1: {
            heading: "Mission 1: First step",
            say: "The bass sounds low and keeps the song steady. Its main note is called the Root.",
            try: "Tap Root in column 1.",
          },
          step2: {
            heading: "Mission 2: Walk like a bear",
            say: "The bass can walk like a bear: boom, rest, boom, rest.",
            try: "Tap Root in column 3.",
          },
          step3: {
            heading: "Mission 3: Hop to the Fifth",
            say: "The Fifth is higher than the Root. When they take turns, the bass seems to walk.",
            try: "Change column 3 to Fifth.",
          },
          step4: {
            heading: "Mission 4: The big jump",
            say: "The Octave is the Root, only higher. It is great for one big jump.",
            try: "Tap Octave in column 3.",
          },
        },
        melodies: {
          title: "Melodies",
          crumb: "Make a Song",
          listName: "Melodies",
          step1: {
            heading: "Mission 1: You choose",
            say: "The melody is the part of a song you can hum. This one always comes home to C.",
            try: "Fill columns 6 and 7 with any notes you like.",
          },
          step2: {
            heading: "Mission 2: Repeat, then change",
            say: "It starts just like mission 1. Parts that repeat make a song easy to remember.",
            try: "Fill columns 5 and 6 with any notes you like.",
          },
          step3: {
            heading: "Mission 3: The note slide",
            say: "A melody can whoosh down like a slide, from G to C.",
            try: "Tap E4 in column 3 and D4 in column 4.",
          },
          step4: {
            heading: "Mission 4: Going home",
            say: "This melody stops before it gets home. Home is the note C.",
            try: "Tap C4 in column 7, then listen to the end.",
          },
        },
        "song-structure": {
          title: "Song Structure",
          crumb: "Make a Song",
          listName: "Song Structure",
          step1: {
            heading: "Mission 1: Wake the singer",
            say: "Drums, bass and chords are already playing. The singer is still asleep.",
            try: "Tap the Melody button.",
          },
          step2: {
            heading: "Mission 2: Question and answer",
            say: "Songs are built from blocks. Block A asks a question, block B answers it.",
            try: "Pick B in columns 3 and 4.",
          },
          step3: {
            heading: "Mission 3: Play catch",
            say: "A and B can also take turns, like throwing a ball back and forth.",
            try: "Make it A, B, A, B.",
          },
          step4: {
            heading: "Mission 4: Build the story",
            say: "Now there are four blocks. Change their order and the song tells a new story.",
            try: "Make it B, A, C, D.",
          },
        },
      },
      toy: {
        lane: {
          openhat: "Open Hat",
          hat: "Closed Hat",
          clap: "Clap",
          kick: "Kick",
        },
        beat: "Beat",
        value: {
          off: "Off",
          root: "Root",
          fifth: "Fifth",
          octave: "Octave",
        },
        layer: {
          drums: "Drums",
          bass: "Bass",
          chords: "Chords",
          melody: "Melody",
        },
        group: {
          piano: "Notes",
          chords: "Chords",
          arrange: "Song blocks",
          beats: "Drum pattern",
        },
      },
      ui: {
        speak: "Read aloud",
        gift: "New on your stage:",
        cheer: {
          step1: "Yes, that's it!",
          step2: "More people came to watch!",
          step3: "The band loves it!",
          step4: "All missions done!",
        },
        play: "Play",
        stop: "Stop",
        mute: "Mute",
        clear: "Clear",
        tempo: "Tempo",
        next: "Next",
        back: "Back",
        done: "Done",
        star: "Star",
        cta: {
          song: "Make your own song",
        },
        silent: "No sound",
        credit: {
          audio: "Audio by Tone.js",
          bird: "Bird illustration: public domain",
        },
      },
    },
  };

  function normalizeLang(raw) {
    return raw === "en" ? "en" : "id";
  }

  function own(node, name) {
    return Object.prototype.hasOwnProperty.call(node, name);
  }

  function leaf(table, key) {
    const parts = String(key).split(".");
    let node = table;
    for (let i = 0; i < parts.length; i++) {
      if (node === null || typeof node !== "object" || !own(node, parts[i])) return undefined;
      node = node[parts[i]];
    }
    return typeof node === "string" && node !== "" ? node : undefined;
  }

  function t(lang, key) {
    const table = LM_TEXT[normalizeLang(lang)];
    if (!table || typeof key !== "string" || key === "") return undefined;
    const nested = leaf(table, key);
    if (nested !== undefined) return nested;
    return own(table, key) && typeof table[key] === "string" && table[key] !== ""
      ? table[key]
      : undefined;
  }

  const langListeners = new Set();

  function langButtons() {
    return document.querySelectorAll("button[data-lang]");
  }

  function apply(root, lang) {
    const scope = root || document;
    const value = normalizeLang(lang);
    const nodes = scope.querySelectorAll("[data-i18n]");
    for (let i = 0; i < nodes.length; i++) {
      const text = t(value, nodes[i].getAttribute("data-i18n"));
      if (text !== undefined) nodes[i].textContent = text;
    }
    const labeled = scope.querySelectorAll("[data-i18n-aria-label]");
    for (let i = 0; i < labeled.length; i++) {
      const text = t(value, labeled[i].getAttribute("data-i18n-aria-label"));
      if (text !== undefined) labeled[i].setAttribute("aria-label", text);
    }
    const titles = scope.querySelectorAll("[data-i18n-title]");
    if (titles.length === 1) {
      const text = t(value, titles[0].getAttribute("data-i18n-title"));
      if (text !== undefined) document.title = text;
    }
    document.documentElement.setAttribute("lang", value);
    if (document.body) document.body.setAttribute("data-lang", value);
    const buttons = langButtons();
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-lang") === value));
    }
  }

  const lang = {
    current() {
      try {
        return normalizeLang(window.localStorage.getItem(KEY_LANG));
      } catch {
        return "id";
      }
    },
    set(next) {
      const value = normalizeLang(next);
      apply(document, value);
      try {
        window.localStorage.setItem(KEY_LANG, value);
      } catch {
        void 0;
      }
      langListeners.forEach(function (fn) {
        fn(value);
      });
      return value;
    },
    onChange(fn) {
      if (typeof fn !== "function") return function () {};
      langListeners.add(fn);
      return function () {
        langListeners.delete(fn);
      };
    },
  };

  Object.assign(window.LM || (window.LM = {}), { text: LM_TEXT, t: t, i18n: { apply: apply }, lang: lang });

  // Read-aloud for children who cannot read yet. The buttons only show up when the
  // device has a voice for the current language; "in" is the old code for Indonesian.
  function voiceFor(value) {
    if (!("speechSynthesis" in window)) return undefined;
    const wanted = value === "id" ? /^(id|in)\b/i : /^en\b/i;
    return window.speechSynthesis.getVoices().find(function (voice) {
      return wanted.test(voice.lang.replace("_", "-"));
    });
  }

  function refreshSpeakers() {
    const missing = voiceFor(lang.current()) === undefined;
    const buttons = document.querySelectorAll("[data-speak]");
    for (let i = 0; i < buttons.length; i++) buttons[i].hidden = missing;
  }

  function speak(message) {
    const voice = voiceFor(lang.current());
    if (voice === undefined) return;
    const utterance = new window.SpeechSynthesisUtterance(message);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  function bindSpeakers() {
    if (!("speechSynthesis" in window)) return;
    refreshSpeakers();
    window.speechSynthesis.addEventListener("voiceschanged", refreshSpeakers);
    window.addEventListener("pagehide", function () {
      window.speechSynthesis.cancel();
    });
    langListeners.add(function () {
      window.speechSynthesis.cancel();
      refreshSpeakers();
    });
    document.addEventListener("click", function (event) {
      const button = event.target.closest("[data-speak]");
      if (button === null) return;
      const scope = button.closest(".lm-step") || document;
      const nodes = scope.querySelectorAll(button.getAttribute("data-speak") || "[data-i18n$='.say'], [data-i18n$='.try']");
      speak(
        Array.from(nodes, function (node) {
          return node.textContent;
        }).join(" "),
      );
    });
  }

  document.addEventListener("DOMContentLoaded", bindSpeakers);

  function emptyProgress() {
    return { v: 1, lessons: {} };
  }

  function decodeProgress(raw) {
    try {
      const record = emptyProgress();
      if (typeof raw !== "string" || raw === "") return record;
      const parsed = JSON.parse(raw);
      if (parsed === null || typeof parsed !== "object" || parsed.v !== 1) return record;
      const lessons = parsed.lessons;
      if (lessons === null || typeof lessons !== "object" || Array.isArray(lessons)) return record;
      const ids = Object.keys(lessons);
      for (let i = 0; i < ids.length; i++) {
        const entry = lessons[ids[i]];
        if (entry === null || typeof entry !== "object" || entry.finished !== true) return emptyProgress();
        if (typeof entry.at !== "number" || !isFinite(entry.at)) return emptyProgress();
        const copy = { finished: true };
        if (entry.starred === true) copy.starred = true;
        copy.at = entry.at;
        record.lessons[ids[i]] = copy;
      }
      return record;
    } catch {
      return emptyProgress();
    }
  }

  function mergeProgress(storage, memory) {
    const merged = emptyProgress();
    const ids = Object.keys(storage.lessons).concat(Object.keys(memory.lessons));
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      if (Object.prototype.hasOwnProperty.call(merged.lessons, id)) continue;
      const stored = storage.lessons[id];
      const held = memory.lessons[id];
      const finished = (stored && stored.finished === true) || (held && held.finished === true);
      const starred = (stored && stored.starred === true) || (held && held.starred === true);
      const at = held && held.at !== undefined ? held.at : stored ? stored.at : undefined;
      const entry = { finished: finished === true };
      if (starred) entry.starred = true;
      if (at !== undefined) entry.at = at;
      merged.lessons[id] = entry;
    }
    return merged;
  }

  function cloneProgress(record) {
    const copy = emptyProgress();
    const ids = Object.keys(record.lessons);
    for (let i = 0; i < ids.length; i++) {
      const entry = record.lessons[ids[i]];
      const held = { finished: entry.finished === true };
      if (entry.starred === true) held.starred = true;
      if (entry.at !== undefined) held.at = entry.at;
      copy.lessons[ids[i]] = held;
    }
    return copy;
  }

  let memory = emptyProgress();
  let writable = true;
  const progressListeners = new Set();
  let storageBound = false;

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function read() {
    memory = mergeProgress(decodeProgress(safeGet(KEY_PROGRESS)), memory);
    const source = !writable ? "memory" : Object.keys(memory.lessons).length ? "storage" : "empty";
    return { record: cloneProgress(memory), writable: writable, source: source };
  }

  function persist() {
    if (!writable) return;
    try {
      window.localStorage.setItem(KEY_PROGRESS, JSON.stringify(memory));
    } catch {
      writable = false;
    }
  }

  function notifyProgress(record) {
    progressListeners.forEach(function (fn) {
      fn(record);
    });
  }

  function markFinished(slug) {
    const current = read();
    const existing = memory.lessons[slug];
    if (existing && existing.finished === true) return { changed: false, progress: current };
    const entry = { finished: true };
    if (existing && existing.starred === true) entry.starred = true;
    entry.at = existing && existing.at !== undefined ? existing.at : Date.now();
    memory.lessons[slug] = entry;
    persist();
    notifyProgress(cloneProgress(memory));
    return { changed: true, progress: read() };
  }

  function setStarred(slug) {
    const current = read();
    const existing = memory.lessons[slug];
    if (!existing || existing.finished !== true) return null;
    if (existing.starred === true) return { changed: false, progress: current };
    const entry = { finished: true, starred: true };
    if (existing.at !== undefined) entry.at = existing.at;
    memory.lessons[slug] = entry;
    persist();
    notifyProgress(cloneProgress(memory));
    return { changed: true, progress: read() };
  }

  function bindStorage() {
    if (storageBound || typeof window.addEventListener !== "function") return;
    storageBound = true;
    window.addEventListener("storage", function (event) {
      if (event.key !== null && event.key !== KEY_PROGRESS) return;
      try {
        const area = window.localStorage;
        if (event.storageArea && area && event.storageArea !== area) return;
      } catch {
        void 0;
      }
      read();
      notifyProgress(cloneProgress(memory));
    });
  }

  Object.assign(window.LM, {
    progress: {
      get: read,
      markFinished: markFinished,
      setStarred: setStarred,
      onChange(fn) {
        if (typeof fn !== "function") return function () {};
        progressListeners.add(fn);
        return function () {
          progressListeners.delete(fn);
        };
      },
    },
  });

  bindStorage();

  function registerWorker() {
    if (!("serviceWorker" in navigator)) return;
    const secure = window.location.protocol === "https:" || window.location.hostname === "127.0.0.1";
    if (!secure) return;
    try {
      navigator.serviceWorker.register("/sw.js").catch(function () {
        void 0;
      });
    } catch {
      void 0;
    }
  }

  window.addEventListener("load", registerWorker);
})();
