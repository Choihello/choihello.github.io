// 라벨은 두 작업에 공통으로 쓰인 기술, 대상 또는 작업 방식이다.
// 양방향으로 읽을 수 있게 한 쌍을 한 번만 등록한다.
const links = [
  ["kw", "founder-map", "창업 지도", "지원 공간을 3D 행성으로, 지원사업을 지역별 지도로 보여 줍니다."],
  ["kw", "wave", "3D 시각화", "창업센터 위치와 승강장 혼잡도를 각각 3D 공간에 옮겼습니다."],
  ["kw", "daymap", "GitHub Actions", "센터 공고와 도시 혼잡도를 주기적으로 자동 수집합니다."],
  ["kw", "modu", "광운대학교", "광운대의 창업 공간을 소개하고 창업 프로그램 운영을 지원합니다."],
  ["founder-map", "gc", "지원사업 매칭", "조건에 맞는 지원사업을 찾고 추천 근거를 공고 원문에서 확인합니다."],
  ["founder-map", "synth", "TypeScript", "지역별 지원사업 탐색과 가상 응답자 조사에 TypeScript를 썼습니다."],
  ["founder-map", "daymap", "Next.js", "창업지원 정보와 도시 혼잡도를 지도 위에 표시합니다."],
  ["wave", "jeju", "수요 예측", "열차 하차 인원과 제주 방문객 수를 교통 데이터로 예측합니다."],
  ["wave", "dalbit", "도시 혼잡", "사람이 몰리는 시간과 장소를 찾아 시설 배치에 활용합니다."],
  ["wave", "daymap", "혼잡 예보", "승강장부터 도심까지 사람이 몰릴 곳을 미리 알려 줍니다."],
  ["daymap", "steam", "서울의 밤", "서울의 밤을 한쪽은 혼잡도 데이터로, 다른 한쪽은 단편영화로 기록합니다."],
  ["modu", "mh", "플랫폼 확장", "멘토링 허브를 바탕으로 참가 신청 기능을 더해 모두의 창업을 만들었습니다."],
  ["modu", "plan-lint", "신청서 검토", "지원 서류를 준비하거나 제출할 때 놓치기 쉬운 오류를 찾아냅니다."],
  ["modu", "gc", "사업 운영", "창업지원 담당자의 참가 기업 관리와 사업 매칭 업무를 돕습니다."],
  ["mh", "law", "창업 상담", "멘토링 일정을 관리하고, 상담에 필요한 창업 법령을 확인합니다."],
  ["mh", "gc", "업무 자동화", "상담 일지와 지원사업 검토 기록을 한곳에서 관리합니다."],
  ["mh", "synth", "창업팀 지원", "멘토와 상담하거나 시장 가설을 검토하는 창업팀을 돕습니다."],
  ["plan-lint", "law", "근거 검증", "계획서의 주장과 AI가 인용한 법령에 실제 근거가 있는지 확인합니다."],
  ["plan-lint", "synth", "AI 사전 점검", "제출 전 계획서를 진단하고, 설문 전 시장 가설을 시험합니다."],
  ["plan-lint", "jeju", "Python", "Python으로 사업계획서의 수치와 관광 통계를 분석합니다."],
  ["law", "gc", "원문 추적", "법령 조문과 지원사업 공고에서 답변의 출처를 찾습니다."],
  ["law", "oda", "공공데이터", "공공기관이 공개한 자료를 근거로 기업의 의사결정을 돕습니다."],
  ["synth", "steam", "생성형 AI", "생성형 AI로 가상 응답자의 답변과 영화 속 장면을 만들었습니다."],
  ["jeju", "oda", "공공 통계", "공개 통계에서 관광 수요와 국제개발 과제를 분석했습니다."],
  ["jeju", "dalbit", "정책 분석", "공개 데이터로 관광 수요 감소와 도심 쓰레기 문제를 분석했습니다."],
  ["oda", "dalbit", "정책 제안", "공공데이터에서 문제를 찾고 현장에서 시험할 해결책을 제안합니다."],
  ["oda", "steam", "공모전 출품", "외교 공공데이터 경진대회와 서울 29초영화제에 출품한 작업입니다."],
  ["dalbit", "steam", "서울의 거리", "홍대와 을지로의 밤거리에서 정책 아이디어와 영화 이야기를 찾았습니다."]
];
const neighbors = new Map([...projects.keys()].map(id => [id, []]));
for (const [a,b,label,note] of links) {
  neighbors.get("p-" + a).push({id: "p-" + b, label, note});
  neighbors.get("p-" + b).push({id: "p-" + a, label, note});
}

