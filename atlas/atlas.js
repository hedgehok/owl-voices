const PARTS = {
  vision: {
    title: "Острое ночное зрение",
    image: "images/anatomy-vision.jpg",
    alt: "Череп совы в разрезе: глаз сидит в костном кольце",
    text: "Глаз совы — длинная трубка, а не шар. Его держат костные кольца, поэтому в орбите он почти не поворачивается. Зрачок может раскрыться почти на весь глаз и собрать тот свет, которого нам уже не хватает. В полной темноте этого мало: тепло добычи сова не видит."
  },
  ears: {
    title: "Слух и лицевой диск",
    image: "images/anatomy-ears.jpg",
    alt: "Череп совы и лицо сипухи с сердечком лицевого диска",
    text: "Жёсткие перья диска собирают шорох и ведут его к ушам. Сами уши спрятаны под перьями, на портрете их не видно. У мохноногого сыча отверстия ещё и на разной высоте: так птица отличает звук сверху от звука снизу. Кисточки на голове — перья. Они для сигнала своим и для маскировки, не для слуха."
  },
  flight: {
    title: "Бесшумный полёт",
    image: "images/anatomy-feather.jpg",
    alt: "Маховое перо совы: гребёнка по краю и мягкая бахрома",
    text: "На переднем крае махового пера гребёнка из раздельных бородок режет поток. Поверхность пера бархатистая, задний край мягкий и бахромчатый. Вместе они гасят свист крыла, и сова слышит добычу, а не себя."
  },
  talons: {
    title: "Когти",
    image: "images/anatomy-talons.jpg",
    alt: "Лапа с шершавой чешуёй и растопыренными когтями",
    text: "На ветке два пальца смотрят вперёд и два назад. Когда сова хватает, внешний палец может повернуться вбок, и хватка становится шире. У рыбного филина подошва ещё и шершавая: рыба не выскальзывает."
  },
  size: {
    title: "Большие и маленькие",
    image: "images/species-elf-boobook.jpg",
    alt: "Крошечный сыч-эльф у кактуса и более крупная иглоногая сова",
    focus: "left center",
    text: "Размах сравнивают отдельно от роста. У рыбного филина крылья самые широкие, до 190 см. Бородатая неясыть самая высокая, до 84 см. Сыч-эльф умещается в 13 см, примерно как коробочка сока."
  },
  camo: {
    title: "Камуфляж и возраст",
    image: "images/species-spectacled-owl.jpg",
    alt: "Взрослая очковая сова и белый птенец с тёмной маской",
    text: "Окрас прячет птицу в её собственной среде. У очковой совы он ещё и меняется с возрастом."
  }
};

const SCALE = {
  span: [
    ["Рыбный филин", 190],
    ["Бородатая неясыть", 153],
    ["Сыч-эльф", 33]
  ],
  height: [
    ["Бородатая неясыть", 84],
    ["Рыбный филин", 71],
    ["Сыч-эльф", 13]
  ]
};

const LAND = `<ellipse cx="68" cy="58" rx="46" ry="30"/><ellipse cx="100" cy="122" rx="26" ry="40"/><ellipse cx="168" cy="50" rx="24" ry="16"/><ellipse cx="176" cy="108" rx="30" ry="38"/><ellipse cx="236" cy="62" rx="58" ry="34"/><ellipse cx="300" cy="132" rx="24" ry="14"/>`;

