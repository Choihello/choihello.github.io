const menu = document.querySelector(".menu");
const navigation = document.querySelector(".site-nav");
menu.hidden = false;
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
navigation.addEventListener("focusout", event => {
  if (!event.relatedTarget?.closest(".site-header")) setMenu(false);
});

const clock = document.querySelector("#local-time");
const koreaTime = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit", minute: "2-digit", timeZone: "Asia/Seoul"
});
function showTime() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = koreaTime.format(now) + " KST";
  setTimeout(showTime, (60 - now.getSeconds()) * 1000);
}
showTime();

// 본문을 원본으로 두고, 첫 줄에 대표작을 먼저 보여 준다.
const gallery = document.querySelector(".gallery");
const list = gallery.querySelector(".gallery__list");
const featured = ["p-kw", "p-founder-map", "p-wave", "p-dalbit"];
const titles = [...document.querySelectorAll(".card__title")];
const rank = el => featured.includes(el.id) ? featured.indexOf(el.id) : featured.length;
titles.sort((a, b) => rank(a) - rank(b));
for (const title of titles) {
  const article = title.closest("article");
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = "#" + title.id;
  const source = article.querySelector("figure img");
  if (source) {
    const image = new Image();
    image.src = source.getAttribute("src").replace(".webp", "-600.webp");
    image.alt = "";
    image.draggable = false;
    link.append(image);
  } else {
    const sample = document.createElement("span");
    sample.className = "sample";
    sample.textContent = article.querySelector(".demo__q")?.textContent || title.textContent;
    link.append(sample);
  }
  const label = document.createElement("span");
  label.className = "gallery__title";
  label.textContent = title.textContent;
  link.append(label);
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, "", link.hash);
    title.tabIndex = -1;
    title.focus({preventScroll: true});
    article.scrollIntoView({block: "start"});
  });
  item.append(link);
  list.append(item);
}
gallery.hidden = false;
document.querySelector(".hero__actions a").href = "#projects";

const counter = gallery.querySelector(".counter");
const stepWidth = () => list.children[1] ? list.children[1].offsetLeft - list.children[0].offsetLeft : list.clientWidth;
const maxScroll = () => list.scrollWidth - list.clientWidth;
const number = n => String(n).padStart(2, "0");
function updateCounter() {
  const first = Math.round(Math.max(0, Math.min(maxScroll(), list.scrollLeft)) / stepWidth()) + 1;
  const last = Math.min(titles.length, first + Math.round(list.clientWidth / stepWidth()) - 1);
  const range = first === last ? number(first) : number(first) + "–" + number(last);
  const text = range + " / " + number(titles.length);
  if (counter.textContent !== text) counter.textContent = text;
}
new ResizeObserver(updateCounter).observe(list);
list.addEventListener("scroll", updateCounter);
function advance(direction) {
  const max = maxScroll();
  const x = list.scrollLeft;
  if (direction > 0 && x >= max - 1) list.scrollTo(0, 0);
  else if (direction < 0 && x < 1) list.scrollTo(max, 0);
  else list.scrollBy(direction * stepWidth(), 0);
}
gallery.querySelectorAll("[data-step]").forEach(button => {
  button.addEventListener("click", () => advance(Number(button.dataset.step)));
});
gallery.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const direction = event.key === "ArrowLeft" ? -1 : 1;
  const current = event.target.closest("li");
  if (!current) return advance(direction);
  const i = Array.from(list.children).indexOf(current);
  list.children[(i + direction + titles.length) % titles.length].firstChild.focus();
});

// 터치·트랙패드는 기본 스크롤을 사용한다. 마우스만 끌기를 보완한다.
let drag;
list.addEventListener("pointerdown", event => {
  if (event.pointerType !== "mouse" || event.button !== 0) return;
  drag = {x: event.clientX, left: list.scrollLeft};
});
list.addEventListener("dragstart", event => event.preventDefault());
list.addEventListener("pointermove", event => {
  if (!drag || !(event.buttons & 1)) return;
  const delta = event.clientX - drag.x;
  if (!list.hasPointerCapture(event.pointerId)) {
    if (Math.abs(delta) < 6) return;
    list.setPointerCapture(event.pointerId);
    list.classList.add("dragging");
  }
  list.scrollLeft = drag.left - delta;
});
function endDrag() {
  drag = null;
  list.classList.remove("dragging");
}
window.addEventListener("pointerup", endDrag);
window.addEventListener("pointercancel", endDrag);

const preview = document.querySelector(".preview");
const full = preview.querySelector("img");
const originalSize = full.parentElement;
function checkImageSize() {
  if (originalSize.getAttribute("aria-pressed") === "false") {
    originalSize.disabled = full.width >= full.naturalWidth && full.height >= full.naturalHeight;
  }
}
new ResizeObserver(checkImageSize).observe(full);
full.addEventListener("load", checkImageSize);
originalSize.addEventListener("click", () => {
  const expanded = originalSize.getAttribute("aria-pressed") === "true";
  originalSize.setAttribute("aria-pressed", String(!expanded));
});
preview.addEventListener("close", () => originalSize.setAttribute("aria-pressed", "false"));
document.querySelectorAll(".shot__frame img, .figure img").forEach(image => {
  const name = image.closest("article").querySelector("h3").textContent;
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "zoom";
  trigger.setAttribute("aria-label", name + " 화면 크게 보기");
  trigger.setAttribute("aria-haspopup", "dialog");
  image.replaceWith(trigger);
  trigger.append(image);
  trigger.addEventListener("click", () => {
    preview.querySelector("h2").textContent = name;
    full.src = image.src;
    full.alt = image.alt;
    preview.showModal();
  });
});
preview.addEventListener("click", event => {
  if (event.target === preview) preview.close();
});
const topLink = document.querySelector(".to-top");
new IntersectionObserver(([entry]) => {
  topLink.hidden = entry.isIntersecting;
}).observe(document.querySelector(".hero"));

// ── 연결 주소 복사 버튼 (startup-law-mcp 카드) ──
document.querySelectorAll("[data-copy]").forEach((button) => {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "복사했어요";
    } catch {
      button.textContent = "복사 안 됨 · 주소를 직접 선택하세요";
    }
    setTimeout(() => { button.textContent = label; }, 2200);
  });
});
