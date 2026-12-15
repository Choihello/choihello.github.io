"use strict";

const views = document.querySelector(".views");
const viewButtons = [...views.querySelectorAll("button")];
views.hidden = false;
viewButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    document.querySelector("#projects").classList.toggle("compact", index === 1);
    viewButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  });
});

const charts = new IntersectionObserver(items => {
  items.forEach(item => {
    if (item.isIntersecting) {
      item.target.classList.add("seen");
      charts.unobserve(item.target);
    }
  });
}, {threshold:.4});
document.querySelectorAll(".comparison").forEach(chart => charts.observe(chart));

const nav = document.querySelector("nav");
const fields = [...nav.querySelectorAll("a")].map(link => ({
  link, section: document.querySelector(link.hash)
}));
const topLink = document.querySelector(".to-top");
function updateNavigation() {
  const threshold = Math.max(100, window.innerHeight * .23);
  const current = fields.filter(({section}) => section.getBoundingClientRect().top <= threshold).pop() || fields[0];
  if (!current.link.hasAttribute("aria-current")) {
    nav.querySelector("[aria-current]")?.removeAttribute("aria-current");
    current.link.setAttribute("aria-current", "location");
  }
  topLink.hidden = window.scrollY < window.innerHeight * .7;
}
window.addEventListener("scroll", updateNavigation, {passive:true});
window.addEventListener("resize", updateNavigation);
new ResizeObserver(updateNavigation).observe(document.querySelector("main"));
updateNavigation();

// 목록은 자바스크립트 없이도 읽을 수 있다. 상세 본문만 대화상자로 옮긴다.
const records = document.querySelector(".records");
const detail = document.querySelector(".detail");
const entries = new Map([...document.querySelectorAll(".entry")].map(link => [link.hash, link]));
const articles = new Map([...records.querySelectorAll("article")].map(article => {
  const hash = "#" + article.id;
  article.removeAttribute("id"); // 직접 접속할 때 브라우저가 대화상자의 본문으로 스크롤하지 않도록 한다.
  return [hash, article];
}));
records.hidden = true;
const order = [...entries.keys()];
const stepper = detail.querySelector(".stepper");
stepper.querySelectorAll("button").forEach((button, index) => {
  button.addEventListener("click", () => {
    const next = (order.indexOf(location.hash) + (index ? 1 : -1) + order.length) % order.length;
    history.replaceState(history.state, "", order[next]);
    displayProject();
  });
});
function displayProject() {
  const entry = entries.get(location.hash);
  const previous = detail.querySelector("article");
  if (previous && previous === articles.get(location.hash)) return;
  if (previous) records.append(previous);
  if (!entry) {
    if (detail.open) detail.close();
    if (location.hash === "#skills") document.querySelector("#how").scrollIntoView();
    return;
  }
  const article = articles.get(location.hash);
  stepper.querySelector("output").value = (order.indexOf(location.hash) + 1) + " / " + order.length;
  detail.append(article);
  detail.setAttribute("aria-labelledby", article.getAttribute("aria-labelledby"));
  detail.querySelector("form span").textContent = entry.closest("section").querySelector("h2").textContent;
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
}
document.querySelectorAll('a[href^="#p-"]').forEach(link => {
  link.setAttribute("aria-haspopup","dialog");
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState({fromPortfolio:true}, "", link.hash);
    displayProject();
  });
});
detail.addEventListener("click", event => {
  if (event.target === detail) detail.close();
});
detail.addEventListener("close", () => {
  const entry = entries.get(location.hash);
  if (!entry || detail.open) return;
  if (history.state?.fromPortfolio) history.back();
  else {
    history.replaceState(null, "", "#" + entry.closest("section").id);
    displayProject();
    entry.focus({preventScroll:true});
    entry.scrollIntoView({block:"center", behavior:"instant"});
  }
});
window.addEventListener("hashchange", displayProject);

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
displayProject();