const explorer = document.querySelector(".explorer");
const board = explorer.querySelector(".network");
const nodes = board.querySelector(".nodes");
const wires = board.querySelector(".wires");
const bridges = board.querySelector(".bridges");
const strip = explorer.querySelector(".strip");
const feature = explorer.querySelector(".feature-title");
const retrace = explorer.querySelector(".retrace");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const mobileMap = matchMedia("(max-width: 760px)");
const sequence = [...new Set(["p-kw", "p-founder-map", "p-plan-lint", ...projects.keys()])];
const trail = [];
const overview = document.querySelector(".overview");
const toggleMap = document.querySelector(".toggle-map");
const graph = overview.querySelector(".constellation");
const graphNodes = new Map();
const accents = {
  "p-founder-map": "#47d5c2", "p-wave": "#ff9564", "p-daymap": "#6996ff",
  "p-mh": "#52d5b3", "p-modu": "#689dff", "p-plan-lint": "#62b6ff",
  "p-gc": "#51ccc8", "p-jeju": "#819bff", "p-dalbit": "#ecab51",
  "p-law": "#53dbb0", "p-steam": "#ff9675", "p-oda": "#74b9dd"
};
const colors = ["#4adbc9", "#c09aff", "#7baaff", "#ff9c7f"];
const pad = n => String(n).padStart(2, "0");
let selected;
let focusedEdge;
let drawFrame;

function thumbnail(id, size) {
  const project = projects.get(id);
  if (!project.image) {
    const code = element("span", "code-demo", "");
    code.append(element("b", "", "MCP"), element("code", "", "verify_citation()"));
    return code;
  }
  const image = new Image();
  image.alt = "";
  image.draggable = false;
  image.src = project.image.getAttribute("src").replace(".webp", size === "large" ? ".webp" : "-600.webp");
  return image;
}

for (const id of sequence) {
  const item = element("button", "thumb", "");
  item.type = "button";
  item.title = projects.get(id).title;
  item.setAttribute("aria-label", item.title);
  item.append(thumbnail(id));
  item.addEventListener("click", () => select(id));
  strip.append(item);
}

function highlight(index) {
  if (focusedEdge === index) return;
  focusedEdge = index;
  const edge = neighbors.get(selected)[index];
  explorer.classList.toggle("is-tracing", !!edge);
  explorer.querySelector(".connection-note").textContent = edge?.note || "";
  for (const child of board.querySelectorAll("[data-edge]")) {
    child.classList.toggle("tracing", child.dataset.edge === String(index));
  }
}

function traceEvents(node, index) {
  node.dataset.edge = index;
  node.style.setProperty("--wire", colors[index]);
  node.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") highlight(index);
  });
  node.addEventListener("pointerleave", () => highlight(null));
  node.addEventListener("focus", () => {
    if (node.matches(":focus-visible")) highlight(index);
  });
  node.addEventListener("blur", () => highlight(null));
}

function svg(tag, attrs) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  return node;
}

