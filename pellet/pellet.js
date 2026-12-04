const CLEAN = 78;

const CASES = [
  {
    id: "field",
    title: "Проба №1",
    place: "Найдена под старой колокольней у поля.",
    bones: "images/bones-vole.jpg?v=3",
    bonesAlt: "Череп полёвки с пустой щелью за резцами, челюсть землеройки, рёбра, бёдра и шерсть",
    finds: [
      { at: 22, slot: "Череп", name: "Череп с резцами", hint: "Длинные изогнутые резцы и промежуток без клыков хищного зверя. Так устроен рот грызуна: здесь это мышь-полёвка." },
      { at: 46, slot: "Челюсти", name: "Челюсть землеройки", hint: "Рядом мелкая челюсть. У землеройки зубы идут сплошным рядом. У полёвки за резцом длинная пустая щель." },
      { at: 68, slot: "Конечности", name: "Таз и бедро", hint: "Таз и бедренная кость мелкого зверя. Это не рыбий позвонок и не надкрылье жука." },
      { at: 74, slot: "Покровы", name: "Шерсть", hint: "Серая свалявшаяся шерсть держит комок. Перьев добычи почти нет." }
    ],
    options: ["gray", "barn", "fish", "burrow"],
    answer: "barn",
    portrait: "../atlas/images/species-barn-owl.jpg",
    focus: "center",
    diet: [
      ["Мелкие звери", "часто около 90% добычи", 90],
      ["Птицы и прочее", "малая добавка", 14]
    ],
    dietNote: "Около 90% — порядок величин из описаний рациона сипухи, не подсчёт этой одной погадки.",
    verdict: "Обыкновенная сипуха. Над полем она бьёт почти вслепую, по слуху. Полёвка и землеройка — её обычная добыча, а колокольня и чердак частый насест."
  },
  {
    id: "burrow",
    title: "Проба №2",
    place: "Найдена у земляной норы на сухой открытой равнине.",
    bones: "images/bones-insect.jpg?v=2",
    bonesAlt: "Надкрылья и жвалы жука, членистые лапки, череп и кости ящерицы",
    finds: [
      { at: 24, slot: "Покровы", name: "Надкрылья", hint: "Жёсткие блестящие надкрылья — хитин жука. Мягкое тело уже ушло, панцирь остался." },
      { at: 48, slot: "Череп", name: "Голова и жвалы", hint: "Голова жука с жвалами. Это не клюв и не резцы грызуна." },
      { at: 70, slot: "Конечности", name: "Лапки", hint: "Членистые лапки жука. Суставов много, и это не бедро зверя." },
      { at: 74, slot: "Череп", name: "Череп ящерицы", hint: "Внизу таблицы отдельный мелкий череп и тонкие кости. Шерсти нет: вместе с жуками сюда попала ящерица." }
    ],
    options: ["barn", "fish", "burrow", "gray"],
    answer: "burrow",
    portrait: "../atlas/images/species-burrowing-owl.jpg",
    focus: "center",
    diet: [
      ["Насекомые", "большая часть по числу жертв", 78],
      ["Ящерицы и мелкие звери", "меньше", 34]
    ],
    dietNote: "Длина полоски — схема. По числу жертв насекомых часто больше. Это не вес и не разбор этой погадки.",
    verdict: "Кроличий сыч. Днём он бегает у норы и берёт добычу с земли: жуков и мелких ящериц."
  },
  {
    id: "river",
    title: "Проба №3",
    place: "Найдена на берегу таёжной реки, которая не замерзает целиком.",
    bones: "images/bones-fish-frog.jpg?v=2",
    bonesAlt: "Рыбьи позвонки, чешуя, жаберная крышка и лапа лягушки",
    finds: [
      { at: 24, slot: "Череп", name: "Позвонки рыбы", hint: "Короткие толстые позвонки. Так выглядит столб рыбы, не спина полёвки." },
      { at: 50, slot: "Покровы", name: "Чешуя", hint: "Круглые чешуйки лежат стопкой. У рыбы с реки такая чешуя часто доходит до погадки." },
      { at: 68, slot: "Челюсти", name: "Жаберная крышка", hint: "Плоская изогнутая кость — крышка жабр. Рядом тонкие жаберные дуги." },
      { at: 74, slot: "Конечности", name: "Лапа лягушки", hint: "Длинные кости и стопа с пальцами. Это лапа лягушки, не бедро грызуна." }
    ],
    options: ["burrow", "gray", "barn", "fish"],
    answer: "fish",
    portrait: "../atlas/images/blakiston-hero.jpg",
    focus: "center",
    diet: [
      ["Рыба", "основа рациона", 86],
      ["Лягушки и мелочь берега", "добавка", 28]
    ],
    dietNote: "Полоски без точных процентов: рыба для этого вида главная добыча, лягушка ей сопутствует.",
    verdict: "Рыбный филин. Он хватает рыбу на мелководье незамерзающих рек Дальнего Востока. Лягушка в погадке тоже обычна. Взрослых птиц по оценке меньше 2500."
  },
  {
    id: "spruce",
    title: "Проба №4",
    place: "Найдена в густом еловом лесу, на пне.",
    bones: "images/bones-spruce.jpg",
    bonesAlt: "Череп полёвки, бурая шерсть, бедро и маленький обломок птичьего клюва",
    finds: [
      { at: 22, slot: "Череп", name: "Череп полёвки", hint: "Длинные резцы и пустая щель за ними. Это лесная полёвка, не рыба." },
      { at: 48, slot: "Покровы", name: "Шерсть", hint: "Бурая шерсть сбита в войлок. Ею мускульный желудок связал кости." },
      { at: 72, slot: "Череп", name: "Обломок клюва", hint: "На таблице клюв и полые косточки малы рядом с черепом. Птица для охотника ельника редка. Решают полёвка и место. Отдельный лист показывает, как устроена птица целиком.", image: "images/bones-bird.jpg" },
      { at: 74, slot: "Конечности", name: "Бедро зверя", hint: "Плотная бедренная кость зверя, не полая кость птицы. Основная добыча — полёвка." }
    ],
    options: ["fish", "gray", "burrow", "barn"],
    answer: "gray",
    portrait: "../atlas/images/species-snowy-owl.jpg",
    focus: "right center",
    diet: [
      ["Полёвки", "почти вся добыча", 92],
      ["Птицы", "редкая добавка", 10]
    ],
    dietNote: "Бородатая неясыть берёт полёвок. Птица в рационе редка, и по одному клюву вид не узнают.",
    verdict: "Бородатая неясыть. В еловой тайге она берёт полёвок на слух. Обломок птицы мог попасть в комок, но улика — полёвка на пне, не клюв."
  }
];

