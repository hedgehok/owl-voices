(() => {
  const cc = "CC BY-NC-SA 4.0";
  const months = [
    {
      short: "янв",
      kicker: "Январь",
      title: "Белая сова зимой",
      scene: "tundra",
      text: "Брачной песни нет. Крик ближе к лаю и нужен у норы или если птицу потревожили. Когда леммингов мало, часть белых сов уже держится южнее тундры.",
      sounds: [{ label: "Послушать белую сову", src: "../../media/audio/bubo-scandiacus.mp3", credit: `белая сова — Tero Linjama · ${cc}` }]
    },
    {
      short: "фев",
      kicker: "Февраль",
      title: "Серая неясыть открывает ток",
      scene: "forest",
      text: "С присады, ещё по снегу: долгое дрожащее «ху-ууу», пауза, затем «ху, ху-хууу». Филин в эти недели слышен дальше всех — редкое низкое «у-ху». Громче всего он с февраля по апрель.",
      sounds: [
        { label: "Послушать серую неясыть", src: "../../media/audio/strix-aluco.mp3", credit: `серая неясыть — Zsombor Károlyi · ${cc}` },
        { label: "Послушать филина", src: "../../media/audio/bubo-bubo.mp3", credit: `филин — Stephan Börnecke · ${cc}` }
      ]
    },
    {
      short: "мар",
      kicker: "Март",
      title: "Бородатая по снегу",
      scene: "bog",
      text: "Снег ещё лежит. Бородатая неясыть гудит ровно, примерно раз в секунду, и берёт полёвку сквозь снег. В тихую ночь без ветра ушастая сова повторяет одно «уу».",
      sounds: [{ label: "Послушать бородатую неясыть", src: "../../media/audio/strix-nebulosa.mp3", credit: `бородатая неясыть — Lars Edenius · ${cc}` }]
    },
    {
      short: "апр",
      kicker: "Апрель",
      title: "Ток над лугом",
      scene: "meadow",
      text: "Болотная сова токует в полёте: быстрое «бу-бу-бу-бу» и хлопок крыльев под телом. Охотится и при свете. В те же дни ястребиная сова сидит на макушке ели и тянет трель «уль-уль-уль».",
      sounds: [{ label: "Послушать болотную сову", src: "../../media/audio/asio-flammeus.mp3", credit: `болотная сова — Stein Ø. Nilsen · ${cc}` }]
    },
    {
      short: "май",
      kicker: "Май",
      title: "Тёплые ночи",
      scene: "warm",
      text: "Сплюшка роняет «сплю» каждые две-три секунды. На опушке козодой заводит долгую сухую трель, у пруда смеётся лягушка. Это не совы.",
      more: `<p class="say"><a class="text-link" href="../night/">Разобрать эти голоса в «Одной ночи»</a></p>`,
      sounds: [{ label: "Послушать сплюшку", src: "../../media/audio/otus-scops.mp3", credit: `сплюшка — Mikhail Nevsky · ${cc}` }]
    },
    {
      short: "июн",
      kicker: "Июнь",
      title: "Птенцы ушастой совы",
      scene: "chicks",
      text: "Сплюшка ещё поёт. Слётки ушастой сидят в ветвях и скрипят «пии». На весеннее «уу» самца это не похоже. Белая сова на тундре в это время почти молчит.",
      sounds: [{ label: "Послушать слётка", src: "../../media/audio/asio-otus-beg.mp3", credit: `слёток ушастой — Fredrik Grahn · ${cc}` }]
    },
    {
      short: "июл",
      kicker: "Июль",
      title: "Летние голоса кончаются",
      scene: "dusk",
      text: "Последние недели «сплю» и долгая трель козодоя. Дальше эти голоса смолкают до следующего тёплого сезона.",
      sounds: [{ label: "Послушать козодоя", src: "../../media/audio/caprimulgus-europaeus.mp3", credit: `козодой — Mats Olsson · ${cc}` }]
    },
    {
      short: "авг",
      kicker: "Август",
      title: "Это лиса",
      scene: "fox",
      text: "Весенние и летние песни уже отзвучали, осенние ещё не начались. По ночам слышен короткий лай и визг лисы. Ровного уханья в нём нет.",
      sounds: [{ label: "Послушать лису", src: "../../media/audio/vulpes-vulpes.mp3", credit: `лиса — Lars Edenius · ${cc}` }]
    },
    {
      short: "сен",
      kicker: "Сентябрь",
      title: "Свист поднимается",
      scene: "pygmy",
      text: "Воробьиный сыч снова заявляет участок, но осенний свист идёт вверх по тону. Весенняя очередь «тю-тю-тю» ровная, это другая песня. Серая неясыть может вернуться к своей фразе.",
      sounds: [{ label: "Послушать осенний свист", src: "../../media/audio/glaucidium-passerinum-autumn.mp3", credit: `воробьиный сыч — Dag Österlund · ${cc}` }]
    },
    {
      short: "окт",
      kicker: "Октябрь",
      title: "Филин начинает сезон",
      scene: "eagle",
      text: "Филин поёт с осени до весны. Сейчас это редкое «у-ху», а дальше всего оно разносится в феврале — апреле. Осенний свист сыча ещё держится.",
      sounds: [{ label: "Послушать филина", src: "../../media/audio/bubo-bubo.mp3", credit: `филин — Stephan Börnecke · ${cc}` }]
    },
    {
      short: "ноя",
      kicker: "Ноябрь",
      title: "Сыч допевает",
      scene: "late",
      text: "До ноября воробьиный сыч ещё заявляет участок тем же поднимающимся свистом. Филин остаётся: его сезон только набирает ход.",
      sounds: [{ label: "Послушать осенний свист", src: "../../media/audio/glaucidium-passerinum-autumn.mp3", credit: `воробьиный сыч — Dag Österlund · ${cc}` }]
    },
    {
      short: "дек",
      kicker: "Декабрь",
      title: "Белая сова южнее",
      scene: "south",
      text: "В голодный на леммингов год белую сову встречают далеко к югу от тундры, на открытых полях. Песни по-прежнему нет, крик ближе к лаю.",
      more: `<p class="say"><a class="text-link" href="../../">Открыть атлас</a></p>`,
      sounds: [{ label: "Послушать белую сову", src: "../../media/audio/bubo-scandiacus.mp3", credit: `белая сова — Tero Linjama · ${cc}` }]
    }
  ];

  const stage = document.getElementById("stage");
  const copy = document.getElementById("copy");
  const monthRow = document.getElementById("months");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const count = document.getElementById("count");
  const audio = new Audio();
  audio.preload = "none";
  let current = "";
  let index = 0;
  let booted = false;

  const opened = Number(location.hash.slice(1));
  if (opened >= 1 && opened <= months.length) index = opened - 1;

  months.forEach((month, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = month.short;
    button.addEventListener("click", () => go(i));
    monthRow.append(button);
  });

  function owlAt(x, y, fill, tufts, scale) {
    const ears = tufts ? `<path d="M-14-22-26-52-2-24zM14-22 26-52 2-24z" fill="${fill}"/>` : "";
    return `<g transform="translate(${x} ${y}) scale(${scale || 1})">
      <ellipse cx="0" cy="10" rx="22" ry="28" fill="${fill}"/>
      <circle cx="0" cy="-18" r="16" fill="${fill}"/>
      ${ears}
      <circle cx="-6" cy="-18" r="3.2" fill="#e2b15a"/>
      <circle cx="6" cy="-18" r="3.2" fill="#e2b15a"/>
      <circle cx="-6" cy="-18" r="1.3" fill="#1a140c"/>
      <circle cx="6" cy="-18" r="1.3" fill="#1a140c"/>
      <path d="M-2.4-6h4.8L0 0z" fill="#c4a574"/>
    </g>`;
  }

  function spruce(x, base, h) {
    return `<path d="M${x} ${base - h} L${x - 26} ${base - h * 0.55} H${x - 12} L${x - 34} ${base - h * 0.22} H${x - 14} L${x - 28} ${base} H${x + 28} L${x + 14} ${base - h * 0.22} H${x + 34} L${x + 12} ${base - h * 0.55} H${x + 26} Z" fill="#243028"/>`;
  }

  function picture(kind) {
    const sky = {
      tundra: "#1a2830",
      forest: "#121814",
      bog: "#152026",
      meadow: "#1c2416",
      warm: "#1c1812",
      chicks: "#141c16",
      dusk: "#1a1420",
      fox: "#141410",
      pygmy: "#101814",
      eagle: "#161410",
      late: "#0c1012",
      south: "#1a2428"
    }[kind];
    const snow = `<path d="M0 198 C80 176 150 220 240 190 C330 164 400 214 480 178 L480 300 L0 300 Z" fill="#e6e0d4"/>`;
    const ground = `<path d="M0 206 C90 184 160 230 250 200 C340 174 410 220 480 188 L480 300 L0 300 Z" fill="#1a221c"/>`;
    const moon = `<circle cx="404" cy="48" r="16" fill="#f0d7a2"/>`;
    const sun = `<circle cx="86" cy="70" r="22" fill="#e2b15a"/>`;
    let inner = moon + ground;
    if (kind === "tundra") {
      inner = `${moon}${snow}${owlAt(250, 150, "#f7f4ee", false, 1.2)}`;
    } else if (kind === "south") {
      inner = `${moon}${snow}
        <path d="M118 214 V120 M118 148 l-26-8 M118 136 l22-14 M118 160 l16 6" fill="none" stroke="#6b5a40" stroke-width="3" stroke-linecap="round"/>
        ${owlAt(300, 150, "#f7f4ee", false, 1.05)}`;
    } else if (kind === "forest") {
      inner = `${moon}
        <path d="M40 300 L90 70 L140 300z" fill="#1b2820"/>
        <path d="M150 300 L214 40 L278 300z" fill="#243028"/>
        ${ground}
        <path d="M150 176 H330" stroke="#6b5a40" stroke-width="6" stroke-linecap="round"/>
        ${owlAt(236, 132, "#cbb892", false, 1)}`;
    } else if (kind === "bog") {
      inner = `${moon}${spruce(90, 250, 150)}${spruce(390, 260, 170)}${snow}
        <g transform="translate(250 156)">
          <ellipse cx="0" cy="22" rx="24" ry="28" fill="#8a8378"/>
          <circle cx="0" cy="-10" r="30" fill="#9a9388"/>
          <ellipse cx="0" cy="-8" rx="20" ry="22" fill="none" stroke="#5c564e" stroke-width="1.4"/>
          <circle cx="-5" cy="-10" r="2.2" fill="#e2b15a"/>
          <circle cx="5" cy="-10" r="2.2" fill="#e2b15a"/>
          <path d="M-7 8 h14 l-7 10z" fill="#1a140c"/>
        </g>`;
    } else if (kind === "meadow") {
      inner = `${sun}
        <path d="M0 210 C120 180 200 230 300 196 C380 176 440 210 480 190 L480 300 L0 300 Z" fill="#3a4a2c"/>
        <path d="M40 230 l8-28 M80 240 l6-24 M140 236 l8-30 M200 244 l6-22 M360 238 l8-26" stroke="#9aaf8d" stroke-width="2"/>
        <g transform="translate(250 150)">
          <path d="M0 0 C-46-30-108-8-132 12  -78 2-36 8 0 4z" fill="#d9c7a2"/>
          <path d="M0 4 C46-26 108-4 132 16 C78 8 36 12 0 8z" fill="#e6d3ae"/>
          <ellipse cx="0" cy="6" rx="9" ry="12" fill="#f0d7a2"/>
          <circle cx="0" cy="-2" r="6" fill="#f4f0e6"/>
        </g>`;
    } else if (kind === "warm") {
      inner = `${moon}
        <ellipse cx="70" cy="120" rx="28" ry="16" fill="#3d4a32"/>
        <ellipse cx="120" cy="96" rx="34" ry="18" fill="#31402e"/>
        <ellipse cx="390" cy="110" rx="40" ry="20" fill="#31402e"/>
        ${ground}
        <path d="M150 188 H340" stroke="#6b5a40" stroke-width="6" stroke-linecap="round"/>
        ${owlAt(230, 146, "#b7a48a", true, 0.72)}`;
    } else if (kind === "chicks") {
      inner = `${moon}
        <path d="M70 300 L120 90 L170 300z" fill="#1b2820"/>
        ${ground}
        <path d="M160 186 H360" stroke="#6b5a40" stroke-width="6" stroke-linecap="round"/>
        ${owlAt(210, 142, "#cbb892", true, 1)}
        ${owlAt(300, 162, "#e6d3ae", false, 0.48)}`;
    } else if (kind === "dusk") {
      inner = `<circle cx="404" cy="78" r="28" fill="#e2b15a" opacity=".55"/>
        <path d="M0 220 C100 190 180 240 280 200 C360 176 430 220 480 196 L480 300 L0 300 Z" fill="#241c18"/>
        <path d="M60 230 L96 80 L132 230z" fill="#2a241c"/>
        <g transform="translate(260 150)">
          <path d="M0 8 C-54-20-120 4-150 18 -90 10-40 12 0 10z" fill="#6a5a48"/>
          <path d="M0 10 C54-16 120 8 150 22 -90 14-40 14 0 12z" fill="#7a6a54"/>
          <circle cx="0" cy="8" r="7" fill="#cbb892"/>
          <path d="M-5 8 h10 l-5 4z" fill="#1a140c"/>
        </g>`;
    } else if (kind === "fox") {
      inner = `${moon}${ground}
        <g transform="translate(250 196)" fill="#e2b15a">
          <ellipse cx="0" cy="0" rx="48" ry="18"/>
          <circle cx="46" cy="-10" r="14"/>
          <path d="M34-18 40-40 52-16zM50-16 64-40 68-14z"/>
          <path d="M-40 2 C-78 10-96-24-108-18 -78-4-58 4-42 6z" fill="#c9843a"/>
          <circle cx="52" cy="-12" r="1.8" fill="#1a140c"/>
          <ellipse cx="10" cy="4" rx="16" ry="8" fill="#f4f0e6"/>
        </g>`;
    } else if (kind === "pygmy" || kind === "late") {
      inner = `${moon}${spruce(250, 268, kind === "late" ? 200 : 210)}${ground}
        ${owlAt(292, 118, "#d9c7a2", false, 0.42)}`;
    } else if (kind === "eagle") {
      inner = `${moon}
        <ellipse cx="180" cy="230" rx="70" ry="28" fill="#3a342c"/>
        <ellipse cx="300" cy="214" rx="54" ry="22" fill="#2e2a26"/>
        ${ground}
        ${owlAt(268, 150, "#c4a882", true, 1.35)}`;
    }
    return `<svg class="scene" viewBox="0 0 480 300" aria-hidden="true"><rect width="480" height="300" fill="${sky}"/>${inner}</svg>`;
  }

  function stopAudio() {
    audio.pause();
    if (current) audio.currentTime = 0;
  }

  function wireAudio() {
    const buttons = [...copy.querySelectorAll(".listen")];
    buttons.forEach((button) => {
      button.dataset.label = button.textContent;
      button.addEventListener("click", () => {
        const src = button.dataset.src;
        buttons.forEach((other) => {
          if (other !== button) {
            other.textContent = other.dataset.label;
            other.setAttribute("aria-pressed", "false");
          }
        });
        if (current !== src) {
          audio.pause();
          audio.src = src;
          current = src;
          audio.currentTime = 0;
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
    stopAudio();
    const month = months[index];
    stage.innerHTML = picture(month.scene);
    const buttons = month.sounds.map((sound) => `<button type="button" class="listen" data-src="${sound.src}">${sound.label}</button>`).join("");
    const credits = month.sounds.map((sound) => sound.credit).join("<br>");
    copy.innerHTML = `<p class="kicker">${month.kicker}</p>
      <h1>${month.title}</h1>
      <p class="say">${month.text}</p>
      <div class="mode-row">${buttons}</div>
      <p class="credit">${credits}</p>
      ${month.more || ""}`;
    wireAudio();
    [...monthRow.children].forEach((button, i) => {
      if (i === index) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    count.textContent = `${index + 1} / ${months.length}`;
    prev.disabled = index === 0;
    next.disabled = index === months.length - 1;
    history.replaceState(null, "", "#" + (index + 1));
    if (booted && window.matchMedia("(max-width: 800px)").matches) {
      stage.scrollIntoView({ block: "start" });
    }
    booted = true;
  }

  function go(to) {
    if (to < 0 || to >= months.length || to === index) return;
    index = to;
    render();
  }

  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  audio.addEventListener("ended", () => {
    copy.querySelectorAll(".listen").forEach((button) => {
      button.textContent = button.dataset.label || "Послушать";
      button.setAttribute("aria-pressed", "false");
    });
  });
  window.addEventListener("keydown", (event) => {
    if (event.target.closest("input, textarea")) return;
    if (event.code === "Space" && event.target.closest("button, a")) return;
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
      go(months.length - 1);
    } else if (event.code === "Space") {
      const listen = copy.querySelector(".listen");
      if (!listen) return;
      event.preventDefault();
      listen.click();
    }
  });

  render();
})();
