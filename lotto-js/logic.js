// js/logic.js - 데이터 분석, 추첨기 제어 및 번호 생성 알고리즘 담당

let lottoHistory = [];
let numberFrequency = {};
let analysisComplete = false;
let currentStrategy = "random";

let advancedStats = {
  hotNumbers: [],
  coldNumbers: [],
  overdueNumbers: [],
};

const STRATEGY_LABELS = {
  hot: "🔥 많이 나온 번호 모드",
  cold: "❄️ 적게 나온 번호 모드",
  overdue: "⏰ 안 나온 번호 모드",
  random: "🍀 랜덤 번호 모드",
};

// 1. 과거 데이터 기본 분석 (빈도수 카운트)
function analyzeHistoricalData() {
  numberFrequency = {};

  lottoHistory.forEach((draw) => {
    const mainNumbers = draw.slice(0, 6);
    mainNumbers.forEach((num) => {
      numberFrequency[num] = (numberFrequency[num] || 0) + 1;
    });
  });

  analysisComplete = true;
}

// 2. 고급 통계 분석 (핫/콜드/오버듀 추출 + 정렬)
function performAdvancedAnalysis() {
  const allDraws = lottoHistory;
  const totalFrequency = {};

  allDraws.forEach((draw) => {
    draw.slice(0, 6).forEach((num) => {
      totalFrequency[num] = (totalFrequency[num] || 0) + 1;
    });
  });

  const sortedEntries = Object.entries(totalFrequency);

  advancedStats.hotNumbers = [...sortedEntries]
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return parseInt(a[0], 10) - parseInt(b[0], 10);
    })
    .slice(0, 15)
    .map((item) => parseInt(item[0], 10))
    .sort((a, b) => a - b);

  advancedStats.coldNumbers = [...sortedEntries]
    .sort((a, b) => {
      if (a[1] !== b[1]) return a[1] - b[1];
      return parseInt(a[0], 10) - parseInt(b[0], 10);
    })
    .slice(0, 15)
    .map((item) => parseInt(item[0], 10))
    .sort((a, b) => a - b);

  const recent10Draws = lottoHistory.slice(0, 10);
  const recentNumbers = new Set();

  recent10Draws.forEach((draw) => {
    draw.slice(0, 6).forEach((num) => recentNumbers.add(num));
  });

  advancedStats.overdueNumbers = [];
  for (let i = 1; i <= 45; i++) {
    if (!recentNumbers.has(i)) {
      advancedStats.overdueNumbers.push(i);
    }
  }
  advancedStats.overdueNumbers.sort((a, b) => a - b);
}

// 20% 확률 레어 데이터
const RARE_DATA = {
  hot: {
    file: "hot.mp4",
    color: "#dc2626",
    title: "🐦‍🔥 전설의 불꽃 감지!",
    desc: "뜨거운 당첨 기운이 폭발합니다!<br>거부할 수 없는 <span class='highlight'>대세의 흐름</span>이<br>당신을 1등으로 이끕니다.",
  },
  cold: {
    file: "cold.mp4",
    color: "#2563eb",
    title: "💎 심해의 보물 발견!",
    desc: "남들이 놓친 <span class='highlight'>알짜배기</span>를 찾아냈습니다.<br>바닥을 치고 올라오는 <span class='highlight'>강력한 반등</span>을 믿으세요!",
  },
  overdue: {
    file: "overdue.mp4",
    color: "#9333ea",
    title: "🌑 심연의 지배자 각성!",
    desc: "너무 오래 기다렸습니다.<br>어둠 속에 숨어있던 번호가<br><span class='highlight'>오늘 밤, 세상을 지배하러 올라옵니다!</span>",
  },
  random: {
    file: "random.mp4",
    color: "#d97706",
    title: "👑 행운의 여신 강림!!!",
    desc: "이것은 우연이 맞습니다! <span class='highlight'>우연</span>입니다.<br>20% 확률이 선택한 <span class='highlight'>행운의 조합</span>을 받아가세요!",
  },
};