// 실제 카드 위치를 읽어 화면 크기와 전환 중인 위치에 맞춰 연결선을 그린다.
function route() {
  const area = board.getBoundingClientRect();
  if (!area.width) return;
  const focus = nodes.firstElementChild.getBoundingClientRect();
  const vertical = mobileMap.matches;
  const routes = Array.from(nodes.children).slice(1).map((node, i) => {
    const box = node.getBoundingClientRect();
    const left = i % 2 === 0;
    const upper = i < 2;
    const x1 = focus.left - area.left + focus.width * (vertical ? (left ? .22 : .78) : (left ? 0 : 1));
    const y1 = focus.top - area.top + focus.height * (vertical ? (upper ? 0 : 1) : (upper ? .29 : .71));
    const x2 = box.left - area.left + box.width * (vertical ? .5 : (left ? 1 : 0));
    const y2 = box.top - area.top + box.height * (vertical ? (upper ? 1 : 0) : .5);
    const dx = vertical ? 0 : (x2 - x1) * .5;
    const dy = vertical ? (y2 - y1) * .5 : 0;
    return {x1, y1, x2, y2, d: 'M'+x1+' '+y1+' C'+(x1+dx)+' '+(y1+dy)+' '+(x2-dx)+' '+(y2-dy)+' '+x2+' '+y2};
  });
  routes.forEach(({x1,y1,x2,y2,d}, i) => {
    const group = wires.children[i];
    for (const path of group.querySelectorAll("path")) path.setAttribute("d", d);
    for (const [n, dot] of [...group.querySelectorAll("circle")].entries()) {
      dot.setAttribute("cx", n ? x2 : x1);
      dot.setAttribute("cy", n ? y2 : y1);
    }
    const label = bridges.children[i];
    label.style.left = (x1+x2)/2 + "px";
    label.style.top = (y1+y2)/2 + "px";
  });
}

function buildNode(id, index) {
  const project = projects.get(id);
  const node = element(index < 0 ? "a" : "button", "node", "");
  node.dataset.project = id;
  const image = element("span", "node__image", "");
  image.append(thumbnail(id, index < 0 ? "large" : "small"));
  node.append(image);
  if (index < 0) {
    node.classList.add("primary");
    node.href = "#" + id;
    node.draggable = false;
    node.setAttribute("aria-label", project.title + " 상세 보기");
    node.setAttribute("aria-haspopup", "dialog");
    node.append(element("span", "open-caption", "상세 보기 ↗"));
  } else {
    const edge = neighbors.get(selected)[index];
    node.type = "button";
    node.classList.add("peer", "peer-" + index);
    node.setAttribute("aria-label", project.title + "로 이동 · " + edge.label);
    const name = element("span", "node__name", id === "p-oda" ? "ODA Atlas" : project.title);
    node.append(name);
    node.addEventListener("click", () => select(id));
    traceEvents(node, index);

    const label = element("button", "bridge", edge.label);
    label.type = "button";
    label.tabIndex = -1;
    label.setAttribute("aria-label", edge.label + " · " + project.title + "로 이동");
    label.addEventListener("click", () => select(id));
    traceEvents(label, index);
    bridges.append(label);
    const line = svg("g", {"data-edge": index, style: "--wire:"+colors[index]});
    for (const type of ["glow", "track", "pulse"]) {
      line.append(svg("path", {"class": type, pathLength: 100}));
    }
    line.append(svg("circle", {r: 4}), svg("circle", {r: 4}));
    wires.append(line);
  }
  nodes.append(node);
}