const SPECIES = [
  {
    id: "barn", name: "Обыкновенная сипуха", latin: "Tyto alba",
    image: "images/species-barn-owl.jpg", focus: "center",
    length: "33–39 см", weight: "292–436 г", span: "80–95 см",
    size: "medium", place: "field", when: ["night"],
    placeLabel: "Открытые поля", whenLabel: "Ночь",
    card: "Охотится на слух над полями и кричит хрипло, без уханья.",
    life: "Сердцевидный диск собирает шорох, и сипуха бьёт добычу почти вслепую. Голос — хриплый визг. Гнездо часто постоянное: дупло, чердак, колокольня.",
    range: `<ellipse cx="168" cy="52" rx="30" ry="14"/><ellipse cx="176" cy="100" rx="26" ry="28"/><ellipse cx="230" cy="72" rx="40" ry="16"/><ellipse cx="78" cy="72" rx="28" ry="14"/><ellipse cx="102" cy="124" rx="16" ry="20"/><ellipse cx="300" cy="130" rx="16" ry="10"/>`,
    rangeNote: "Почти весь свет, кроме Антарктиды и крайнего севера. Схема материков, не граница ареала."
  },
  {
    id: "burrow", name: "Кроличий сыч", latin: "Athene cunicularia",
    image: "images/species-burrowing-owl.jpg", focus: "center",
    length: "19–25 см", weight: "около 150 г", span: "около 55 см",
    size: "small", place: "burrow", when: ["day"],
    placeLabel: "Норы", whenLabel: "День",
    card: "Дневной охотник. Живёт в норе и бегает за добычей по земле.",
    life: "Днём стоит у норы на длинных ногах. Нору часто занимает готовую. Добычу может догнать бегом, не только с лёта.",
    range: `<ellipse cx="62" cy="68" rx="22" ry="10"/><ellipse cx="108" cy="148" rx="16" ry="12"/>`,
    rangeNote: "Открытые равнины Америки. Схема материков, не граница ареала."
  },
  {
    id: "elf", name: "Сыч-эльф", latin: "Micrathene whitneyi",
    image: "images/species-elf-boobook.jpg", focus: "left center",
    length: "13 см", weight: "35–55 г", span: "около 33 см",
    size: "small", place: "desert", when: ["night"],
    placeLabel: "Пустыня", whenLabel: "Ночь",
    card: "Самая маленькая сова. Живёт в дуплах кактусов и деревьев.",
    life: "Около 13 см и 35–55 г, размером примерно с коробочку сока. Дупла кактусов и деревьев на юго-западе США и в Мексике. Территорию обозначает короткими высокими криками.",
    range: `<ellipse cx="52" cy="78" rx="14" ry="8"/>`,
    rangeNote: "Пустыни юго-запада США и Мексики. Схема материков, не граница ареала."
  },
  {
    id: "gray", name: "Бородатая неясыть", latin: "Strix nebulosa",
    image: "images/species-snowy-owl.jpg", focus: "right center",
    length: "61–84 см", weight: "700–1700 г", span: "137–153 см",
    size: "large", place: "taiga", when: ["night", "day"],
    placeLabel: "Тайга", whenLabel: "День и ночь",
    card: "Самая высокая сова. Огромный диск лица и густой северный лес.",
    life: "Рост до 84 см. Диск помогает брать полёвку на слух. Размах 137–153 см, но весит она меньше белой и намного меньше рыбного филина. Дневной свет её не останавливает.",
    range: `<ellipse cx="78" cy="40" rx="40" ry="8"/><ellipse cx="220" cy="40" rx="55" ry="8"/>`,
    rangeNote: "Тайга по северу Евразии и Северной Америки. Схема материков, не граница ареала."
  },
  {
    id: "snowy", name: "Белая сова", latin: "Bubo scandiacus",
    image: "images/species-snowy-owl.jpg", focus: "left center",
    length: "52–71 см", weight: "1,6–2,9 кг", span: "126–145 см",
    size: "large", place: "arctic", when: ["day", "night"],
    placeLabel: "Арктика", whenLabel: "День и ночь",
    card: "Охотится при полярном дне. Часто примерно вдвое тяжелее бородатой неясыти.",
    life: "Белое перо держит её на снегу. Охота идёт и при круглосуточном свете. Вес 1,6–2,9 кг против 0,7–1,7 кг у бородатой неясыти.",
    range: `<ellipse cx="160" cy="24" rx="120" ry="9"/>`,
    rangeNote: "Арктика по кругу. Схема материков, не граница ареала."
  },
  {
    id: "boobook", name: "Иглоногая сова", latin: "Ninox scutulata",
    image: "images/species-elf-boobook.jpg", focus: "right center",
    length: "27–33 см", weight: "146–227 г", span: "—",
    size: "medium", place: "asia", when: ["night"],
    placeLabel: "Леса Азии", whenLabel: "Ночь",
    card: "Похожа на ястреба. Ловит насекомых в воздухе.",
    life: "Длинный хвост и поперечные полосы сначала выдают её за ястреба. Живёт в лесах и парках Индии и Юго-Восточной Азии и берёт насекомых на лету.",
    range: `<ellipse cx="232" cy="90" rx="28" ry="14"/>`,
    rangeNote: "Индия и Юго-Восточная Азия. Схема материков, не граница ареала."
  },
  {
    id: "fish", name: "Рыбный филин", latin: "Ketupa blakistoni",
    image: "images/blakiston-hero.jpg", focus: "center",
    length: "60–71 см", weight: "3,15–4,6 кг", span: "178–190 см",
    size: "large", place: "river", when: ["night"],
    placeLabel: "Реки", whenLabel: "Ночь",
    card: "Самый тяжёлый вид. Ловит рыбу на мелководье Дальнего Востока.",
    life: "Размах до 190 см, вес 3,15–4,6 кг. Взрослых птиц по оценке меньше 2500. Рыбу берёт на мелководье: внешний палец отходит вбок, шершавая подошва не даёт добыче выскользнуть.",
    range: `<ellipse cx="268" cy="48" rx="14" ry="8"/>`,
    rangeNote: "Реки Дальнего Востока, северо-восточного Китая и Японии. Схема материков, не граница ареала."
  },
  {
    id: "spectacled", name: "Очковая сова", latin: "Pulsatrix perspicillata",
    image: "images/species-spectacled-owl.jpg", focus: "left center",
    length: "43–52 см", weight: "500–1250 г", span: "—",
    size: "medium", place: "tropics", when: ["night"],
    placeLabel: "Тропики", whenLabel: "Ночь",
    card: "В Бразилии её зовут стучащей: пара перестукивается в лунные ночи.",
    life: "Низкие деревянные удары пары слышны ночью. Птенец белый, с тёмной маской. Взрослая птица тёмная, со светлыми «очками».",
    range: `<ellipse cx="86" cy="112" rx="14" ry="18"/><ellipse cx="112" cy="132" rx="18" ry="16"/>`,
    rangeNote: "Тропические леса Центральной и Южной Америки. Схема материков, не граница ареала."
  }
];