// 현재 선택 전략 UI 갱신
function setActiveStrategy(type) {
  currentStrategy = type;

  document.querySelectorAll(".strategy-btn").forEach((btn) => {
    btn.classList.toggle("is-selected", btn.getAttribute("data-type") === type);
  });

  const labelEl = document.getElementById("selectedStrategyLabel");
  if (labelEl) {
    labelEl.textContent = STRATEGY_LABELS[type] || STRATEGY_LABELS.random;
  }
}

// [메인 컨트롤러] 전략 버튼 또는 메인 추첨 버튼 클릭 시 실행
function handleButtonClick(type) {
  setActiveStrategy(type);

  const allBtns = document.querySelectorAll("button");
  allBtns.forEach((btn) => (btn.disabled = true));

  // 유리 돔 추첨기 흔들기 시작!
  if (typeof startMachineShake === "function") {
    startMachineShake();
  }

  // 20% 확률 계산
  const luckyChance = Math.floor(Math.random() * 5) + 1;

  if (luckyChance === 1) {
    setTimeout(() => {
      if (typeof stopMachineShake === "function") stopMachineShake();
      playRareEffect(type);
    }, 550);
  } else {
    // 0.75초간 돔 안의 공들이 신나게 흔들린 뒤 결과 공 배출
    setTimeout(() => {
      if (typeof stopMachineShake === "function") stopMachineShake();
      generateStrategyNumbers(type, false);
      unlockButtons();
    }, 750);
  }
}

// 레어 영상 오버레이 재생
function playRareEffect(type) {
  const overlay = document.getElementById("rare-overlay");
  const video = document.getElementById("rare-video");
  const title = document.getElementById("rare-title");
  const desc = document.getElementById("rare-desc");

  const data = RARE_DATA[type];

  video.src = `./lotto-data/${data.file}`;
  title.innerHTML = data.title;
  desc.innerHTML = data.desc;
  title.style.color = data.color;

  overlay.classList.remove("hidden");
  title.classList.remove("appear-animate", "disappear-animate");
  desc.classList.remove("appear-animate", "disappear-animate");
  void title.offsetWidth;

  video.currentTime = 0;
  video.play().catch((e) => {
    console.log("자동재생 오류:", e);
    // 영상 재생 실패 시 안전하게 바로 결과 출력
    overlay.classList.add("hidden");
    generateStrategyNumbers(type, true);
    unlockButtons();
  });

  setTimeout(() => {
    title.classList.add("appear-animate");
    desc.classList.add("appear-animate");
  }, 500);

  video.onended = function () {
    setTimeout(() => {
      overlay.classList.add("fading-out");
      setTimeout(() => {
        overlay.classList.add("hidden");
        overlay.classList.remove("fading-out");
        overlay.style.opacity = "";

        generateStrategyNumbers(type, true);
        unlockButtons();
      }, 800);
    }, 1000);
  };
}

function unlockButtons() {
  const allBtns = document.querySelectorAll("button");
  allBtns.forEach((btn) => (btn.disabled = false));
}