function select(id, back = false) {
  if (!overview.hidden) {
    setOverview(false);
    if (id === selected) return;
  }
  if (id === selected) return;
  const previous = new Map([...nodes.children].map(node => [
    node.dataset.project, node.querySelector(".node__image").getBoundingClientRect()
  ]));
  const keyboard = board.contains(document.activeElement) && document.activeElement.matches(":focus-visible");
  if (selected && !back) {
    trail.push(selected);
    if (trail.length > 100) trail.shift();
  }
  selected = id;
  explorer.style.setProperty("--tint", accents[id] || "#ac85ff");
  highlight(null);
  const project = projects.get(id);
  const index = sequence.indexOf(id);
  graphNodes.forEach((node,key) => node.setAttribute("aria-pressed", String(key === id)));
  const type = gallery.querySelector('[data-filter="'+project.category+'"]').textContent;
  explorer.querySelector(".category-line b").textContent = type;
  explorer.querySelector(".category-line output").textContent = pad(index+1)+" / "+pad(sequence.length);
  feature.href = "#" + id;
  feature.textContent = project.title;
  explorer.querySelector(".feature-summary").textContent = summaries[id] || project.article.querySelector(".card__kicker").textContent;
  const stack = explorer.querySelector(".feature-stack");
  stack.replaceChildren();
  for (const term of project.stack.filter(t => t !== "셀 셰이딩").slice(0,3)) {
    const tag = element("span", "", term.replace(/ r?\d+(\.\d+)?$/, ""));
    const match = [...techButtons].find(button => term.startsWith(button.textContent));
    if (match) tag.prepend(match.querySelector("img").cloneNode());
    stack.append(tag);
  }
  retrace.hidden = !trail.length;
  if (trail.length) retrace.querySelector("span").textContent = projects.get(trail.at(-1)).title;
  for (const [i, thumb] of [...strip.children].entries()) {
    thumb.setAttribute("aria-pressed", String(i === index));
  }
  const thumb = strip.children[index];
  strip.scrollTo({left:thumb.offsetLeft + (thumb.offsetWidth-strip.clientWidth)/2, behavior:motion.matches ? "auto" : "smooth"});
  nodes.replaceChildren();
  bridges.replaceChildren();
  wires.replaceChildren();
  buildNode(id, -1);
  neighbors.get(id).forEach((edge,i) => buildNode(edge.id, i));
  if (keyboard) nodes.firstChild.focus({preventScroll:true});
  cancelAnimationFrame(drawFrame);
  if (!motion.matches && previous.size && !detail.open) {
    const timing = {duration:520, easing:"cubic-bezier(.22,.82,.24,1)"};
    const frames = [...nodes.children].map(node => ({
      node, before:previous.get(node.dataset.project),
      box: node.querySelector(".node__image").getBoundingClientRect()
    }));
    for (const {node, before, box} of frames) {
      const from = before ? {
        transform: `translate(${before.left-box.left}px,${before.top-box.top}px) scale(${before.width/box.width})`
      } : {opacity:0, transform:"scale(.83)"};
      node.animate([from,{opacity:1,transform:"none"}],timing);
      node.querySelector(".node__name")?.animate([{opacity:0,offset:.1},{opacity:1}],timing);
    }
    bridges.animate([{opacity:0,offset:0},{opacity:0,offset:.5},{opacity:1}],timing);
    explorer.querySelector(".intro").animate([{opacity:.35,transform:"translateY(6px)"},{opacity:1,transform:"none"}],timing);
    const end = performance.now() + 570;
    function follow(now) {
      route();
      if (now < end) drawFrame = requestAnimationFrame(follow);
    }
    drawFrame = requestAnimationFrame(follow);
  }
  route();
}

function step(delta) {
  const next = (sequence.indexOf(selected) + delta + sequence.length) % sequence.length;
  select(sequence[next]);
}
explorer.querySelectorAll("[data-step]").forEach(button => {
  button.addEventListener("click", () => step(Number(button.dataset.step)));
});
retrace.addEventListener("click", () => {
  if (trail.length) select(trail.pop(), true);
});
explorer.addEventListener("keydown", event => {
  if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  step(event.key === "ArrowLeft" ? -1 : 1);
  if (strip.contains(event.target)) strip.children[sequence.indexOf(selected)].focus({preventScroll:true});
});

let pointer;
board.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  pointer = {x:event.clientX, y:event.clientY};
});
board.addEventListener("pointercancel", () => { pointer = null; });
board.addEventListener("pointerup", event => {
  if (!pointer) return;
  const dx = event.clientX - pointer.x;
  const dy = event.clientY - pointer.y;
  pointer = null;
  if (Math.abs(dx) > 44 && Math.abs(dx) > 1.5*Math.abs(dy)) {
    event.preventDefault();
    step(dx < 0 ? 1 : -1);
  }
});

