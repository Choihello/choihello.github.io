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

// 본문과 같은 스크린샷, 제목, 기술 목록으로 대표작과 프로젝트 목록을 구성한다.
const projects = new Map();
for (const title of document.querySelectorAll(".card__title")) {
  const article = title.closest("article");
  projects.set(title.id, {
    title: title.textContent, article,
    category: article.closest("section").id,
    image: article.querySelector("figure img"),
    stack: article.querySelector(".stack").textContent.replace(/ \([^)]*\)/g, "").split(" · "),
    url: article.querySelector("a.link--go")?.href
  });
}

const featured = ["p-kw", "p-founder-map", "p-plan-lint"];
const stage = document.querySelector(".showcase");
const device = stage.querySelector(".device");
let current = 0;
function showService(delta) {
  current = (current + delta + featured.length) % featured.length;
  const id = featured[current];
  const project = projects.get(id);
  const screen = device.querySelector("img");
  screen.src = project.image.src;
  screen.alt = project.title + " 열기 (새 창)";
  device.href = project.url;
  stage.querySelector(".showcase__title").href = "#" + id;
  stage.querySelector(".showcase__title span").textContent = project.title;
  stage.querySelector(".showcase__stack").textContent = project.stack
    .filter(item => item !== "셀 셰이딩").slice(0, 3).join(" · ");
  stage.querySelector(".counter b").textContent = String(current + 1).padStart(2, "0");
}
stage.querySelector(".pager").hidden = false;
stage.querySelectorAll("[data-step]").forEach(button => {
  button.addEventListener("click", () => showService(Number(button.dataset.step)));
});
stage.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  showService(event.key === "ArrowRight" ? 1 : -1);
});
let startX;
let swiped = false;
device.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  swiped = false;
  startX = event.clientX;
  device.setPointerCapture(event.pointerId);
});
device.addEventListener("pointercancel", () => { startX = undefined; });
device.addEventListener("pointerup", event => {
  if (startX === undefined) return;
  const difference = event.clientX - startX;
  startX = undefined;
  if (Math.abs(difference) > 40) {
    showService(difference < 0 ? 1 : -1);
    swiped = true;
  }
});

device.addEventListener("click", event => {
  if (swiped && event.detail) event.preventDefault();
});