// 3. 전략별 번호 생성
function generateStrategyNumbers(strategyType, isRare = false) {
  performAdvancedAnalysis();

  const numbers = [];
  let message = "";
  let title = "✨ 황금 조합 분석 완료!";

  switch (strategyType) {
    case "hot":
      numbers.push(...selectFromPool(advancedStats.hotNumbers, 2));
      numbers.push(...selectFromPool(getAllNumbers(), 4));
      message =
        "<strong style='color:#e11d48;'>1등 단골 번호 중 2개</strong>에<br><strong style='color:#059669;'>행운의 랜덤 번호 4개</strong>를 섞어 보았습니다 🍀";
      break;

    case "cold":
      numbers.push(...selectFromPool(advancedStats.coldNumbers, 2));
      numbers.push(...selectFromPool(getAllNumbers(), 4));
      message =
        "<strong style='color:#2563eb;'>저평가된 알짜 번호 중 2개</strong>에<br><strong style='color:#059669;'>행운의 랜덤 번호 4개</strong>를 섞어 보았습니다 🍀";
      break;

    case "overdue":
      numbers.push(...selectFromPool(advancedStats.overdueNumbers, 2));
      numbers.push(...selectFromPool(getAllNumbers(), 4));
      message =
        "<strong style='color:#d97706;'>최근 숨어있던 번호 중 2개</strong>에<br><strong style='color:#059669;'>행운의 랜덤 번호 4개</strong>를 섞어 보았습니다 🍀";
      break;

    case "random":
    default:
      numbers.push(...selectFromPool(getAllNumbers(), 6));
      message =
        "<strong style='color:#d97706;'>황금빛 기운이 감지되었습니다!</strong><br><strong style='color:#059669;'>행운의 랜덤 번호 6개</strong>를 소환했습니다 🍀";
      break;
  }

  const uniqueNumbers = [...new Set(numbers)];
  while (uniqueNumbers.length < 6) {
    const randomNum = Math.floor(Math.random() * 45) + 1;
    if (!uniqueNumbers.includes(randomNum)) {
      uniqueNumbers.push(randomNum);
    }
  }

  const finalNumbers = uniqueNumbers.slice(0, 6).sort((a, b) => a - b);

  if (isRare === true) {
    const rareData = RARE_DATA[strategyType];
    title = `<span style="color:${rareData.color}">${rareData.title}</span>`;
    message = rareData.desc;
  }

  displayNumbers(finalNumbers);
  saveToMyHistory(finalNumbers, strategyType, isRare);

  // 공이 트레이에 순차 착지한 직후 결과 모달 표시
  setTimeout(() => {
    showResultModal(message, title);
  }, 550);
}

function selectFromPool(pool, count) {
  const selected = [];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  for (let i = 0; i < Math.min(count, shuffled.length); i++) {
    selected.push(shuffled[i]);
  }
  return selected;
}

function getAllNumbers() {
  return Array.from({ length: 45 }, (_, i) => i + 1);
}

// 버튼 이벤트 연결
document.querySelectorAll(".strategy-btn").forEach((button) => {
  button.addEventListener("click", function () {
    const type = this.getAttribute("data-type");
    handleButtonClick(type);
  });
});

// 수정 후 (4가지 전략 중 무작위 1개 자동 선택 후 추첨)
const STRATEGY_TYPES = ["hot", "cold", "overdue", "random"];

const mainDrawBtn = document.getElementById("mainDrawBtn");
if (mainDrawBtn) {
  mainDrawBtn.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * STRATEGY_TYPES.length);
    const randomType = STRATEGY_TYPES[randomIndex];
    handleButtonClick(randomType);
  });
}

// 나의 생성 기록 저장
function saveToMyHistory(numbers, type, isRare) {
  let myHistory = JSON.parse(localStorage.getItem("my_lotto_history") || "[]");

  const strategyInfo = {
    hot: { name: "🔥 HOT", color: "#e11d48" },
    cold: { name: "❄️ COLD", color: "#2563eb" },
    overdue: { name: "⏰ 안나온", color: "#d97706" },
    random: { name: "🍀 랜덤", color: "#059669" },
  };

  let info = strategyInfo[type] || { name: "🍀 기타", color: "#64748b" };

  if (isRare) {
    const rareTitles = {
      hot: "🐦‍🔥 전설의 불꽃",
      cold: "💎 심해의 보물",
      overdue: "🌑 심연의 지배자",
      random: "👑 행운의 여신",
    };
    info = {
      ...info,
      name: rareTitles[type] || info.name,
    };
  }

  const newEntry = {
    id: Date.now(),
    numbers,
    typeName: info.name,
    typeColor: info.color,
    isRare,
    date: new Date().toLocaleTimeString(),
  };

  myHistory.unshift(newEntry);
  if (myHistory.length > 10) {
    myHistory = myHistory.slice(0, 10);
  }
  localStorage.setItem("my_lotto_history", JSON.stringify(myHistory));

  renderMyHistory();
  toggleStatsView("history");
}

