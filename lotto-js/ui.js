// js/ui.js - 화면 렌더링, 유리 돔 추첨기 및 UI 인터랙션 담당

// 0. 페이지 초기 로드 시 추첨기 공 생성 & 기록 개수 배지 세팅
document.addEventListener("DOMContentLoaded", function () {
  initLottoMachine();
  const saved = JSON.parse(localStorage.getItem("my_lotto_history") || "[]");
  updateHistoryCountBadge(saved.length);

  // 모달 바깥 배경 클릭 시 닫기
  const modal = document.getElementById("strategyModal");
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }
});

// 유리 돔 안에 18개의 알록달록한 3D 공 배치
function initLottoMachine() {
  const container = document.getElementById("domeBalls");
  if (!container) return;

  const sampleNums = [
    3, 7, 11, 14, 18, 22, 25, 29, 31, 35, 38, 41, 43, 45, 5, 19, 27, 42,
  ];
  const positions = [
    { left: 26, top: 118 },
    { left: 50, top: 126 },
    { left: 76, top: 128 },
    { left: 102, top: 124 },
    { left: 124, top: 114 },
    { left: 36, top: 96 },
    { left: 62, top: 102 },
    { left: 88, top: 100 },
    { left: 114, top: 94 },
    { left: 22, top: 78 },
    { left: 48, top: 76 },
    { left: 74, top: 74 },
    { left: 100, top: 76 },
    { left: 126, top: 78 },
    { left: 60, top: 54 },
    { left: 88, top: 52 },
    { left: 40, top: 58 },
    { left: 110, top: 56 },
  ];

  container.innerHTML = "";
  sampleNums.forEach((num, idx) => {
    const ball = document.createElement("span");
    const pos = positions[idx % positions.length];
    ball.className = `dome-ball ${getBallColorClass(num)}`;
    ball.textContent = num;
    ball.style.left = `${pos.left}px`;
    ball.style.top = `${pos.top}px`;
    ball.style.setProperty("--delay", `${(idx * 0.18).toFixed(2)}s`);
    container.appendChild(ball);
  });
}

// 추첨기 흔들기 시작
function startMachineShake() {
  const machine = document.getElementById("lottoMachine");
  if (!machine) return;

  // 매번 다르게 튀도록 각 공의 이동 벡터를 랜덤 지정
  machine.querySelectorAll(".dome-ball").forEach((ball) => {
    const r = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    ball.style.setProperty("--dx1", `${r(-45, 45)}px`);
    ball.style.setProperty("--dy1", `${r(-85, -25)}px`);
    ball.style.setProperty("--dx2", `${r(-50, 50)}px`);
    ball.style.setProperty("--dy2", `${r(-95, -15)}px`);
    ball.style.setProperty("--dx3", `${r(-40, 40)}px`);
    ball.style.setProperty("--dy3", `${r(-60, 15)}px`);
    ball.style.setProperty(
      "--shake-delay",
      `${(Math.random() * 0.15).toFixed(2)}s`,
    );
  });

  machine.classList.add("is-shaking");
}

// 추첨기 흔들기 정지
function stopMachineShake() {
  const machine = document.getElementById("lottoMachine");
  if (machine) {
    machine.classList.remove("is-shaking");
  }
}

// 상단 헤더의 생성 기록 카운트 배지 갱신
function updateHistoryCountBadge(count) {
  const badge = document.getElementById("headerHistoryCount");
  if (badge) {
    badge.textContent = count;
  }
}

// 1. 상단 통계 정보 업데이트 (회차 · 최다/최소 출현 횟수 포함)
// 1. 상단 통계 정보 업데이트 (회차 · 최다/최소 · 구간별 비율 & 평균 패턴)
function updateStatistics() {
  document.getElementById("totalDraws").textContent =
    `${lottoHistory.length.toLocaleString("ko-KR")}회`;

  if (Object.keys(numberFrequency).length > 0) {
    const frequencies = Object.entries(numberFrequency);
    const mostFrequent = frequencies.reduce((a, b) => (a[1] > b[1] ? a : b));
    const leastFrequent = frequencies.reduce((a, b) => (a[1] < b[1] ? a : b));

    document.getElementById("mostFrequent").textContent =
      `${mostFrequent[0]}번 (${mostFrequent[1]}회)`;
    document.getElementById("leastFrequent").textContent =
      `${leastFrequent[0]}번 (${leastFrequent[1]}회)`;
  }

  renderRangeStatistics();
}