const related = element("nav", "related", "");
related.setAttribute("aria-label", "연결된 프로젝트");
function showRelated(id) {
  related.replaceChildren(element("h3", "", "연결된 프로젝트"));
  for (const edge of neighbors.get(id)) {
    const link = element("a", "", "");
    link.href = "#" + edge.id;
    link.append(element("small", "", edge.label),element("b", "", projects.get(edge.id).title + " ↗"));
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.replaceState(history.state, "", link.hash);
      displayProject();
    });
    related.append(link);
  }
  detail.append(related);
}
function syncProject(id) {
  select(id);
  showRelated(id);
}
detail.addEventListener("projectchange", event => syncProject(event.detail));

// 전체 지도는 가까운 주제를 이웃으로 두고, 좁은 화면에서는 행과 열을 바꾼다.
const layout = [
  ["mh","synth","founder-map","daymap","wave"],
  ["gc","kw","steam","jeju"],
  ["modu","plan-lint","law","oda","dalbit"]
];
const edges = graph.querySelector(".edges");
const mapDescription = overview.querySelector(".map-description");
function lightPaths(id) {
  const adjacent = neighbors.get(id);
  graphNodes.forEach((button,key) => {
    button.classList.toggle("path-focus", id === key);
    button.classList.toggle("path-end", adjacent.some(edge => edge.id === key));
  });
  for (const edge of edges.children) {
    edge.classList.toggle("lit", edge.dataset.from === id || edge.dataset.to === id);
  }
  mapDescription.textContent = projects.get(id).title + "  ·  " + adjacent.map(edge => edge.label).join("  /  ");
}
function plot() {
  const positions = new Map();
  const narrow = mobileMap.matches;
  layout.forEach((row,i) => row.forEach((key,j) => {
    const x = 100 + (j+(5-row.length)/2) * 200;
    const y = (narrow ? 155 : 148) + i*(narrow ? 345 : 352);
    positions.set("p-"+key, narrow ? [y,x] : [x,y]);
  }));
  positions.forEach(([x,y],id) => {
    const button = graphNodes.get(id);
    button.style.left = x/10+"%";
    button.style.top = y/10+"%";
  });
  edges.replaceChildren();
  for (const [a,b] of links) {
    const [x1,y1] = positions.get("p-"+a);
    const [x2,y2] = positions.get("p-"+b);
    const dx = (x2-x1)*.1;
    const dy = (y2-y1)*.1;
    edges.append(svg("path", {"data-from":"p-"+a,"data-to":"p-"+b,
      d:"M"+x1+" "+y1+" Q"+((x1+x2)/2-dy)+" "+((y1+y2)/2+dx)+" "+x2+" "+y2}));
  }
  lightPaths(selected || sequence[0]);
}
for (const id of layout.flat().map(key => "p-"+key)) {
  const button = element("button","map-node","");
  button.type = "button";
  button.append(thumbnail(id), element("span","",projects.get(id).title));
  button.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") lightPaths(id);
  });
  button.addEventListener("focus", () => lightPaths(id));
  button.addEventListener("click", () => {
    select(id);
    feature.focus({preventScroll:true});
  });
  graphNodes.set(id,button);
  graph.append(button);
}
graph.addEventListener("pointerleave", () => lightPaths(selected));
function setOverview(show) {
  overview.hidden = !show;
  explorer.classList.toggle("all-visible", show);
  toggleMap.setAttribute("aria-pressed", String(show));
  toggleMap.querySelector("span").textContent = show ? "집중 보기" : "전체 연결망";
  if (show) lightPaths(selected);
  else route();
  if (!motion.matches) {
    (show ? graph : board).animate([{opacity:0,transform:"scale(.94)"},{opacity:1,transform:"none"}],
      {duration:360, easing:"ease-out"});
  }
}
toggleMap.addEventListener("click", () => setOverview(overview.hidden));
document.addEventListener("keydown", event => {
  if (!overview.hidden && !detail.open && event.key === "Escape") {
    setOverview(false);
    toggleMap.focus();
  }
});
mobileMap.addEventListener("change", plot);
plot();

explorer.hidden = false;
document.querySelector(".fallback").hidden = true;
if (detail.open) syncProject(location.hash.slice(1));
else select(sequence[0]);
new ResizeObserver(route).observe(board);
document.fonts.ready.then(route);
