const PARTS = {
  vision: {
    title: "Острое ночное зрение",
    image: "images/anatomy-skull-eyes.jpg",
    alt: "Череп совы: глаз сидит в костной орбите",
    text: "Глаз совы — длинная трубка, а не шар. Его держат костные кольца, поэтому в орбите он почти не поворачивается. Зрачок может раскрыться почти на весь глаз и собрать тот свет, которого нам уже не хватает. В полной темноте этого мало: тепло добычи сова не видит."
  },
  ears: {
    title: "Слух и лицевой диск",
    image: "images/anatomy-ears-asymmetry.jpg",
    alt: "Череп совы сбоку",
    text: "Жёсткие перья диска собирают шорох и ведут его к ушам. Сами уши спрятаны под перьями. У мохноногого сыча отверстия ещё и на разной высоте: так птица отличает звук сверху от звука снизу. На портрете этого смещения не видно.",
    callout: "Перьевые «ушки» нужны только для общения и маскировки, не для слуха."
  },
  flight: {
    title: "Бесшумный полёт",
    image: "images/anatomy-feather-zoom.jpg",
    alt: "Маховое перо совы: гребёнка по краю и мягкая бахрома",
    text: "На переднем крае махового пера гребёнка из раздельных бородок режет поток. Поверхность пера бархатистая, задний край мягкий и бахромчатый. Вместе они гасят свист крыла, и сова слышит добычу, а не себя."
  },
  talons: {
    title: "Когти",
    image: "images/anatomy-talons-grip.jpg",
    alt: "Лапа на ветке и раскрытая лапа с шершавой подошвой",
    text: "На ветке два пальца смотрят вперёд и два назад. Когда сова хватает, внешний палец может повернуться вбок, и хватка становится шире. У рыбного филина подошва ещё и шершавая: рыба не выскальзывает. На таблице слева лапа сидит на ветке, справа хват раскрыт."
  },
  size: {
    title: "Большие и маленькие",
    image: "images/species-elf-boobook.jpg",
    alt: "Крошечный сыч-эльф у кактуса и более крупная иглоногая сова",
    focus: "left center",
    text: "Размах сравнивают отдельно от роста. У рыбного филина крылья самые широкие, до 190 см. Бородатая неясыть самая высокая, до 84 см. Сыч-эльф умещается в 13 см, примерно как коробочка сока. Все восемь видов стоят на линейке в лаборатории ниже."
  },
  camo: {
    title: "Камуфляж и возраст",
    image: "images/spectacled-juvenile-adult.jpg",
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

const CONTINENTS = {
  na: `<path d="M55 95 L130 52 L230 48 L300 82 L292 128 L258 168 L248 198 L200 208 L168 186 L128 158 L96 132 Z"/>`,
  sa: `<path d="M228 214 L278 206 L322 248 L330 310 L292 392 L248 404 L226 340 L210 268 Z"/>`,
  eu: `<path d="M448 86 L492 52 L548 68 L552 112 L500 132 L456 118 Z"/>`,
  af: `<path d="M458 150 L530 142 L582 188 L596 252 L548 372 L492 390 L446 304 L442 206 Z"/>`,
  as: `<path d="M548 72 L660 46 L820 50 L888 96 L846 132 L760 148 L724 196 L676 228 L632 198 L586 156 L556 118 Z"/>`,
  au: `<path d="M782 292 L868 284 L892 328 L846 366 L786 348 Z"/>`,
  an: `<path d="M70 442 H930 L908 472 H96 Z"/>`
};

const LAND = Object.values(CONTINENTS).join("");

const SPECIES = [
  {
    id: "barn", name: "Обыкновенная сипуха", latin: "Tyto alba",
    image: "images/species-barn-owl.jpg", focus: "center",
    length: "33–39 см", weight: "292–436 г", span: "80–95 см",
    lengthMax: 39, spanMax: 95,
    size: "medium", place: "field", when: ["night"],
    placeLabel: "Открытые поля", whenLabel: "Ночь",
    card: "Охотится на слух над полями и кричит хрипло, без уханья.",
    life: "Сердцевидный диск собирает шорох, и сипуха бьёт добычу почти вслепую. Голос — хриплый визг. Гнездо часто постоянное: дупло, чердак, колокольня.",
    range: `${CONTINENTS.na}${CONTINENTS.sa}${CONTINENTS.eu}${CONTINENTS.af}${CONTINENTS.as}${CONTINENTS.au}`,
    rangeNote: "Почти весь свет, кроме Антарктиды и крайнего севера. Золотое — схема присутствия, не граница ареала."
  },
  {
    id: "burrow", name: "Кроличий сыч", latin: "Athene cunicularia",
    image: "images/species-burrowing-owl.jpg", focus: "center",
    length: "19–25 см", weight: "около 150 г", span: "около 55 см",
    lengthMax: 25, spanMax: 55,
    size: "small", place: "burrow", when: ["day"],
    placeLabel: "Норы", whenLabel: "День",
    status: "Численность сокращается: степи и прерии распахивают",
    card: "Дневной охотник. Живёт в норе и бегает за добычей по земле.",
    life: "Днём стоит у норы на длинных ногах. Нору часто занимает готовую. Добычу может догнать бегом, не только с лёта.",
    range: `<ellipse cx="160" cy="150" rx="42" ry="24"/><ellipse cx="268" cy="360" rx="32" ry="24"/>`,
    rangeNote: "Открытые равнины Америки. Схема материков, не граница ареала."
  },
  {
    id: "elf", name: "Сыч-эльф", latin: "Micrathene whitneyi",
    image: "images/species-elf-boobook.jpg", focus: "left center",
    length: "13 см", weight: "35–55 г", span: "около 33 см",
    lengthMax: 13, spanMax: 33,
    size: "small", place: "desert", when: ["night"],
    placeLabel: "Пустыня", whenLabel: "Ночь",
    card: "Самая маленькая сова. Живёт в дуплах кактусов и деревьев.",
    life: "Около 13 см и 35–55 г, размером примерно с коробочку сока. Дупла кактусов и деревьев на юго-западе США и в Мексике. Территорию обозначает короткими высокими криками.",
    range: `<ellipse cx="150" cy="168" rx="26" ry="16"/>`,
    rangeNote: "Пустыни юго-запада США и Мексики. Схема материков, не граница ареала."
  },
  {
    id: "gray", name: "Бородатая неясыть", latin: "Strix nebulosa",
    image: "images/species-snowy-owl.jpg", focus: "right center",
    length: "61–84 см", weight: "700–1700 г", span: "137–153 см",
    lengthMax: 84, spanMax: 153,
    size: "large", place: "taiga", when: ["night", "day"],
    placeLabel: "Тайга", whenLabel: "День и ночь",
    card: "Самая высокая сова. Огромный диск лица и густой северный лес.",
    life: "Рост до 84 см. Диск помогает брать полёвку на слух. Размах 137–153 см, но весит она меньше белой и намного меньше рыбного филина. Дневной свет её не останавливает.",
    range: `<ellipse cx="190" cy="72" rx="110" ry="18"/><ellipse cx="720" cy="64" rx="150" ry="16"/>`,
    rangeNote: "Тайга по северу Евразии и Северной Америки. Схема материков, не граница ареала."
  },
  {
    id: "snowy", name: "Белая сова", latin: "Bubo scandiacus",
    image: "images/species-snowy-owl.jpg", focus: "left center",
    length: "52–71 см", weight: "1,6–2,9 кг", span: "126–145 см",
    lengthMax: 71, spanMax: 145,
    size: "large", place: "arctic", when: ["day", "night"],
    placeLabel: "Арктика", whenLabel: "День и ночь",
    card: "Охотится при полярном дне. Часто примерно вдвое тяжелее бородатой неясыти.",
    life: "Белое перо держит её на снегу. Охота идёт и при круглосуточном свете. Вес 1,6–2,9 кг против 0,7–1,7 кг у бородатой неясыти.",
    range: `<ellipse cx="500" cy="46" rx="400" ry="14"/>`,
    rangeNote: "Арктика по кругу. Схема материков, не граница ареала."
  },
  {
    id: "boobook", name: "Иглоногая сова", latin: "Ninox scutulata",
    image: "images/species-elf-boobook.jpg", focus: "right center",
    length: "27–33 см", weight: "146–227 г", span: "—",
    lengthMax: 33, spanMax: null,
    size: "medium", place: "asia", when: ["night"],
    placeLabel: "Леса Азии", whenLabel: "Ночь",
    card: "Похожа на ястреба. Ловит насекомых в воздухе.",
    life: "Длинный хвост и поперечные полосы сначала выдают её за ястреба. Живёт в лесах и парках Индии и Юго-Восточной Азии и берёт насекомых на лету.",
    range: `<ellipse cx="710" cy="198" rx="72" ry="28"/>`,
    rangeNote: "Индия и Юго-Восточная Азия. Схема материков, не граница ареала."
  },
  {
    id: "fish", name: "Рыбный филин", latin: "Ketupa blakistoni",
    image: "images/blakiston-hero.jpg", focus: "center",
    length: "60–71 см", weight: "3,15–4,6 кг", span: "178–190 см",
    lengthMax: 71, spanMax: 190,
    size: "large", place: "river", when: ["night"],
    placeLabel: "Реки", whenLabel: "Ночь",
    status: "Менее 2500 взрослых особей в природе",
    card: "Самый тяжёлый вид. Ловит рыбу на мелководье Дальнего Востока.",
    life: "Размах до 190 см, вес 3,15–4,6 кг. Взрослых птиц по оценке меньше 2500. Рыбу берёт на мелководье: внешний палец отходит вбок, шершавая подошва не даёт добыче выскользнуть.",
    range: `<ellipse cx="852" cy="104" rx="18" ry="10"/>`,
    rangeNote: "Узкая полоса рек Дальнего Востока, северо-восточного Китая и Японии. Схема материков, не граница ареала."
  },
  {
    id: "spectacled", name: "Очковая сова", latin: "Pulsatrix perspicillata",
    image: "images/species-spectacled-owl.jpg", focus: "left center",
    length: "43–52 см", weight: "500–1250 г", span: "—",
    lengthMax: 52, spanMax: null,
    size: "medium", place: "tropics", when: ["night"],
    placeLabel: "Тропики", whenLabel: "Ночь",
    card: "В Бразилии её зовут стучащей: пара перестукивается в лунные ночи.",
    life: "Низкие деревянные удары пары слышны ночью. Птенец белый, с тёмной маской. Взрослая птица тёмная, со светлыми «очками».",
    range: `<ellipse cx="242" cy="214" rx="20" ry="22"/><ellipse cx="270" cy="268" rx="36" ry="32"/>`,
    rangeNote: "Тропические леса Центральной и Южной Америки. Схема материков, не граница ареала."
  }
];

const REFERENCES = [
  { id: "juice", name: "Коробочка сока", cm: 13, note: "Привычная высота пакета — 13 см, как длина сыча-эльфа." },
  { id: "palm", name: "Ладонь", cm: 18, note: "Ориентир около 18 см, не промер конкретной руки." },
  { id: "human", name: "Человек", cm: 175, note: "Рост 175 см. Размах рыбного филина доходит до 190 см и чуть шире этого роста." }
];

const QUIZ = [
  {
    q: "Зачем сове перьевые «ушки»?",
    options: ["Чтобы слышать добычу под снегом", "Чтобы подать сигнал своим и спрятать контур головы", "Чтобы поворачивать глаза"],
    answer: 1,
    why: "Уши спрятаны под лицевым диском. Кисточки — это перья: ими сова подаёт сигнал своим и ломает контур головы.",
    image: "images/blakiston-hero.jpg",
    focus: "center",
    alt: "Рыбный филин с перьевыми кисточками"
  },
  {
    q: "Какая сова самая высокая?",
    options: ["Рыбный филин", "Белая сова", "Бородатая неясыть"],
    answer: 2,
    why: "До 84 см ростом. У филина больше размах и вес, но не рост.",
    image: "images/species-snowy-owl.jpg",
    focus: "right center",
    alt: "Бородатая неясыть у коры"
  },
  {
    q: "Кто не ухает, а хрипло визжит?",
    options: ["Обыкновенная сипуха", "Бородатая неясыть", "Рыбный филин"],
    answer: 0,
    why: "Сипуха охотится на слух и кричит шипящим визгом.",
    image: "images/species-barn-owl.jpg",
    focus: "center",
    alt: "Обыкновенная сипуха на ветке"
  },
  {
    q: "Кто охотится днём и живёт в норе?",
    options: ["Сыч-эльф", "Кроличий сыч", "Очковая сова"],
    answer: 1,
    why: "Кроличий сыч бегает за добычей по земле и сидит у норы при свете.",
    image: "images/species-burrowing-owl.jpg",
    focus: "center",
    alt: "Кроличий сыч у норы"
  }
];

const RULER_MAX = 200;
const filters = { size: "all", place: "all", when: "all" };
let quizStep = 0;
let quizScore = 0;
let quizLocked = false;
let camoAge = "adult";
let scaleMetric = "span";
let rulerId = "fish";

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function pct(cm) {
  return Math.max(2, Math.round((cm / RULER_MAX) * 1000) / 10);
}

function matches(bird, trial) {
  if (trial.size !== "all" && bird.size !== trial.size) return false;
  if (trial.place !== "all" && bird.place !== trial.place) return false;
  if (trial.when !== "all" && !bird.when.includes(trial.when)) return false;
  return true;
}

function mapMarkup(bird, labeled) {
  const access = labeled
    ? ` role="img" aria-label="Схема ареала: ${esc(bird.name)}"`
    : ` aria-hidden="true"`;
  const note = labeled ? `<p>${esc(bird.rangeNote)}</p>` : "";
  return `<div class="atlas-map"><svg viewBox="0 0 1000 500"${access}><rect class="atlas-ocean" width="1000" height="500"></rect><g class="atlas-land">${LAND}</g><g class="atlas-range">${bird.range}</g></svg>${note}</div>`;
}

function showPart(id) {
  document.querySelectorAll("[data-part]").forEach((button) => {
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
  const callout = part.callout ? `<aside class="atlas-callout">${esc(part.callout)}</aside>` : "";
  detail.innerHTML = `<h3>${esc(part.title)}</h3>${picture}<p>${esc(part.text)}</p>${callout}${extra}`;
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
    <p>Сейчас на линейке ${unit}. Длина полоски — доля от самого большого числа в этой тройке.</p>
    ${bars}`;
}

function camoHtml() {
  const chick = camoAge === "chick";
  const line = chick
    ? "Птенец белый и пушистый, но маска на лице уже тёмная. С возрастом белый пух сменяется тёмным пером."
    : "Взрослая очковая сова тёмная. Светлые «очки» и белое горло читаются даже в листве.";
  return `<div class="atlas-slider">
      <span>Взрослая особь</span>
      <input type="range" min="0" max="1" step="1" value="${chick ? 1 : 0}" data-age-range aria-valuetext="${chick ? "Птенец" : "Взрослая особь"}" aria-label="Птенец или взрослая особь">
      <span>Птенец</span>
    </div>
    <img class="atlas-age" style="--focus: ${chick ? "right center" : "left center"}" src="images/spectacled-juvenile-adult.jpg" alt="${chick ? "Белый птенец очковой совы с тёмной маской" : "Взрослая очковая сова со светлыми очками"}">
    <p>${line}</p>
    <img src="images/species-snowy-owl.jpg" alt="Белая сова на снегу и бородатая неясыть у коры">
    <p>Белая сова держит цвет снега. Бородатая неясыть прижимается к коре, и полосы сливаются с рисунком ствола.</p>`;
}

function renderFilters() {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    const key = button.dataset.filter;
    const value = button.dataset.value;
    const count = SPECIES.filter((bird) => matches(bird, { ...filters, [key]: value })).length;
    const on = filters[key] === value;
    button.classList.toggle("is-on", on);
    button.disabled = count === 0;
    button.setAttribute("aria-pressed", on ? "true" : "false");
    button.innerHTML = `${esc(button.dataset.label)} <span class="atlas-count">${count}</span>`;
  });
}

function renderCards() {
  const list = SPECIES.filter((bird) => matches(bird, filters));
  document.querySelector("#atlas-empty").hidden = list.length > 0;
  document.querySelector("#atlas-cards").innerHTML = list.map((bird) => {
    const status = bird.status ? `<p class="atlas-status">${esc(bird.status)}</p>` : "";
    return `<button class="atlas-card" type="button" data-species="${bird.id}">
      <img style="--focus: ${bird.focus}" src="${bird.image}" alt="">
      <h3>${esc(bird.name)}</h3>
      <p class="latin">${esc(bird.latin)}</p>
      <p>${esc(bird.length)} · ${esc(bird.weight)}${bird.span === "—" ? "" : ` · ${esc(bird.span)}`}</p>
      <p>${esc(bird.card)}</p>
      ${status}
      ${mapMarkup(bird, false)}
    </button>`;
  }).join("");
}

function openSpecies(id) {
  const bird = SPECIES.find((item) => item.id === id);
  const dialog = document.querySelector("#atlas-dialog");
  const span = bird.span === "—" ? "" : `<dt>Размах</dt><dd>${esc(bird.span)}</dd>`;
  const status = bird.status ? `<p class="atlas-status">${esc(bird.status)}</p>` : "";
  dialog.innerHTML = `<div class="atlas-dialog-head"><div><h2>${esc(bird.name)}</h2><p class="latin">${esc(bird.latin)}</p></div><button class="text-button" type="button" data-close>Закрыть</button></div>
    <img style="--focus: ${bird.focus}" src="${bird.image}" alt="${esc(bird.name)}">
    ${status}
    <dl class="facts"><dt>Длина</dt><dd>${esc(bird.length)}</dd><dt>Вес</dt><dd>${esc(bird.weight)}</dd>${span}<dt>Где</dt><dd>${esc(bird.placeLabel)}</dd><dt>Когда</dt><dd>${esc(bird.whenLabel)}</dd></dl>
    <p>${esc(bird.life)}</p>
    ${mapMarkup(bird, true)}`;
  dialog.showModal();
}

function rankFor(score) {
  if (score >= 4) return ["Хранитель таёжных лесов", "Четыре из четырёх: стенд пройден целиком."];
  if (score === 3) return ["Ночной следопыт", "Три верных ответа. Одна суперспособность ещё прячется в карточках."];
  if (score === 2) return ["Слушатель шороха", "Два верных. Имеет смысл вернуться к слуху и росту."];
  return ["Гость ночного зала", "Пока мало совпадений. Метки на филине и карточки видов держат ответы."];
}

function renderQuiz() {
  const root = document.querySelector("#atlas-quiz");
  if (quizStep >= QUIZ.length) {
    const [title, line] = rankFor(quizScore);
    root.innerHTML = `<p class="eyebrow">Звание</p><h3 class="atlas-rank">${esc(title)}</h3><p>Счёт: ${quizScore} из ${QUIZ.length}. ${esc(line)}</p><button class="atlas-next" type="button" data-quiz="restart">Ещё раз</button>`;
    return;
  }
  const item = QUIZ[quizStep];
  root.innerHTML = `<p class="eyebrow">Вопрос ${quizStep + 1} из ${QUIZ.length}</p><h3>${esc(item.q)}</h3><div class="atlas-choices">${item.options.map((option, index) => `<button class="atlas-choice" type="button" data-choice="${index}">${esc(option)}</button>`).join("")}</div>
    <div class="atlas-why" id="quiz-why" hidden><img alt="" style="--focus: ${item.focus}"><div><p class="eyebrow">Почему это так</p><p class="atlas-why-text"></p></div></div>`;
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
  const photo = why.querySelector("img");
  photo.src = item.image;
  photo.alt = item.alt;
  why.querySelector(".atlas-why-text").textContent = item.why;
  why.hidden = false;
  const next = document.createElement("button");
  next.className = "atlas-next";
  next.type = "button";
  next.dataset.quiz = "next";
  next.textContent = quizStep === QUIZ.length - 1 ? "Звание" : "Дальше";
  document.querySelector("#atlas-quiz").append(next);
}

function renderRuler() {
  const axis = [0, 50, 100, 150, 200].map((cm) => `<b style="left:${pct(cm)}%">${cm}</b>`).join("");
  const refRows = REFERENCES.map((item) => `<button class="atlas-ruler-row${rulerId === item.id ? " is-on" : ""}" type="button" data-ruler="${item.id}">
      <span>${esc(item.name)}</span>
      <span class="atlas-track"><i class="is-length" style="--w:${pct(item.cm)}%"></i></span>
    </button>`).join("");
  const birdRows = SPECIES.map((bird) => {
    const span = bird.spanMax ? `<i class="is-span" style="--w:${pct(bird.spanMax)}%"></i>` : "";
    return `<button class="atlas-ruler-row${rulerId === bird.id ? " is-on" : ""}" type="button" data-ruler="${bird.id}">
      <span>${esc(bird.name)}</span>
      <span class="atlas-track"><i class="is-length" style="--w:${pct(bird.lengthMax)}%"></i>${span}</span>
    </button>`;
  }).join("");
  document.querySelector("#atlas-ruler").innerHTML = `<div class="atlas-axis" aria-hidden="true"><span>см</span><span class="atlas-axis-line">${axis}</span></div>${refRows}${birdRows}`;
  const note = document.querySelector("#atlas-ruler-note");
  const ref = REFERENCES.find((item) => item.id === rulerId);
  if (ref) {
    note.textContent = ref.note;
    return;
  }
  const bird = SPECIES.find((item) => item.id === rulerId);
  const span = bird.span === "—" ? "Размах на этом стенде не приведён." : `Размах ${bird.span}.`;
  note.textContent = `${bird.name}: длина ${bird.length}, вес ${bird.weight}. ${span} Золотая полоска — верх длины, зелёная — верх размаха.`;
}

function mountHunt() {
  const canvas = document.querySelector("#atlas-hunt");
  const readout = document.querySelector("#atlas-hunt-readout");
  const pen = canvas.getContext("2d");
  const state = { x: 0.68, y: 0.78 };
  let lastLine = "";
  const clamp = (value) => Math.min(0.98, Math.max(0.02, value));

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor((rect.height || 320) * ratio));
  }

  function place(event) {
    const rect = canvas.getBoundingClientRect();
    state.x = clamp((event.clientX - rect.left) / rect.width);
    state.y = clamp((event.clientY - rect.top) / rect.height);
  }

  canvas.addEventListener("pointerdown", (event) => {
    canvas.setPointerCapture(event.pointerId);
    place(event);
  });
  canvas.addEventListener("pointermove", place);
  canvas.addEventListener("keydown", (event) => {
    const step = 0.035;
    if (event.key === "ArrowLeft") state.x = clamp(state.x - step);
    else if (event.key === "ArrowRight") state.x = clamp(state.x + step);
    else if (event.key === "ArrowUp") state.y = clamp(state.y - step);
    else if (event.key === "ArrowDown") state.y = clamp(state.y + step);
    else return;
    event.preventDefault();
  });

  function pulse(ox, oy, ear, color, lag, time) {
    const dist = Math.hypot(ear.x - ox, ear.y - oy);
    const phase = (time * 0.55 + lag) % 1;
    const radius = Math.max(6, phase * dist);
    const ang = Math.atan2(ear.y - oy, ear.x - ox);
    pen.beginPath();
    pen.strokeStyle = color;
    pen.lineWidth = 2;
    pen.arc(ox, oy, radius, ang - 0.6, ang + 0.6);
    pen.stroke();
    if (phase > 0.9) {
      pen.fillStyle = color;
      pen.beginPath();
      pen.arc(ear.x, ear.y, 7, 0, Math.PI * 2);
      pen.fill();
    }
  }

  function frame(timeMs) {
    requestAnimationFrame(frame);
    const w = canvas.width;
    const h = canvas.height;
    const time = timeMs / 1000;
    pen.clearRect(0, 0, w, h);
    pen.fillStyle = "#101410";
    pen.fillRect(0, 0, w, h);
    const snowY = h * 0.56;
    const ox = w * 0.5;
    const oy = h * 0.24;
    const earL = { x: ox - w * 0.11, y: oy + h * 0.07 };
    const earR = { x: ox + w * 0.11, y: oy - h * 0.045 };
    const vx = state.x * w;
    const vy = Math.max(snowY + h * 0.08, Math.min(h * 0.94, state.y * h));
    pen.fillStyle = "rgba(214, 206, 190, 0.16)";
    pen.beginPath();
    pen.ellipse(vx, vy + 4, w * 0.045, h * 0.03, 0, 0, Math.PI * 2);
    pen.fill();
    pen.fillStyle = "rgba(232, 236, 228, 0.2)";
    pen.fillRect(0, snowY, w, h - snowY);
    const dL = Math.hypot(vx - earL.x, vy - earL.y);
    const dR = Math.hypot(vx - earR.x, vy - earR.y);
    pulse(vx, vy, earL, "#9aaf8d", dL > dR ? 0.22 : 0, time);
    pulse(vx, vy, earR, "#e2b15a", dR > dL ? 0.22 : 0, time);
    pen.fillStyle = "#d7c4a2";
    pen.beginPath();
    pen.ellipse(vx, vy, Math.max(10, w * 0.018), Math.max(6, h * 0.012), 0, 0, Math.PI * 2);
    pen.fill();
    pen.strokeStyle = "#e2b15a";
    pen.lineWidth = 1.5;
    pen.beginPath();
    pen.ellipse(ox, oy, w * 0.075, h * 0.11, 0, 0, Math.PI * 2);
    pen.stroke();
    pen.fillStyle = "#e2b15a";
    pen.beginPath();
    pen.arc(ox - w * 0.022, oy, Math.max(3, w * 0.006), 0, Math.PI * 2);
    pen.arc(ox + w * 0.022, oy, Math.max(3, w * 0.006), 0, Math.PI * 2);
    pen.fill();
    pen.fillStyle = "#f4f0e6";
    pen.font = `${Math.max(12, Math.round(w * 0.018))}px Golos Text, sans-serif`;
    pen.textAlign = "center";
    pen.fillText("ниже", earL.x, earL.y + h * 0.06);
    pen.fillText("выше", earR.x, earR.y - h * 0.03);
    const angle = Math.atan2(vx - ox, vy - oy) * 180 / Math.PI;
    const dist = Math.hypot(vx - ox, vy - oy);
    const cm = Math.round((dist / h) * 100);
    const locked = Math.abs(angle) < 14 && vy > snowY && dist > h * 0.28 && dist < h * 0.78;
    if (locked) {
      pen.strokeStyle = "rgba(226, 177, 90, 0.9)";
      pen.lineWidth = 2;
      pen.beginPath();
      pen.moveTo(ox - w * 0.03, oy + h * 0.02);
      pen.lineTo(vx, vy);
      pen.lineTo(ox + w * 0.03, oy + h * 0.02);
      pen.stroke();
      pen.beginPath();
      pen.arc(vx, vy, Math.max(16, w * 0.03), 0, Math.PI * 2);
      pen.stroke();
    }
    const nearer = dL < dR ? "нижнее левое" : "верхнее правое";
    const line = locked
      ? `Захват. Угол ${Math.abs(angle).toFixed(0)}° от оси взгляда, дистанция схемы ${cm} см. Это рисунок стенда, не промер в лесу.`
      : `Ближе ${nearer} ухо. Угол ${Math.abs(angle).toFixed(0)}°, дистанция схемы ${cm} см. Кисточки сверху к слуху не относятся.`;
    if (line !== lastLine) {
      lastLine = line;
      readout.textContent = line;
    }
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(frame);
}

document.querySelector("#atlas-detail").addEventListener("click", (event) => {
  const scale = event.target.closest("[data-scale]");
  if (scale) {
    scaleMetric = scale.dataset.scale;
    showPart("size");
  }
});

document.querySelector("#atlas-detail").addEventListener("input", (event) => {
  const range = event.target.closest("[data-age-range]");
  if (!range) return;
  camoAge = range.value === "1" ? "chick" : "adult";
  showPart("camo");
});

document.addEventListener("click", (event) => {
  const part = event.target.closest("[data-part]");
  if (part) showPart(part.dataset.part);
  const filter = event.target.closest("[data-filter]");
  if (filter && !filter.disabled) {
    filters[filter.dataset.filter] = filter.dataset.value;
    renderFilters();
    renderCards();
  }
  const ruler = event.target.closest("[data-ruler]");
  if (ruler) {
    rulerId = ruler.dataset.ruler;
    renderRuler();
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
renderFilters();
renderCards();
renderQuiz();
renderRuler();
mountHunt();