// 1-2. 번호대(색상)별 누적 출현 비율 & 역대 평균 홀짝·합계 계산
function renderRangeStatistics() {
  const barTrack = document.getElementById("rangeBarTrack");
  const legend = document.getElementById("rangeLegend");
  const summaryEl = document.getElementById("patternSummary");
  if (!barTrack || !legend || !lottoHistory.length) return;

  const ranges = [
    { key: "10", label: "1~10", min: 1, max: 10, count: 0 },
    { key: "20", label: "11~20", min: 11, max: 20, count: 0 },
    { key: "30", label: "21~30", min: 21, max: 30, count: 0 },
    { key: "40", label: "31~40", min: 31, max: 40, count: 0 },
    { key: "50", label: "41~45", min: 41, max: 45, count: 0 },
  ];

  let totalBalls = 0;
  let oddCount = 0;
  let totalSum = 0;

  lottoHistory.forEach((draw) => {
    const mainNums = draw.slice(0, 6);
    mainNums.forEach((num) => {
      totalBalls += 1;
      totalSum += num;
      if (num % 2 === 1) oddCount += 1;

      const target = ranges.find((r) => num >= r.min && num <= r.max);
      if (target) target.count += 1;
    });
  });

  if (totalBalls === 0) return;

  // 평균 합계 & 홀짝 비율 배지 갱신
  const avgSum = Math.round(totalSum / lottoHistory.length);
  const oddPct = ((oddCount / totalBalls) * 100).toFixed(1);
  const evenPct = (100 - Number(oddPct)).toFixed(1);

  if (summaryEl) {
    summaryEl.textContent = `평균 합계 ${avgSum} · 홀 ${oddPct}% : 짝 ${evenPct}%`;
  }

  // 5색 막대 그래프 & 하단 퍼센트 범례 생성
  barTrack.innerHTML = ranges
    .map((r) => {
      const pct = ((r.count / totalBalls) * 100).toFixed(1);
      return `<div class="range-bar-seg seg-${r.key}" style="width:${pct}%" title="${r.label}번대: ${pct}% (${r.count.toLocaleString("ko-KR")}회)"></div>`;
    })
    .join("");

  legend.innerHTML = ranges
    .map((r) => {
      const pct = ((r.count / totalBalls) * 100).toFixed(1);
      return `
        <div class="range-legend-item">
          <span class="range-legend-top">
            <span class="range-dot dot-${r.key}"></span>${r.label}
          </span>
          <span class="range-percent">${pct}%</span>
        </div>
      `;
    })
    .join("");
}

// 2. 번호대별 색상 클래스 반환
function getBallColorClass(num) {
  if (num >= 1 && num <= 10) return "ball-10";
  if (num >= 11 && num <= 20) return "ball-20";
  if (num >= 21 && num <= 30) return "ball-30";
  if (num >= 31 && num <= 40) return "ball-40";
  if (num >= 41) return "ball-50";
  return "";
}

// 3. 로또 공 HTML 요소 생성
function createBallElement(num, frequencyText = "") {
  const ballColorClass = getBallColorClass(num);
  const item = document.createElement("div");
  item.className = frequencyText ? "frequency-item" : "latest-ball-item";

  const textHtml = frequencyText
    ? `<div class="frequency-text">${frequencyText}</div>`
    : "";

  item.innerHTML = `
    <div class="number-circle ${ballColorClass}">${num}</div>
    ${textHtml}
  `;
  return item;
}

// 4. 빈도 차트 그리기
function generateFrequencyChart() {
  const chartContainer = document.getElementById("frequencyChart");
  chartContainer.innerHTML = "";
  chartContainer.classList.add("simple-grid");

  for (let i = 1; i <= 45; i++) {
    const frequency = numberFrequency[i] || 0;
    const ball = createBallElement(i, `${frequency}회`);
    chartContainer.appendChild(ball);
  }
}

// 5. 고급 분석 결과 표시 (핫/콜드/오버듀)
function updateAdvancedAnalysis() {
  const containers = ["hotNumbers", "coldNumbers", "overdueNumbers"];

  containers.forEach((containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";
    const statsData = advancedStats[containerId];

    if (!statsData || statsData.length === 0) {
      container.innerHTML = '<span class="no-data">데이터 부족</span>';
      return;
    }

    statsData.forEach((num) => {
      const tag = document.createElement("span");
      const colorClass = getBallColorClass(num);
      tag.className = `number-circle ${colorClass}`;
      tag.textContent = num;
      container.appendChild(tag);
    });
  });
}

