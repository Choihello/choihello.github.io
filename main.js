// ── 첫 화면 다이얼 ──
// 작품 화면을 큰 원 위에 둘러 세우고, 끌거나 화살표로 돌린다. 끝까지 가면 처음으로 이어진다.
// 장마다 --i(가운데에서 몇 장 떨어졌는지)를 적으면 styles.css가 그 각도로 돌려 놓는다.
(() => {
  const fan = document.getElementById("fan");
  const list = fan?.querySelector(".fan__list");
  const items = list ? [...list.querySelectorAll(".fan__item")] : [];
  if (items.length < 3) return;

  const N = items.length;
  const STEP_DEG = 6.6; // styles.css의 --step
  const R_PER_W = 7.5; // styles.css의 --r ÷ --w
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  let pos = 2; // 가운데 온 장의 번호(소수 가능). 처음에는 앞쪽 다섯 장이 보이게 세 번째 장을 가운데에 둔다
  let target = pos;
  let raf = 0;
  let lastFrame = 0;
  let centerIndex = -1;

  // i번 장이 가운데에서 몇 장 떨어졌는지. 반 바퀴를 넘으면 반대쪽으로 이어 붙인다.
  const offsetOf = (i) => ((((i - pos + N / 2) % N) + N) % N) - N / 2;
  // 한 장 넘기는 데 끌어야 하는 거리(px)
  const perItem = () => items[0].offsetWidth * R_PER_W * Math.sin((STEP_DEG * Math.PI) / 180);

  function render() {
    const edge = N / 2 - 0.4; // 이어 붙는 자리 가까이에서는 안 보이게
    let best = 0;
    let bestAbs = Infinity;
    items.forEach((el, i) => {
      const off = offsetOf(i);
      const abs = Math.abs(off);
      el.style.setProperty("--i", off.toFixed(4));
      el.style.setProperty("--z", String(40 - Math.round(abs * 4)));
      const o = Math.min(1, Math.max(0, (edge - abs) / 0.8));
      el.style.setProperty("--o", o.toFixed(3));
      el.style.pointerEvents = o < 0.5 ? "none" : "";
      if (abs < bestAbs) { bestAbs = abs; best = i; }
    });
    if (best !== centerIndex) {
      items[centerIndex]?.classList.remove("is-center");
      items[best].classList.add("is-center");
      centerIndex = best;
    }
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    const diff = target - pos;
    if (reduced.matches || Math.abs(diff) < 0.002) pos = target;
    else pos += diff * (1 - Math.exp(-dt * 9));
    render();
    if (pos !== target) raf = requestAnimationFrame(frame);
  }
  function run() {
    if (raf) return;
    lastFrame = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function goTo(next) {
    target = next;
    run();
  }

  // ── 끌기 ──
  let pointerId = null;
  let startX = 0;
  let startPos = 0;
  let dragged = false;
  let trail = []; // 놓을 때 속도를 재려고 남기는 최근 위치

  fan.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".fan__btn")) return;
    pointerId = e.pointerId;
    startX = e.clientX;
    startPos = pos;
    dragged = false;
    trail = [[performance.now(), e.clientX]];
  });
  fan.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    if (!dragged) {
      if (Math.abs(dx) < 6) return;
      dragged = true;
      fan.setPointerCapture(pointerId);
      fan.classList.add("is-dragging");
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    pos = startPos - dx / perItem();
    target = pos;
    trail.push([performance.now(), e.clientX]);
    if (trail.length > 6) trail.shift();
    render();
  });
  function endDrag(e) {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
    if (!dragged) return;
    fan.classList.remove("is-dragging");
    if (fan.hasPointerCapture?.(e.pointerId)) fan.releasePointerCapture(e.pointerId);
    // 놓는 순간의 속도만큼 더 돌고, 가장 가까운 장이 가운데에 서게 멈춘다.
    const [t0, x0] = trail[0];
    const [t1, x1] = trail[trail.length - 1];
    const fresh = performance.now() - t1 < 90 && t1 > t0;
    const velocity = fresh ? -((x1 - x0) / (t1 - t0)) * 1000 / perItem() : 0; // 장/초
    goTo(Math.round(pos + Math.max(-3, Math.min(3, velocity * 0.22))));
  }
  fan.addEventListener("pointerup", endDrag);
  fan.addEventListener("pointercancel", endDrag);

  // 끌다가 놓은 것은 누른 것으로 치지 않는다. 누르면 그 작품 소개(카드 전체)로 간다.
  fan.addEventListener("click", (e) => {
    const link = e.target.closest(".fan__link");
    if (!link) return;
    if (dragged) { e.preventDefault(); dragged = false; return; }
    const card = document.getElementById(link.hash.slice(1))?.closest("article");
    if (!card) return;
    e.preventDefault();
    card.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", link.hash);
  });
  fan.addEventListener("dragstart", (e) => e.preventDefault());

  // ── 화살표 버튼·글쇠·가로 휠 ──
  const stepBy = (n) => goTo(Math.round(target) + n);
  fan.querySelectorAll("[data-fan-step]").forEach((button) => {
    button.addEventListener("click", () => stepBy(Number(button.dataset.fanStep)));
  });
  fan.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { stepBy(-1); e.preventDefault(); }
    if (e.key === "ArrowRight") { stepBy(1); e.preventDefault(); }
  });
  // 탭으로 옮겨 간 장은 가운데로 데려온다.
  items.forEach((el, i) => {
    el.querySelector(".fan__link")?.addEventListener("focus", (e) => {
      if (e.target.matches(":focus-visible")) goTo(target + ((((i - target + N / 2) % N) + N) % N) - N / 2);
    });
  });
  let wheelTimer = 0;
  fan.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // 세로 스크롤은 그대로 둔다
    e.preventDefault();
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    pos += e.deltaX / perItem();
    target = pos;
    render();
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => goTo(Math.round(pos)), 140);
  }, { passive: false });

  // 처음 올라오는 순서: 가운데부터
  items.forEach((el, i) => el.style.setProperty("--d", String(Math.min(4, Math.abs(offsetOf(i))))));
  render();
  list.classList.add("is-rising");
  fan.classList.add("is-live");
})();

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
