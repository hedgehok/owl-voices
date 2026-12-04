(() => {
  const rounds = [
    {
      kicker: "Конец зимы",
      hint: "Две части и пауза между ними.",
      choices: ["Серая неясыть", "Ушастая сова", "Филин", "Лиса"],
      answer: 0,
      who: "tawny",
      audio: "../../media/audio/strix-aluco.mp3",
      credit: "Zsombor Károlyi · CC BY-NC-SA 4.0",
      text: "Серая неясыть. Сначала долгое дрожащее «ху-ууу», пауза, затем «ху, ху-хууу». Так в Европе обычно и представляют сову. Ушастая повторяет одно «уу», филин говорит редкое «у-ху», у лисы ровного уханья нет."
    },
    {
      kicker: "Ранняя весна",
      hint: "Один и тот же тихий гудок, без второй части.",
      choices: ["Серая неясыть", "Ушастая сова", "Сплюшка", "Мохноногий сыч"],
      answer: 1,
      who: "eared",
      audio: "../../media/audio/asio-otus.mp3",
      credit: "Lars Edenius · CC BY-NC-SA 4.0",
      text: "Ушастая сова. Одно тихое «уу» с присады, примерно раз в две-три секунды. Ушки на голове — перья, не уши. Серая неясыть говорит целой фразой, сплюшка — коротким «сплю», мохноногий сыч — очередью «пу-пу-пу»."
    },
    {
      kicker: "Тёплая ночь",
      hint: "Короткий свист, ровная пауза, и снова. С мая по июль.",
      choices: ["Воробьиный сыч", "Козодой", "Сплюшка", "Озёрная лягушка"],
      answer: 2,
      who: "scops",
      audio: "../../media/audio/otus-scops.mp3",
      credit: "Mikhail Nevsky · CC BY-NC-SA 4.0",
      text: "Сплюшка. Ровное «сплю» каждые две-три секунды. Днём прижимается к коре и похожа на сучок. Воробьиный сыч свистит очередью «тю-тю-тю», козодой тянет долгую трель, лягушка смеётся у воды."
    },
    {
      kicker: "Не сова",
      hint: "Короткие вскрики, не ровная песня.",
      choices: ["Филин", "Белая сова", "Выпь", "Лиса"],
      answer: 3,
      who: "fox",
      audio: "../../media/audio/vulpes-vulpes.mp3",
      credit: "Lars Edenius · CC BY-NC-SA 4.0",
      text: "Лиса. Короткий лай и визг, чаще зимой и в конце лета. Ровного уханья нет. Филин говорит редкое низкое «у-ху», выпь гудит одним слогом с тростников, белая сова на гнездовье почти молчит."
    },
    {
      kicker: "Сумерки",
      hint: "Долгая сухая трель без пауз совиного тока.",
      choices: ["Ястребиная сова", "Козодой", "Сплюшка", "Воробьиный сыч"],
      answer: 1,
      who: "nightjar",
      audio: "../../media/audio/caprimulgus-europaeus.mp3",
      credit: "Mats Olsson · CC BY-NC-SA 4.0",
      text: "Козодой. Трель тянется много секунд над опушкой, с конца мая по июль. Ястребиная сова тоже трелит, но чаще днём и с макушки ели: журчащее «уль-уль-уль». Сплюшка и сыч говорят отдельными свистами, не сплошной трещоткой."
    },
    {
      kicker: "Тростник",
      hint: "Очень низкий гудок из одного слога.",
      choices: ["Филин", "Бородатая неясыть", "Выпь", "Лиса"],
      answer: 2,
      who: "bittern",
      audio: "../../media/audio/botaurus-stellaris.mp3",
      credit: "Tahvo Repo · CC BY-NC-SA 4.0",
      text: "Выпь. Низкое «у-ум» с тростников, примерно раз в две-три секунды. Ниже филина и без второго слога. Филин говорит «у-ху» из леса или со скалы. Бородатая неясыть гудит ровной очередью, не одним ударом."
    },
    {
      kicker: "У воды",
      hint: "Смех короткими трелями, и звук идёт снизу, не из кроны.",
      choices: ["Козодой", "Сплюшка", "Выпь", "Озёрная лягушка"],
      answer: 3,
      who: "frog",
      audio: "../../media/audio/pelophylax-ridibundus.mp3",
      credit: "Olivier Swift · CC BY-NC-SA 4.0",
      text: "Озёрная лягушка. С мая самец кричит с воды, трели идут подряд. Козодой трещит долго и ровно, сплюшка роняет одно «сплю», выпь бьёт редким низким «у-ум»."
    },
    { places: true }
  ];

  const places = {
    forest: "Серая неясыть. Старый лес и парк, ночь и сумерки. Ток с конца зимы: фраза из двух частей.",
    field: "Болотная сова. Луг и болото. Весной самец токует в полёте: «бу-бу-бу-бу» и хлопок крыльев. Охотится и при свете.",
    taiga: "Бородатая неясыть. Северная тайга, часто ещё по снегу. Охотится на слух и берёт полёвку сквозь снег.",
    tundra: "Белая сова. Открытая тундра, гнездо — ямка на бугре. Охотится при солнце. Когда леммингов мало, часть птиц зимой уходит на юг."
  };

  const stage = document.getElementById("stage");
  const copy = document.getElementById("copy");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const count = document.getElementById("count");
  const audio = new Audio();
  audio.preload = "none";
  let current = "";
  let index = 0;
  let picked = null;
  let place = "";
  let shown = -1;
  let booted = false;
  const memory = rounds.map(() => null);
  const forced = rounds.map(() => false);

  const opened = Number(location.hash.slice(1));
  if (opened >= 1 && opened <= rounds.length) index = opened - 1;

  function animal(who) {
    const common = `<g class="arrive">`;
    if (who === "fox") {
      return `${common}
        <ellipse cx="250" cy="214" rx="46" ry="18" fill="#e2b15a"/>
        <circle cx="292" cy="200" r="14" fill="#e2b15a"/>
        <path d="M280 190 286 170 298 190zM296 190 308 168 312 192z" fill="#e2b15a"/>
        <path d="M210 214c-36 8-58-20-70-28 22 6 40 16 52 24z" fill="#c9843a"/>
        <circle cx="298" cy="198" r="1.8" fill="#1a140c"/>
      </g>`;
    }
    if (who === "nightjar") {
      return `${common}
        <path d="M250 196c-50-34-110-16-140 6 46-8 90-2 140-6z" fill="#d9c7a2"/>
        <path d="M250 196c50-34 110-16 140 6-46-8-90-2-140-6z" fill="#d9c7a2"/>
        <circle cx="250" cy="198" r="8" fill="#f0d7a2"/>
        <path d="M244 196h12l-6 5z" fill="#1a140c"/>
      </g>`;
    }
    if (who === "bittern") {
      return `${common}
        <path d="M150 250 V150M190 250 V130M230 250 V160M280 250 V140M320 250 V170" stroke="#3d5a45" stroke-width="3"/>
        <path d="M246 236 V150" stroke="#f0d7a2" stroke-width="10" stroke-linecap="round"/>
        <path d="M246 150 V112" stroke="#f0d7a2" stroke-width="3"/>
        <circle cx="252" cy="156" r="2" fill="#1a140c"/>
      </g>`;
    }
    if (who === "frog") {
      return `${common}
        <ellipse cx="250" cy="228" rx="70" ry="16" fill="#1a3a44"/>
        <ellipse cx="250" cy="214" rx="28" ry="16" fill="#7d9a55"/>
        <circle cx="238" cy="200" r="6" fill="#7d9a55"/>
        <circle cx="262" cy="200" r="6" fill="#7d9a55"/>
        <circle cx="238" cy="200" r="2" fill="#1a140c"/>
        <circle cx="262" cy="200" r="2" fill="#1a140c"/>
      </g>`;
    }
    const tuft = who === "eared" || who === "scops"
      ? `<path d="M-16-36-28-62-4-34zM16-36 28-62 4-34z" fill="#f4f0e6"/>`
      : "";
    const scale = who === "scops" ? 0.72 : 1;
    return `${common}
      <g transform="translate(250 188) scale(${scale})">
        <path d="M-70 28 H70" stroke="#6b5a40" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="0" cy="10" rx="26" ry="32" fill="#f0d7a2"/>
        <circle cx="0" cy="-24" r="22" fill="#f4f0e6"/>
        ${tuft}
        <circle cx="-8" cy="-24" r="4" fill="#e2b15a"/>
        <circle cx="8" cy="-24" r="4" fill="#e2b15a"/>
        <circle cx="-8" cy="-24" r="1.8" fill="#1a140c"/>
        <circle cx="8" cy="-24" r="1.8" fill="#1a140c"/>
      </g>
    </g>`;
  }

  function scene(round, show) {
    const figure = show && round.who ? animal(round.who) : "";
    return `<svg class="scene" viewBox="0 0 480 300" aria-hidden="true">
      <rect width="480" height="300" fill="#101814"/>
      <circle cx="390" cy="48" r="16" fill="#f0d7a2"/>
      <path d="M0 230 C90 200 150 250 240 220 C330 190 400 250 480 214 L480 300 L0 300 Z" fill="#18211c"/>
      <path d="M70 236 L96 120 L122 236zM86 168 L104 112 L118 186z" fill="#1c2c24"/>
      <path d="M360 240 L392 96 L424 240z" fill="#1c2c24"/>
      ${figure}
    </svg>`;
  }

  function stopAudio() {
    audio.pause();
    if (current) audio.currentTime = 0;
  }

  function wireAudio() {
    document.querySelectorAll(".listen").forEach((button) => {
      button.dataset.label = button.textContent;
      button.addEventListener("click", () => {
        const src = button.dataset.src;
        if (current !== src) {
          audio.pause();
          audio.src = src;
          current = src;
        }
        if (audio.paused) {
          audio.play().then(() => {
            button.textContent = "Пауза";
            button.setAttribute("aria-pressed", "true");
          }).catch(() => {});
        } else {
          audio.pause();
          button.textContent = button.dataset.label;
          button.setAttribute("aria-pressed", "false");
        }
      });
    });
  }

  function render() {
    const changed = shown !== index;
    if (changed) stopAudio();
    const round = rounds[index];
    picked = memory[index];
    if (round.places) {
      stage.innerHTML = scene({}, false);
      const buttons = Object.entries({
        forest: "Лес",
        field: "Поле",
        taiga: "Тайга",
        tundra: "Тундра"
      }).map(([id, label]) => {
        const on = place === id ? " is-on" : "";
        return `<button type="button" class="choice${on}" data-place="${id}" aria-pressed="${place === id}">${label}</button>`;
      }).join("");
      copy.innerHTML = `<p class="kicker">Места</p>
        <h1>Где кто живёт</h1>
        <p class="say">Одного ночного крика на всех не хватает. Лес, поле, тайга и тундра держат разных сов.</p>
        <div class="choices">${buttons}</div>
        <p class="say" id="place-note">${place ? places[place] : "Нажмите на место."}</p>
        <p class="say"><a class="text-link" href="../year/">Дальше: разложить по месяцам</a></p>`;
      copy.querySelector(".choices").addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;
        place = button.dataset.place;
        render();
      });
    } else {
      const revealed = picked !== null;
      stage.innerHTML = scene(round, revealed);
      const choices = round.choices.map((name, i) => {
        let cls = "choice";
        if (revealed && i === round.answer) cls += " is-right";
        if (revealed && i === picked && i !== round.answer) cls += " is-wrong";
        return `<button type="button" class="${cls}" data-i="${i}" ${revealed ? "disabled" : ""}>${name}</button>`;
      }).join("");
      let lead = "";
      if (revealed && !forced[index] && picked === round.answer) lead = `<p class="lead">Верно.</p>`;
      if (revealed && !forced[index] && picked !== round.answer) {
        const name = round.choices[picked];
        lead = `<p class="lead">Это не ${name.charAt(0).toLowerCase()}${name.slice(1)}.</p>`;
      }
      const title = revealed ? round.choices[round.answer] : "Кто это?";
      const say = revealed ? round.text : round.hint;
      const show = revealed ? "" : `<button type="button" class="ghost" id="show">Показать, кто это</button>`;
      copy.innerHTML = `<p class="kicker">${round.kicker}</p>
        ${lead}
        <h1>${title}</h1>
        <p class="say">${say}</p>
        <div class="mode-row">
          <button type="button" class="listen" data-src="${round.audio}">Послушать</button>
          ${show}
        </div>
        <p class="credit">запись: ${round.credit}</p>
        <div class="choices">${choices}</div>`;
      wireAudio();
      if (!changed && current === round.audio && !audio.paused) {
        const listen = copy.querySelector(".listen");
        listen.textContent = "Пауза";
        listen.setAttribute("aria-pressed", "true");
      }
      const showButton = document.getElementById("show");
      if (showButton) {
        showButton.addEventListener("click", () => {
          forced[index] = true;
          memory[index] = round.answer;
          render();
        });
      }
      if (!revealed) {
        copy.querySelector(".choices").addEventListener("click", (event) => {
          const button = event.target.closest("button");
          if (!button) return;
          memory[index] = Number(button.dataset.i);
          render();
        });
      }
    }
    count.textContent = `${index + 1} / ${rounds.length}`;
    prev.disabled = index === 0;
    next.disabled = index === rounds.length - 1;
    history.replaceState(null, "", "#" + (index + 1));
    if (booted && changed && window.matchMedia("(max-width: 800px)").matches) {
      stage.scrollIntoView({ block: "start" });
    }
    shown = index;
    booted = true;
  }

  function go(to) {
    if (to < 0 || to >= rounds.length || to === index) return;
    index = to;
    render();
  }

  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  audio.addEventListener("ended", () => {
    document.querySelectorAll(".listen").forEach((button) => {
      button.textContent = button.dataset.label || "Послушать";
      button.setAttribute("aria-pressed", "false");
    });
  });
  window.addEventListener("keydown", (event) => {
    if (event.target.closest("input, textarea")) return;
    if ((event.code === "Space") && event.target.closest("button, a")) return;
    if (event.key === "ArrowRight" || event.key === "PageDown") {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(rounds.length - 1);
    } else if (event.code === "Space") {
      const listen = copy.querySelector(".listen");
      if (!listen) return;
      event.preventDefault();
      listen.click();
    }
  });

  render();
})();