// 6. 메인 번호 표시 (번호별 입체 색상 적용 + 순차 팝 애니메이션)
function displayNumbers(numbers) {
  const balls = document.querySelectorAll(".lotto-ball");
  balls.forEach((ball, index) => {
    const num = numbers[index];
    ball.classList.remove(
      "ball-10",
      "ball-20",
      "ball-30",
      "ball-40",
      "ball-50",
    );
    ball.textContent = num || "?";

    if (num) {
      const colorClass = getBallColorClass(num);
      if (colorClass) ball.classList.add(colorClass);
    }

    ball.style.animation = "none";
    setTimeout(() => {
      ball.style.animation = "bounce 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
    }, index * 85);
  });
}

// 7. 최신 당첨 번호 그리기
function displayLatestDraw(data) {
  document.getElementById("drawRound").textContent =
    `제 ${data.drwNo}회 당첨 결과 (최근)`;

  const container = document.getElementById("latestNumbers");
  container.innerHTML = "";

  for (let i = 1; i <= 6; i++) {
    const num = data[`drwtNo${i}`];
    container.appendChild(createBallElement(num));
  }

  const bonusWrapper = document.createElement("div");
  bonusWrapper.className = "bonus-wrapper";
  bonusWrapper.innerHTML = '<span class="bonus-plus">+</span>';
  bonusWrapper.appendChild(createBallElement(data.bnusNo));
  container.appendChild(bonusWrapper);
}

// 8. 결과 모달 열기 / 닫기
function showResultModal(message, title = "✨ 황금 조합 분석 완료!") {
  const modal = document.getElementById("strategyModal");
  document.getElementById("modalTitle").innerHTML = title;
  document.getElementById("modalMessage").innerHTML = message;
  modal.style.display = "flex";
}

function closeModal() {
  const modal = document.getElementById("strategyModal");
  if (modal) {
    modal.style.display = "none";
  }
}

document.addEventListener("keydown", function (event) {
  const modal = document.getElementById("strategyModal");
  if (modal && modal.style.display === "flex") {
    if (event.key === "Enter" || event.key === "Escape") {
      closeModal();
    }
  }
});

// 9. 최근 10회차 리스트 그리기
function renderHistoryList() {
  const listContainer = document.getElementById("recentHistoryList");
  if (!listContainer) return;

  listContainer.innerHTML = "";
  const recent10 = lottoHistory.slice(0, 10);

  recent10.forEach((row, index) => {
    const roundNum = lottoHistory.length - index;

    const rowDiv = document.createElement("div");
    rowDiv.className = "history-row";

    const badge = document.createElement("span");
    badge.className = "round-badge";
    badge.innerText = `${roundNum}회`;

    const ballsDiv = document.createElement("div");
    ballsDiv.className = "ten-wrapper";

    for (let i = 0; i < 6; i++) {
      const num = row[i];
      const colorClass = getBallColorClass(num);
      ballsDiv.innerHTML += `<div class="number-circle ${colorClass} history-ball ten-ball">${num}</div>`;
    }

    ballsDiv.innerHTML += `<span class="plus-sign">+</span>`;

    const bonusNum = row[6];
    const bonusColor = getBallColorClass(bonusNum);
    ballsDiv.innerHTML += `<div class="number-circle ten-ball ${bonusColor}">${bonusNum}</div>`;

    rowDiv.appendChild(badge);
    rowDiv.appendChild(ballsDiv);
    listContainer.appendChild(rowDiv);
  });
}

/* ==========================================
   무한 새로고침 방지 (Anti-F5 Spam)
========================================== */
(function () {
  const LIMIT_TIME = 3000;
  const MAX_REFRESH = 5;

  let accessHistory = JSON.parse(
    localStorage.getItem("access_history") || "[]",
  );
  const now = Date.now();

  accessHistory = accessHistory.filter((time) => now - time < LIMIT_TIME);
  accessHistory.push(now);
  localStorage.setItem("access_history", JSON.stringify(accessHistory));

  if (accessHistory.length > MAX_REFRESH) {
    alert(
      "⚠️ 접속 요청이 너무 빠릅니다.\n서버 보호를 위해 잠시 후 다시 시도해주세요.",
    );

    document.body.innerHTML =
      '<div style="display:flex;justify-content:center;align-items:center;height:100vh;flex-direction:column;background:#f4f7fb;color:#0f172a;"><h1>🚫 접속 제한</h1><p style="margin-top:8px;color:#475569;">새로고침이 너무 빠릅니다. 10초 뒤에 다시 접속해주세요.</p></div>';

    setTimeout(() => {
      localStorage.removeItem("access_history");
      location.reload();
    }, 10000);
  }
})();
