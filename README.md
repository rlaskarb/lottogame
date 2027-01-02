<div id="top"></div>

# 🎰 바로쓰는 로또 생성기 (Lotto Data Analysis)

**누적 당첨 데이터 통계 분석과 인터랙티브 유리 돔 추첨기를 결합한 스마트 로또 번호 추천 서비스**

## [👉 서비스 바로가기 (barolotto.com)](https://barolotto.com)

<img width="3840" height="5104" alt="screencapture-barolotto-2027-01-02-22_11_11" src="https://github.com/user-attachments/assets/f4421adb-35d6-4cc6-8683-dd34d65a1f95" />

---

## 📌 프로젝트 소개

- 단순 무작위 추출을 넘어 **역대 동행복권 누적 데이터를 분석한 4가지 전략(HOT · COLD · OVERDUE · RANDOM)** 으로 번호 조합을 제안하는 웹 애플리케이션입니다.
- 밝고 화사한 **소프트 라이트 UI/UX**, **3D 유리 돔 추첨기 애니메이션**, **PWA(Progressive Web App)** 를 적용해 모바일과 데스크톱 어디서든 앱처럼 가볍고 쾌적하게 이용할 수 있습니다.

**[핵심 가치]**
- **Data-Driven:** 최다·최소 출현 번호, 최근 10회 미출현 번호, 5색 번호대별 출현 비율 및 역대 평균 합계·홀짝 패턴을 한눈에 시각화합니다.
- **Interactive UX:** 유리 돔 추첨기 흔들기 연출, 번호대별 3D 입체 공, 20% 확률 레어 영상 모달, `LocalStorage` 기반 생성 기록 관리로 재미와 편의성을 동시에 잡았습니다.
- **Optimization:** 정적 JSON 데이터 구조와 SEO·HTTPS 적용으로 외부 API 지연 없이 즉각적인 렌더링과 검색 노출을 확보했습니다.

---

## 🛠 기술 스택 (Tech Stack)

**Front-end**  
<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
<img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">

**Data & Optimization**  
<img src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white">
<img src="https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white">

**Deployment & Tools**  
<img src="https://img.shields.io/badge/Cafe24-000000?style=for-the-badge&logo=linux&logoColor=white">
<img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white">

---

## ⚙️ 핵심 구현 기능

### 1️⃣ 인터랙티브 3D 유리 돔 추첨기 & 4가지 전략 추출
- CSS Keyframes와 랜덤 이동 벡터를 조합해 **유리 돔 내부 18개 공이 흔들리고 크랭크 핸들이 회전하는 추첨 연출**을 순수 HTML/CSS/JS로 구현했습니다.
- **메인 추첨 버튼** 클릭 시 4가지 전략 중 하나를 무작위로 선택해 추첨하며, 하단 4개 파스텔 버튼으로 원하는 전략(많이 나온 / 적게 나온 / 최근 10회 미출현 / 완전 랜덤)을 직접 선택할 수도 있습니다.
- 추첨 시 **20% 확률로 전략별 레어 영상 오버레이**가 재생되며, 생성된 6개 번호는 번호대별 3D 입체 공으로 순차 등장합니다.

### 2️⃣ 누적 통계 · 번호대별 비율 & 역대 패턴 시각화
- **정적 JSON(`lotto.json`) 구조**로 전환해 기존 외부 API 호출 시 발생하던 CORS 오류와 응답 지연을 제거했습니다.
- 최신 회차 당첨 번호, 총 누적 회차, 최다·최소 출현 번호 및 횟수는 물론 **5개 번호대(1~10, 11~20, 21~30, 31~40, 41~45)별 출현 비율 스택 바**와 **역대 평균 합계·홀짝 비율**을 자동 계산해 표시합니다.
- 하단에 **최근 10회차 당첨 결과**, **전략별 번호 리스트**, **1~45번 전체 출현 빈도 그리드**를 제공합니다.

### 3️⃣ 순수 JavaScript SPA & 로컬 생성 기록 관리
- 프레임워크 없이 **Vanilla JS**로 화면 전환(`실시간 당첨 정보 ↔ 나의 생성 기록`)과 상태 관리를 직접 구현했습니다.
- `LocalStorage`에 최근 생성 기록(최대 10건)을 저장하며, 상단 헤더 실시간 카운트 배지, 행 전체 클릭 체크박스 토글, **선택 삭제 · 전체 삭제** 및 레어 당첨 하이라이트를 지원합니다.

### 4️⃣ 소프트 라이트 반응형 UI & 서비스 운영 최적화
- 데스크톱·태블릿·모바일·폴더블폰까지 대응하는 **소프트 라이트 반응형 레이아웃**과 `Pretendard` + `tabular-nums` 숫자 정렬을 적용했습니다.
- `manifest.json` 기반 PWA 설치, `sitemap.xml`·Open Graph·구글/네이버 검색 인증, 통계 원리 가이드 및 정책 페이지(`about.html`, `privacy.html`), HTTPS 도메인(`barolotto.com`) 운영까지 완료했습니다.

---

## 📁 폴더 구조

```text
lottogame/
├── index.html          # 메인 화면 (유리 돔 추첨기 · 통계 · 빈도 차트 · 가이드)
├── manifest.json       # PWA 매니페스트
├── sitemap.xml         # 검색엔진 사이트맵
├── lotto-css/          # common.css, lottoSection.css, lotto.css, rare.css, guide.css
├── lotto-js/           # api.js (데이터 로드), logic.js (추출·기록), ui.js (추첨기·차트 렌더링)
├── lotto-html/         # about.html (서비스 소개), privacy.html (개인정보처리방침)
└── lotto-data/         # lotto.json (역대 당첨 데이터), 레어 영상(.mp4), 아이콘 에셋
```

[🔝 맨 위로 가기](#top)