const OWLS = {
  barn: "Обыкновенная сипуха",
  burrow: "Кроличий сыч",
  fish: "Рыбный филин",
  gray: "Бородатая неясыть"
};

const pelletImage = new Image();
pelletImage.src = "images/pellet-whole.jpg";

const solved = new Set();
let caseId = CASES[0].id;
let progress = 0;
let furCells = [];
let openFind = -1;
let painting = false;
let miss = "";
let verdictOpen = false;
let lastMeasure = 0;

const canvas = document.querySelector("#pellet-fur");
const pen = canvas.getContext("2d", { willReadFrequently: true });
const bones = document.querySelector("#pellet-bones");

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function current() {
  return CASES.find((item) => item.id === caseId);
}

function renderCases() {
  document.querySelector("#pellet-cases").innerHTML = CASES.map((item) => {
    const on = item.id === caseId;
    const done = solved.has(item.id) ? " is-solved" : "";
    const mark = solved.has(item.id) ? " · разобрана" : "";
    return `<button class="pellet-case${done}" type="button" data-case="${item.id}" aria-pressed="${on}">${esc(item.title)}${mark}</button>`;
  }).join("");
  document.querySelector("#pellet-place").textContent = current().place;
}

function fitAndCover() {
  if (!pelletImage.complete || !pelletImage.naturalWidth) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.max(1, Math.floor(rect.width * ratio));
  canvas.height = Math.max(1, Math.floor(rect.height * ratio));
  pen.clearRect(0, 0, canvas.width, canvas.height);
  const scale = Math.max(canvas.width / pelletImage.naturalWidth, canvas.height / pelletImage.naturalHeight);
  const dw = pelletImage.naturalWidth * scale;
  const dh = pelletImage.naturalHeight * scale;
  pen.drawImage(pelletImage, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
  const frame = pen.getImageData(0, 0, canvas.width, canvas.height);
  const data = frame.data;
  furCells = [];
  for (let i = 0; i < data.length; i += 4) {
    const light = data[i] + data[i + 1] + data[i + 2];
    if (light >= 96 && i % 64 === 0) furCells.push(i);
  }
  pen.putImageData(frame, 0, 0);
  progress = 0;
  openFind = -1;
  miss = "";
  verdictOpen = solved.has(caseId);
  showProgress();
  renderTray();
  renderVerdict();
}

function showProgress() {
  const shown = Math.round(progress);
  document.querySelector("#pellet-progress").textContent = `Очищено ${shown}%`;
  document.querySelector("#pellet-bar").value = shown;
}

function measure() {
  if (!furCells.length) return;
  const data = pen.getImageData(0, 0, canvas.width, canvas.height).data;
  let clear = 0;
  furCells.forEach((index) => {
    if (data[index + 3] < 40) clear += 1;
  });
  progress = Math.min(100, Math.round((clear / furCells.length) * 100));
  showProgress();
  renderTray();
  if (!verdictOpen && progress >= CLEAN) {
    verdictOpen = true;
    renderVerdict();
  }
}

function brush(event) {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (canvas.width / rect.width);
  const y = (event.clientY - rect.top) * (canvas.height / rect.height);
  const radius = Math.max(18, canvas.width * 0.035);
  pen.save();
  pen.globalCompositeOperation = "destination-out";
  pen.beginPath();
  pen.arc(x, y, radius, 0, Math.PI * 2);
  pen.fill();
  pen.restore();
}

function renderTray() {
  const item = current();
  const buttons = item.finds.map((find, index) => {
    if (progress < find.at) return "";
    return `<button class="pellet-find" type="button" data-find="${index}"><small>${esc(find.slot)}</small>${esc(find.name)}</button>`;
  }).join("");
  document.querySelector("#pellet-tray").innerHTML = buttons || `<p class="pellet-note">Лоток пуст. Снимите шерсть, и находки появятся сами.</p>`;
  const loupe = document.querySelector("#pellet-loupe");
  const find = item.finds[openFind];
  if (!find || progress < find.at) {
    loupe.hidden = true;
    return;
  }
  const photo = find.image ? `<img src="${find.image}" alt="">` : "";
  loupe.hidden = false;
  loupe.innerHTML = `<p class="eyebrow">Лупа · ${esc(find.slot)}</p><h3>${esc(find.name)}</h3>${photo}<p>${esc(find.hint)}</p>`;
}

function renderVerdict() {
  const root = document.querySelector("#pellet-verdict");
  const item = current();
  if (progress < CLEAN && !solved.has(item.id)) {
    root.innerHTML = "";
    return;
  }
  if (solved.has(item.id)) {
    const diet = item.diet.map(([label, note, width]) => `<div class="pellet-bar"><span>${esc(label)}<br><small>${esc(note)}</small></span><i style="--w:${width}%"></i></div>`).join("");
    root.innerHTML = `<article class="pellet-card">
      <p class="eyebrow">Научное заключение</p>
      <h3>${esc(OWLS[item.answer])}</h3>
      <div class="pellet-split">
        <img src="${item.bones}" alt="${esc(item.bonesAlt)}">
        <img style="--focus:${item.focus}" src="${item.portrait}" alt="${esc(OWLS[item.answer])}">
      </div>
      <p>${esc(item.verdict)}</p>
      ${diet}
      <p class="pellet-note">${esc(item.dietNote)}</p>
      <button class="pellet-next" type="button" data-next>Следующий образец</button>
    </article>`;
    return;
  }
  const choices = item.options.map((id) => `<button class="pellet-choice${miss === id ? " is-wrong" : ""}" type="button" data-owl="${id}">${esc(OWLS[id])}</button>`).join("");
  const note = miss ? `<p class="pellet-note">Место или добыча не сходятся. Ещё раз посмотрите лоток.</p>` : `<p class="pellet-note">Кто оставил эту погадку?</p>`;
  root.innerHTML = `<div class="pellet-card"><h3>Вердикт</h3>${note}<div class="pellet-choices">${choices}</div></div>`;
}

function openCase(id) {
  caseId = id;
  const item = current();
  bones.src = item.bones;
  bones.alt = item.bonesAlt;
  renderCases();
  requestAnimationFrame(() => {
    if (pelletImage.complete && pelletImage.naturalWidth) fitAndCover();
  });
}

canvas.addEventListener("pointerdown", (event) => {
  painting = true;
  canvas.setPointerCapture(event.pointerId);
  brush(event);
});
canvas.addEventListener("pointermove", (event) => {
  if (!painting) return;
  brush(event);
  const now = performance.now();
  if (now - lastMeasure > 140) {
    lastMeasure = now;
    measure();
  }
});
function stopPaint() {
  if (!painting) return;
  painting = false;
  measure();
}
canvas.addEventListener("pointerup", stopPaint);
canvas.addEventListener("pointercancel", stopPaint);

document.querySelector("#pellet-reset").addEventListener("click", () => {
  solved.delete(caseId);
  fitAndCover();
  renderCases();
});

document.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-case]");
  if (tab) openCase(tab.dataset.case);
  const find = event.target.closest("[data-find]");
  if (find) {
    openFind = Number(find.dataset.find);
    renderTray();
  }
  const owl = event.target.closest("[data-owl]");
  if (owl) {
    if (owl.dataset.owl === current().answer) {
      solved.add(caseId);
      miss = "";
      renderCases();
      renderVerdict();
    } else {
      miss = owl.dataset.owl;
      renderVerdict();
    }
  }
  if (event.target.closest("[data-next]")) {
    const index = CASES.findIndex((item) => item.id === caseId);
    openCase(CASES[(index + 1) % CASES.length].id);
  }
});

pelletImage.addEventListener("load", () => fitAndCover());
new ResizeObserver(() => {
  if (progress < 8) fitAndCover();
}).observe(document.querySelector("#pellet-stage"));

openCase(CASES[0].id);
if (pelletImage.complete && pelletImage.naturalWidth) fitAndCover();