const QUIZ = [
  {
    q: "Зачем сове перьевые «ушки»?",
    options: ["Чтобы слышать добычу под снегом", "Чтобы подать сигнал своим и спрятать контур головы", "Чтобы поворачивать глаза"],
    answer: 1,
    why: "Уши спрятаны под лицевым диском. Кисточки — это перья."
  },
  {
    q: "Какая сова самая высокая?",
    options: ["Рыбный филин", "Белая сова", "Бородатая неясыть"],
    answer: 2,
    why: "До 84 см ростом. У филина больше размах и вес, но не рост."
  },
  {
    q: "Кто не ухает, а хрипло визжит?",
    options: ["Обыкновенная сипуха", "Бородатая неясыть", "Рыбный филин"],
    answer: 0,
    why: "Сипуха охотится на слух и кричит шипящим визгом."
  },
  {
    q: "Кто охотится днём и живёт в норе?",
    options: ["Сыч-эльф", "Кроличий сыч", "Очковая сова"],
    answer: 1,
    why: "Кроличий сыч бегает за добычей по земле и сидит у норы при свете."
  }
];

const filters = { size: "all", place: "all", when: "all" };
let quizStep = 0;
let quizScore = 0;
let quizLocked = false;
let camoAge = "adult";
let scaleMetric = "span";

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function showPart(id) {
  document.querySelectorAll(".atlas-pin").forEach((button) => {
    const on = button.dataset.part === id;
    button.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const part = PARTS[id];
  const detail = document.querySelector("#atlas-detail");
  const focus = part.focus ? ` style="--focus: ${part.focus}"` : "";
  let extra = "";
  if (id === "size") extra = scaleHtml();
  if (id === "camo") extra = camoHtml();
  const picture = id === "camo" ? "" : `<img src="${part.image}" alt="${esc(part.alt)}"${focus}>`;
  detail.innerHTML = `<h3>${esc(part.title)}</h3>${picture}<p>${esc(part.text)}</p>${extra}`;
}

function scaleHtml() {
  const rows = SCALE[scaleMetric];
  const max = Math.max(...rows.map((row) => row[1]));
  const unit = scaleMetric === "span" ? "размах" : "рост";
  const bars = rows.map(([name, cm]) => {
    const width = Math.max(8, Math.round((cm / max) * 100));
    return `<div class="atlas-bar"><span>${esc(name)}</span><i style="--w: ${width}%"></i><b>${cm} см</b></div>`;
  }).join("");
  return `<div class="atlas-switch" role="group" aria-label="Что сравниваем">
      <button class="filter${scaleMetric === "span" ? " is-on" : ""}" type="button" data-scale="span" aria-pressed="${scaleMetric === "span"}">Размах</button>
      <button class="filter${scaleMetric === "height" ? " is-on" : ""}" type="button" data-scale="height" aria-pressed="${scaleMetric === "height"}">Рост</button>
    </div>
    <p>Сейчас на линейке ${unit}. Длина полоски — доля от самого большого числа в этой паре.</p>
    ${bars}`;
}

function camoHtml() {
  const chick = camoAge === "chick";
  const line = chick
    ? "Птенец белый и пушистый, но маска на лице уже тёмная. С возрастом белый пух сменяется тёмным пером."
    : "Взрослая очковая сова тёмная. Светлые «очки» и белое горло читаются даже в листве.";
  return `<div class="atlas-switch" role="group" aria-label="Возраст очковой совы">
      <button class="filter${chick ? "" : " is-on"}" type="button" data-age="adult" aria-pressed="${!chick}">Взрослая особь</button>
      <button class="filter${chick ? " is-on" : ""}" type="button" data-age="chick" aria-pressed="${chick}">Птенец</button>
    </div>
    <img class="atlas-age" style="--focus: ${chick ? "right center" : "left center"}" src="images/species-spectacled-owl.jpg" alt="${chick ? "Белый птенец очковой совы с тёмной маской" : "Взрослая очковая сова со светлыми очками"}">
    <p>${line}</p>
    <img src="images/species-snowy-owl.jpg" alt="Белая сова на снегу и бородатая неясыть у коры">
    <p>Белая сова держит цвет снега. Бородатая неясыть прижимается к коре, и полосы сливаются с рисунком ствола.</p>`;
}

function renderCards() {
  const list = SPECIES.filter((bird) => {
    if (filters.size !== "all" && bird.size !== filters.size) return false;
    if (filters.place !== "all" && bird.place !== filters.place) return false;
    if (filters.when !== "all" && !bird.when.includes(filters.when)) return false;
    return true;
  });
  document.querySelector("#atlas-empty").hidden = list.length > 0;
  document.querySelector("#atlas-cards").innerHTML = list.map((bird) => `<button class="atlas-card" type="button" data-species="${bird.id}">
      <img style="--focus: ${bird.focus}" src="${bird.image}" alt="">
      <h3>${esc(bird.name)}</h3>
      <p class="latin">${esc(bird.latin)}</p>
      <p>${esc(bird.length)} · ${esc(bird.weight)}${bird.span === "—" ? "" : ` · ${esc(bird.span)}`}</p>
      <p>${esc(bird.card)}</p>
    </button>`).join("");
}

function openSpecies(id) {
  const bird = SPECIES.find((item) => item.id === id);
  const dialog = document.querySelector("#atlas-dialog");
  const span = bird.span === "—" ? "" : `<dt>Размах</dt><dd>${esc(bird.span)}</dd>`;
  dialog.innerHTML = `<div class="atlas-dialog-head"><div><h2>${esc(bird.name)}</h2><p class="latin">${esc(bird.latin)}</p></div><button class="text-button" type="button" data-close>Закрыть</button></div>
    <img style="--focus: ${bird.focus}" src="${bird.image}" alt="${esc(bird.name)}">
    <dl class="facts"><dt>Длина</dt><dd>${esc(bird.length)}</dd><dt>Вес</dt><dd>${esc(bird.weight)}</dd>${span}<dt>Где</dt><dd>${esc(bird.placeLabel)}</dd><dt>Когда</dt><dd>${esc(bird.whenLabel)}</dd></dl>
    <p>${esc(bird.life)}</p>
    <div class="atlas-map"><svg viewBox="0 0 360 180" role="img" aria-label="Схема ареала: ${esc(bird.name)}"><g class="atlas-land">${LAND}</g><g class="atlas-range">${bird.range}</g></svg><p>${esc(bird.rangeNote)}</p></div>`;
  dialog.showModal();
}

function renderQuiz() {
  const root = document.querySelector("#atlas-quiz");
  if (quizStep >= QUIZ.length) {
    root.innerHTML = `<h3>Счёт: ${quizScore} из ${QUIZ.length}</h3><p>${quizScore === QUIZ.length ? "Все четыре сошлись." : "Можно пройти ещё раз: ответы остаются на этой странице."}</p><button class="atlas-next" type="button" data-quiz="restart">Ещё раз</button>`;
    return;
  }
  const item = QUIZ[quizStep];
  root.innerHTML = `<p class="eyebrow">Вопрос ${quizStep + 1} из ${QUIZ.length}</p><h3>${esc(item.q)}</h3><div class="atlas-choices">${item.options.map((option, index) => `<button class="atlas-choice" type="button" data-choice="${index}">${esc(option)}</button>`).join("")}</div><p class="atlas-note" id="quiz-why" hidden></p>`;
}

function answerQuiz(index) {
  if (quizLocked) return;
  quizLocked = true;
  const item = QUIZ[quizStep];
  if (index === item.answer) quizScore += 1;
  document.querySelectorAll(".atlas-choice").forEach((button) => {
    const choice = Number(button.dataset.choice);
    if (choice === item.answer) button.classList.add("is-right");
    if (choice === index && index !== item.answer) button.classList.add("is-wrong");
  });
  const why = document.querySelector("#quiz-why");
  why.hidden = false;
  why.textContent = item.why;
  const next = document.createElement("button");
  next.className = "atlas-next";
  next.type = "button";
  next.dataset.quiz = "next";
  next.textContent = quizStep === QUIZ.length - 1 ? "Счёт" : "Дальше";
  document.querySelector("#atlas-quiz").append(next);
}

document.querySelector("#atlas-detail").addEventListener("click", (event) => {
  const scale = event.target.closest("[data-scale]");
  if (scale) {
    scaleMetric = scale.dataset.scale;
    showPart("size");
  }
  const age = event.target.closest("[data-age]");
  if (age) {
    camoAge = age.dataset.age;
    showPart("camo");
  }
});

document.addEventListener("click", (event) => {
  const pin = event.target.closest(".atlas-pin");
  if (pin) showPart(pin.dataset.part);
  const filter = event.target.closest("[data-filter]");
  if (filter) {
    filters[filter.dataset.filter] = filter.dataset.value;
    document.querySelectorAll(`[data-filter="${filter.dataset.filter}"]`).forEach((button) => {
      const on = button === filter;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    renderCards();
  }
  const card = event.target.closest("[data-species]");
  if (card) openSpecies(card.dataset.species);
  if (event.target.closest("[data-close]")) document.querySelector("#atlas-dialog").close();
  const choice = event.target.closest("[data-choice]");
  if (choice) answerQuiz(Number(choice.dataset.choice));
  if (event.target.closest("[data-quiz='next']")) {
    quizStep += 1;
    quizLocked = false;
    renderQuiz();
  }
  if (event.target.closest("[data-quiz='restart']")) {
    quizStep = 0;
    quizScore = 0;
    quizLocked = false;
    renderQuiz();
  }
});

document.querySelector("#atlas-dialog").addEventListener("click", (event) => {
  if (event.target.tagName === "DIALOG") event.target.close();
});

showPart("vision");
renderCards();
renderQuiz();
