{
const SIDO = ["서울특별시","부산광역시","대구광역시","인천광역시","광주광역시","대전광역시","울산광역시","세종특별자치시","경기도","강원특별자치도","충청북도","충청남도","전북특별자치도","전라남도","경상북도","경상남도"];
const NAT_SLOPE = 0.51;   // 전국 평균 연간 증가(%p/년)

const GRADE = {
  1: { name: "1등급 최우선", col: "var(--g1)", txt: "이미 전국 상위 25%이고, 기대보다 꾸준히 높거나 전국보다 빠르게 늘고 있습니다. 가장 먼저 지원해야 할 지역입니다." },
  2: { name: "2등급 우선",   col: "var(--g2)", txt: "전국 상위 25%이지만 지역 특성으로 설명되는 수준이고, 증가 속도도 전국과 비슷합니다. 기존 돌봄 체계를 탄탄히 유지하는 것이 핵심입니다." },
  3: { name: "3등급 주의",   col: "var(--g3)", txt: "아직 상위 25%는 아니지만 특성상 높아질 수 있거나, 기대 초과와 빠른 증가가 함께 나타납니다. 예방 중심으로 지켜봐야 할 지역입니다." },
  4: { name: "4등급 관찰",   col: "var(--g4)", txt: "전국 중간 수준입니다. 위험이 낮다기보다 평균권이라는 뜻이며, 정기적으로 추이를 살피면 됩니다." }
};
const TYPE = {
  "구조적 고위험":     { map: "구조적 고위험", col: "var(--q1)", rule: "실제·기대 모두 상위 25%", txt: "실제 비율도 높고, 고령화·인구 감소 같은 지역 특성으로 봐도 높을 수밖에 없는 지역입니다. 원인이 구조적이라 돌봄 인력·시설 같은 기반을 꾸준히 확충하는 방식이 맞습니다." },
  "숨은 요인 고위험":   { map: "숨은 요인 고위험", col: "var(--q2)", rule: "실제만 상위 25%", txt: "지역 특성만 보면 이 정도로 높지 않아야 하는데 실제로는 높습니다. 모델 변수에 없는 요인(광역 단위 복지, 인구 이동 등)이 작용할 가능성이 커서 현장 원인 조사가 먼저 필요합니다." },
  "잠재 위험(선방)":   { map: "잠재 위험(선방)", col: "var(--q3)", rule: "기대만 상위 25%", txt: "특성상 높아질 수 있는 지역인데 실제로는 낮게 유지되고 있습니다. 잘 막고 있는 사례일 수 있어 무엇이 효과가 있었는지 살펴볼 가치가 있습니다." },
  "상승 경보":         { map: "상승 경보", col: "var(--q4)", rule: "평균권 + 지속 초과 + 상승 가속", txt: "현재 수준은 평균권이지만 9년 내내 기대보다 높고, 전국보다 빠르게 늘고 있습니다. 지금 수준만 보면 놓치기 쉬운 조기 경보 지역입니다." },
  "평균권-지속 초과":  { map: "평균권", col: "var(--g4)", rule: "평균권 + 지속 초과", txt: "수준은 평균권이지만 해마다 기대보다 꾸준히 높게 나타납니다. 신호가 하나뿐이라 관찰 대상으로 둡니다." },
  "평균권-상승 가속":  { map: "평균권", col: "var(--g4)", rule: "평균권 + 상승 가속", txt: "수준은 평균권이지만 전국보다 빠르게 늘고 있습니다. 신호가 하나뿐이라 관찰 대상으로 둡니다." },
  "평균권-안정":       { map: "평균권", col: "var(--g4)", rule: "두 신호 모두 없음", txt: "수준도 평균권이고, 기대 초과나 빠른 증가 신호도 없는 안정적인 지역입니다." }
};
const QMAP = { "구조적 고위험": "var(--q1)", "숨은 요인 고위험": "var(--q2)", "잠재 위험(선방)": "var(--q3)", "상승 경보": "var(--q4)", "평균권": "var(--g4)" };
const KM = {
  "농어촌 초고령형": { col: "var(--q1)", txt: "고령화율·노후주택 비율이 높고 인구 규모·재정자립도가 낮은 유형(82곳, 평균 26.7%)입니다. 방문 돌봄과 이동 지원처럼 생활 기반을 받쳐 주는 지원이 우선입니다." },
  "도시 저소득형":   { col: "var(--q2)", txt: "기초생활수급 비율이 특히 높은 유형(58곳, 평균 24.8%)입니다. 고령화 중심 지원만으로는 놓치기 쉬워 소득·주거 지원과 고립 예방을 함께 봐야 합니다." },
  "성장 전입형":     { col: "var(--q3)", txt: "전입이 많고 노후주택이 적으며 재정이 비교적 넉넉한 신흥 도시 유형(54곳, 평균 21.0%)입니다. 지금은 낮지만 앞으로의 고령화에 대비한 선제적 기반 마련이 맞습니다." },
  "고소득 대도시형": { col: "var(--q4)", txt: "연금 수급 비율이 낮고 재정 여건이 좋은 대도시 유형(33곳, 평균 19.8%)입니다. 경제적 지원보다 사회적 고립 예방과 민간 자원 연계가 효과적입니다." }
};
const MODES = {
  grade: { desc: "어디를 먼저 볼지 · 실제 수준과 지속 초과·상승 가속 신호로 나눈 4개 등급",
           key: d => GRADE[d.grade].name, fill: d => GRADE[d.grade].col,
           items: [1,2,3,4].map(g => [GRADE[g].name, GRADE[g].col]) },
  type:  { desc: "왜 높은지 · 실제 수준과 모델 기대치를 비교한 진단 유형",
           key: d => TYPE[d.type].map, fill: d => TYPE[d.type].col,
           items: Object.entries(QMAP) },
  km:    { desc: "어떻게 지원할지 · K-means(K=4)로 묶은 지역 유형",
           key: d => d.km, fill: d => KM[d.km].col,
           items: Object.entries(KM).map(([k, v]) => [k, v.col]) }
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = id => document.getElementById(id);
const keyOf = (a, b) => a + "|" + b;
const sign = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(1);

let DATA = new Map(), FEATS = [], mode = "grade", myKey = null, allKey = null, tab = "my";

function reveal(el) { el.classList.remove("reveal"); void el.offsetWidth; el.classList.add("reveal"); }
function setBg(grade) { document.body.dataset.grade = grade || 0; }

function card(d) {
  const g = GRADE[d.grade], t = TYPE[d.type], k = KM[d.km];
  return `
  <p class="res-name">${esc(d.sgg)}<small>${esc(d.sido)}</small></p>
  <div class="chips">
    <span class="chip"><i style="background:${g.col}"></i>${g.name}</span>
    <span class="chip"><i style="background:${t.col}"></i>${esc(d.type)}</span>
    <span class="chip"><i style="background:${k.col}"></i>${esc(d.km)}</span>
  </div>
  <div class="kpis">
    <div class="kpi"><b>${(d.p * 100).toFixed(1)}%</b><span>고위험 확률</span></div>
    <div class="kpi"><b>${d.grade}등급</b><span>${d.grade === 1 ? "최우선" : d.grade === 2 ? "우선" : d.grade === 3 ? "주의" : "관찰"}</span></div>
    <div class="kpi"><b>${sign(d.ex)}%p</b><span>기대 대비</span></div>
  </div>
  <div class="meter" aria-hidden="true"><i style="width:0;background:${g.col === "var(--g4)" ? "var(--mut)" : g.col}" data-w="${d.p * 100}"></i></div>
  <table class="mini">
    <tr><td>실제 독거노인 비율</td><td>${d.act.toFixed(1)}%</td></tr>
    <tr><td>모델 기대치</td><td>${d.exp.toFixed(1)}%</td></tr>
    <tr><td>9년 중 기대보다 높았던 해</td><td>${d.pos}년${d.persist ? " · 지속 초과" : ""}</td></tr>
    <tr><td>연간 증가 (전국 ${NAT_SLOPE}%p)</td><td>${d.slope.toFixed(2)}%p${d.accel ? " · 상승 가속" : ""}</td></tr>
  </table>
  <div class="desc">
    <p><b>${g.name}</b> ${g.txt}</p>
    <p><b>${esc(d.type)}</b> (${t.rule}) ${t.txt}</p>
    <p><b>${esc(d.km)}</b> ${k.txt}</p>
  </div>`;
}
function show(el, d) {
  el.innerHTML = card(d); reveal(el); setBg(d.grade);
  requestAnimationFrame(() => el.querySelectorAll(".meter i").forEach(i => i.style.width = i.dataset.w + "%"));
}

/* 지도: 크기가 바뀔 때만 다시 그리고, 색은 fill 전환으로 스르륵 바꾼다 */
function makeMap(el, onClick) {
  const m = { el, size: "", paths: [] };
  m.draw = () => {
    const W = el.clientWidth, H = el.clientHeight;
    if (!W || !H || !FEATS.length || m.size === W + "x" + H) return;
    m.size = W + "x" + H;
    // 본토는 크게 맞추고, 울릉도·독도는 오른쪽 위 상자에 따로 그린다
    const ui = FEATS.findIndex(f => f.properties.sgg === "울릉군");
    const main = FEATS.filter((f, i) => i !== ui);
    const proj = d3.geoMercator().fitExtent([[4, 4], [W * 0.84, H - 4]], { type: "FeatureCollection", features: main });
    const path = d3.geoPath(proj);
    const bw = Math.max(86, W * 0.26), bh = bw * 0.62, bx = W - bw - 4, by = 4;
    let inset = "";
    if (ui >= 0) {
      const f = FEATS[ui], pj = d3.geoMercator().fitExtent([[bx + 10, by + 18], [bx + bw - 10, by + bh - 10]], f), pa = d3.geoPath(pj);
      const [dx, dy] = pj([131.8667, 37.2417]), [ux, uy] = pj([130.86, 37.50]);
      inset = `<g class="inset"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="8"/>
        <path data-i="${ui}" d="${pa(f)}"/><circle data-i="${ui}" cx="${dx}" cy="${dy}" r="3.2"/>
        <text x="${ux}" y="${uy + 20}" text-anchor="middle">울릉도</text><text x="${dx}" y="${dy + 16}" text-anchor="middle">독도</text></g>`;
    }
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="시군구 지도"><g>${FEATS.map((f, i) => i === ui ? "" :
      `<path data-i="${i}" d="${path(f)}"/>`).join("")}</g>${inset}</svg><div class="tip" hidden></div>`;
    m.paths = [...el.querySelectorAll("[data-i]")];
    const svg = el.querySelector("svg"), tip = el.querySelector(".tip");
    svg.addEventListener("click", e => {
      const p = e.target.closest("[data-i]"); if (p) onClick(FEATS[+p.dataset.i].properties);
    });
    // 마우스를 올리면 지역 이름이 커서 위에 뜨고, 벗어나면 사라진다
    svg.addEventListener("pointermove", e => {
      const p = e.target.closest("[data-i]");
      if (!p || e.pointerType === "touch") { tip.hidden = true; return; }
      const pr = FEATS[+p.dataset.i].properties, r = el.getBoundingClientRect();
      tip.textContent = (p.tagName === "circle" ? "독도 · " : "") + pr.sido + " " + pr.sgg;
      tip.hidden = false;
      tip.style.left = (e.clientX - r.left) + "px"; tip.style.top = (e.clientY - r.top) + "px";
    });
    svg.addEventListener("pointerleave", () => { tip.hidden = true; });
    m.paint && m.paint();
  };
  m.update = (fill, sel) => {
    m.paint = () => m.paths.forEach(p => {
      const pr = FEATS[+p.dataset.i].properties, k = keyOf(pr.sido, pr.sgg);
      p.style.fill = fill(DATA.get(k), k);
      p.classList.toggle("sel", k === sel);
      if (k === sel) p.parentNode.appendChild(p);
    });
    m.paint();
  };
  m.ro = new ResizeObserver(() => m.draw()); m.ro.observe(el);
  return m;
}
const myMap = makeMap($("myMap"), p => choose(p.sido, p.sgg));
const allMap = makeMap($("allMap"), p => {
  allKey = keyOf(p.sido, p.sgg); show($("allRes"), DATA.get(allKey)); paintAll();
});
const paintMy = () => myMap.update((d, k) => k === myKey ? GRADE[d.grade].col : `color-mix(in srgb, ${GRADE[d.grade].col} 55%, transparent)`, myKey);
const paintAll = () => allMap.update(d => MODES[mode].fill(d), allKey);

/* 내 지역 */
const sidoSel = $("sido"), sggSel = $("sgg");
sidoSel.insertAdjacentHTML("beforeend", SIDO.map(s => `<option value="${s}">${s}</option>`).join(""));
function fillSgg(s) {
  const list = [...DATA.values()].filter(d => d.sido === s).map(d => d.sgg).sort((a, b) => a.localeCompare(b, "ko"));
  sggSel.innerHTML = `<option value="">시군구 선택</option>` + list.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join("");
  sggSel.disabled = !s;
}
function choose(s, n) {
  if (sidoSel.value !== s) { sidoSel.value = s; fillSgg(s); }
  sggSel.value = n; myKey = keyOf(s, n);
  show($("myRes"), DATA.get(myKey)); paintMy();
}
sidoSel.addEventListener("change", () => {
  fillSgg(sidoSel.value); myKey = null; setBg(0);
  $("myRes").innerHTML = `<p class="empty">${sidoSel.value ? "시군구를 고르세요." : "시도와 시군구를 고르면<br>위험확률, 등급, 유형이 나타납니다."}</p>`;
  reveal($("myRes")); paintMy();
});
sggSel.addEventListener("change", () => { if (sggSel.value) choose(sidoSel.value, sggSel.value); });

/* 전체 */
function setMode(m) {
  mode = m;
  document.querySelectorAll(".mtab").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === m));
  const M = MODES[m], cnt = {};
  DATA.forEach(d => { const k = M.key(d); cnt[k] = (cnt[k] || 0) + 1; });
  $("mDesc").textContent = M.desc;
  $("legend").innerHTML = M.items.map(([k, c]) => `<span><i style="background:${c}"></i>${esc(k)} ${cnt[k] || 0}</span>`).join("");
  $("allCnt").innerHTML = `<div class="cnt">${M.items.map(([k, c]) => `<div><span><i style="background:${c}"></i>${esc(k)}</span><b>${cnt[k] || 0}곳</b></div>`).join("")}</div>`;
  reveal($("mDesc")); reveal($("legend")); reveal($("allCnt"));
  paintAll();
}
$("mtabs").addEventListener("click", e => { const b = e.target.closest(".mtab"); if (b && b.dataset.m !== mode) setMode(b.dataset.m); });

/* 탭 전환 */
function setTab(t) {
  if (t === tab) return; tab = t;
  document.querySelectorAll(".tab").forEach(x => x.setAttribute("aria-selected", x.dataset.p === t));
  $("p-my").hidden = t !== "my"; $("p-all").hidden = t !== "all";
  reveal($("p-" + t));
  const k = t === "my" ? myKey : allKey; setBg(k ? DATA.get(k).grade : 0);
  (t === "my" ? myMap : allMap).draw();
}
document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => setTab(b.dataset.p)));

Promise.all([fetch("data/diagnosis_2024.json").then(r => r.json()), fetch("data/sigungu_2024.geojson").then(r => r.json())])
  .then(([rows, geo]) => {
    rows.forEach(d => DATA.set(keyOf(d.sido, d.sgg), d));
    FEATS = geo.features.filter(f => DATA.has(keyOf(f.properties.sido, f.properties.sgg)));
    myMap.draw(); allMap.draw(); paintMy(); setMode("grade");
    reveal($("p-my"));
  })
  .catch(() => { $("myMap").innerHTML = $("allMap").innerHTML = `<p class="empty">데이터를 불러오지 못했습니다. 로컬에서 열 때는 README의 실행 방법을 따라 주세요.</p>`; });
}