const gallery = document.querySelector(".gallery");
const list = gallery.querySelector(".gallery__list");
const skills = document.querySelector(".skills");
const techButtons = skills.querySelectorAll("button");
const categories = gallery.querySelectorAll("[data-filter]");
const clear = gallery.querySelector(".clear-skill");
const detail = document.querySelector(".detail");
const summaries = {
  "p-founder-map": "지역과 창업 단계에 맞는 지원사업을 지도에서 찾습니다.",
  "p-plan-lint": "사업계획서의 누락 항목과 모순된 수치를 제출 전에 찾습니다.",
  "p-kw": "광운대 연계 창업센터 7곳을 한 행성에서 탐색합니다.",
  "p-mh": "멘토링 예약과 일지 수합, 실적 집계를 한곳에서 처리합니다.",
  "p-modu": "창업 프로그램 참가 신청부터 멘토 매칭까지 관리합니다.",
  "p-daymap": "서울 121곳의 혼잡도와 12시간 예보를 보여 줍니다.",
  "p-synth": "가상 응답자 60명으로 시장 조사 질문을 미리 검토합니다.",
  "p-law": "AI 답변에 창업 법령과 공고 원문을 연결하고 인용을 검증합니다.",
  "p-gc": "기업별 지원사업 추천 결과에 공고문 쪽수와 근거를 남깁니다.",
  "p-dalbit": "서울시 도심 쓰레기 처방전 공모 대상",
  "p-wave": "서울교통공사 데이터 활용 공모전 최우수상",
  "p-jeju": "항공 좌석과 가격이 제주 관광 수요에 미친 영향을 분석했습니다.",
  "p-oda": "국제개발 과제에 맞는 국내 스타트업 기술을 찾습니다.",
  "p-steam": "편의점 유리창에 남겨진 인사를 담은 29초 AI 영화입니다."
};
function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}
const order = new Set(["p-founder-map", "p-plan-lint", "p-kw", ...projects.keys()]);
for (const id of order) {
  const project = projects.get(id);
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = "#" + id;
  link.setAttribute("aria-haspopup", "dialog");
  const artwork = element("div", "artwork", "");
  if (project.image) {
    const image = new Image();
    image.src = project.image.getAttribute("src").replace(".webp", "-600.webp");
    image.loading = "lazy";
    image.alt = "";
    artwork.append(image);
  } else {
    artwork.append(element("code", "sample", "search_law()  →  verify_citation()"));
  }
  const title = element("h3", "gallery__title", project.title);
  const description = element("p", "summary", summaries[id] || project.article.querySelector(".card__kicker").textContent);
  const tags = element("p", "tags", "");
  for (const tech of project.stack.slice(0, 3)) {
    tags.append(element("span", "", tech.replace("Python 수집기", "Python")));
  }
  link.append(artwork, title, description, tags);
  item.append(link);
  list.append(item);
  project.item = item;
}
function filter(category, skill = "") {
  let count = 0;
  for (const project of projects.values()) {
    const matches = (!skill || project.stack.some(item => item.startsWith(skill))) &&
      (category === "all" || category === project.category);
    project.item.hidden = !matches;
    const tags = project.item.querySelector(".tags");
    tags.querySelector(".matched")?.remove();
    if (matches && skill && !tags.textContent.includes(skill)) {
      tags.prepend(element("span", "matched", skill));
    }
    if (matches) count++;
  }
  techButtons.forEach(button => button.setAttribute("aria-pressed", String(button.textContent === skill)));
  categories.forEach(button => button.setAttribute("aria-pressed", String(!skill && button.dataset.filter === category)));
  clear.hidden = !skill;
  clear.textContent = skill + " ×";
  clear.setAttribute("aria-label", skill + " 필터 해제");
  gallery.querySelector("sup").textContent = count;
}
categories.forEach(button => button.addEventListener("click", () => filter(button.dataset.filter)));
clear.addEventListener("click", () => {
  filter("all");
  categories[0].focus({preventScroll:true});
});
techButtons.forEach(button => {
  button.setAttribute("aria-label", button.textContent + " 프로젝트 보기");
  button.addEventListener("click", () => {
    const skill = button.getAttribute("aria-pressed") === "true" ? "" : button.textContent;
    filter("all", skill);
    skills.scrollIntoView();
  });
});
gallery.hidden = false;
skills.hidden = false;
filter("all");
document.querySelectorAll("[data-projects]").forEach(link => {
  link.href = "#projects";
  link.addEventListener("click", () => filter("all"));
});
document.querySelector("[data-skills]").href = "#skills";

// 기존 링크를 유지한다. 상세 보기가 닫히면 원래 위치와 필터로 돌아간다.
let active = null;
function displayProject() {
  const id = location.hash.slice(1);
  const project = projects.get(id);
  if (active && active !== project) {
    active.placeholder.replaceWith(active.article);
    active = null;
  }
  if (project) {
    if (active === project) return;
    active = project;
    project.placeholder = document.createComment(id);
    project.article.replaceWith(project.placeholder);
    detail.append(project.article);
    detail.setAttribute("aria-labelledby", id);
    detail.querySelector("form span").textContent = gallery.querySelector('[data-filter="' + project.category + '"]').textContent;
    detail.showModal();
    detail.scrollTop = 0;
  } else {
    if (detail.open) detail.close();
    if (["services","tools","contests"].includes(id)) {
      filter(id);
      gallery.scrollIntoView();
    }
  }
}
document.querySelectorAll("#services, #tools, #contests").forEach(section => section.hidden = true);
for (const container of [gallery, stage, document.querySelector(".principles")]) {
  container.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#p-"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState({fromPortfolio: true}, "", link.hash);
    displayProject();
  });
}
detail.addEventListener("click", event => {
  if (event.target === detail) detail.close();
});
detail.addEventListener("close", () => {
  if (!active) return;
  if (history.state?.fromPortfolio) history.back();
  else {
    history.replaceState(null, "", "#projects");
    displayProject();
    gallery.scrollIntoView();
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
displayProject();