// 나의 생성 기록 렌더링 (라이트 모드 스타일)
function renderMyHistory() {
  const listContainer = document.getElementById("myNumberList");
  const myHistory = JSON.parse(
    localStorage.getItem("my_lotto_history") || "[]",
  );

  if (typeof updateHistoryCountBadge === "function") {
    updateHistoryCountBadge(myHistory.length);
  }

  if (!listContainer) return;

  if (myHistory.length === 0) {
    listContainer.innerHTML =
      "<p style='text-align:center; color:#94a3b8; margin-top:40px; font-size:0.9rem;'>아직 생성된 기록이 없습니다.<br/>추첨기를 흔들어 첫 번호를 만들어보세요!</p>";
    return;
  }

  listContainer.innerHTML = "";

  myHistory.forEach((item) => {
    const row = document.createElement("div");
    row.className = "history-row";
    row.style.cursor = "pointer";

    // 레어 당첨 기록: 화사한 골드·라벤더 파스텔 하이라이트
    if (item.isRare) {
      row.style.background =
        "linear-gradient(135deg, #fffbeb 0%, #f5f3ff 100%)";
      row.style.border = "1.5px solid #c084fc";
      row.style.boxShadow = "0 4px 12px rgba(168, 85, 247, 0.12)";
    }

    let ballsHtml = "";
    item.numbers.forEach((num) => {
      const colorClass = getBallColorClass(num);
      ballsHtml += `<div class="number-circle ${colorClass} history-ball">${num}</div>`;
    });

    const safeTypeName =
      typeof item.typeName === "string" ? item.typeName : "🍀 기타";
    const spaceIndex = safeTypeName.indexOf(" ");
    let badgeEmoji = safeTypeName;
    let badgeText = "";

    if (spaceIndex !== -1) {
      badgeEmoji = safeTypeName.slice(0, spaceIndex);
      badgeText = safeTypeName.slice(spaceIndex + 1);
    }

    row.innerHTML = `
      <div style="display:flex; align-items:center;">
        <input type="checkbox" class="history-checkbox" value="${item.id}">
        <span class="strategy-badge" style="background:${item.typeColor}">
          <span class="badge-emoji">${badgeEmoji}</span>
          <span class="badge-text">${badgeText}</span>
        </span>
      </div>
      <div class="balls-wrapper">
        ${ballsHtml}
      </div>
    `;

    row.addEventListener("click", (e) => {
      const checkbox = row.querySelector(".history-checkbox");
      if (e.target.type !== "checkbox") {
        checkbox.checked = !checkbox.checked;
      }
      row.classList.toggle("selected", checkbox.checked);
    });

    listContainer.appendChild(row);
  });
}

function toggleStatsView(mode) {
  const defaultBox = document.getElementById("defaultStats");
  const historyBox = document.getElementById("myHistorySection");

  if (mode === "history") {
    renderMyHistory();
    defaultBox.style.display = "none";
    historyBox.style.display = "flex";
  } else {
    defaultBox.style.display = "flex";
    historyBox.style.display = "none";
  }
}

function openMyHistoryFromHeader() {
  toggleStatsView("history");
  const historyBox = document.getElementById("myHistorySection");
  if (historyBox) {
    historyBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function deleteSelectedItems() {
  const checkboxes = document.querySelectorAll(".history-checkbox:checked");
  if (checkboxes.length === 0) {
    alert("삭제할 항목을 선택해주세요.");
    return;
  }

  if (!confirm(`선택한 ${checkboxes.length}개 기록을 삭제하시겠습니까?`)) {
    return;
  }

  const idsToDelete = Array.from(checkboxes).map((cb) => Number(cb.value));
  let myHistory = JSON.parse(localStorage.getItem("my_lotto_history") || "[]");
  myHistory = myHistory.filter((item) => !idsToDelete.includes(item.id));

  localStorage.setItem("my_lotto_history", JSON.stringify(myHistory));
  renderMyHistory();
}

function deleteAllItems() {
  const myHistory = JSON.parse(
    localStorage.getItem("my_lotto_history") || "[]",
  );
  if (myHistory.length === 0) {
    alert("삭제할 기록이 없습니다!");
    return;
  }

  if (!confirm("저장된 기록을 전부 삭제하시겠습니까?")) {
    return;
  }

  localStorage.removeItem("my_lotto_history");
  renderMyHistory();
}
