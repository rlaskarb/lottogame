# 로또 데이터 분석(Lotto Data Analysis)

**누적 당첨 데이터 통계 분석과 최적화된 정적 JSON 데이터를 결합한 지능형 번호 추천 서비스**


##  [👉 서비스 바로가기 ](https://barolotto.com) 

<img width="3840" height="5104" alt="screencapture-barolotto-2027-01-02-22_11_11" src="https://github.com/user-attachments/assets/f4421adb-35d6-4cc6-8683-dd34d65a1f95" />






## 📌 프로젝트 소개

- 단순한 무작위 추출이 아닌, **누적 통계 데이터 기반의 4가지 분석 전략**을 제공하는 로또 번호 생성 서비스입니다.
- 눈의 피로를 줄이는 **다크 슬레이트 UI/UX**와 **PWA(Progressive Web App)**를 적용하여 모바일과 데스크톱 어디서든 앱 수준의 사용성을 제공합니다.

**[핵심 가치]**
- **Data-Driven:** 최다·최소 출현 및 최근 미출현 데이터를 분석해 전략적인 번호 조합을 제안합니다.
- **User Experience:** 통계 데이터와 추첨 결과를 직관적인 애니메이션, 모달, 로컬 기록 관리 기능으로 구현했습니다.
- **Optimization:** 정적 JSON 데이터 구조와 SEO·HTTPS 적용으로 빠른 렌더링 속도와 검색 접근성을 확보했습니다.

## 🛠 기술 스택 (Tech Stack)

**Front-end**
<img src="https://img.shields.io/badge/html5-E34F26?style=for-the-badge&logo=html5&logoColor=white"> <img src="https://img.shields.io/badge/css3-1572B6?style=for-the-badge&logo=css3&logoColor=white"> <img src="https://img.shields.io/badge/javascript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">

**Data & Optimization**
<img src="https://img.shields.io/badge/json-000000?style=for-the-badge&logo=json&logoColor=white"> <img src="https://img.shields.io/badge/pwa-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white">

**Deployment & Tools**
<img src="https://img.shields.io/badge/cafe24-000000?style=for-the-badge&logo=linux&logoColor=white"> <img src="https://img.shields.io/badge/git-F05032?style=for-the-badge&logo=git&logoColor=white">

## ⚙️ 핵심 구현 기능

**1️⃣ 데이터 구조 최적화 (JSON Static Data)**
- 초기 외부 API 호출 시 발생하던 **CORS 이슈와 느린 응답 속도**를 해결하기 위해 데이터 구조를 개선했습니다.
- 전체 로또 당첨 데이터를 **정적 JSON 파일로 변환하여 관리**함으로써 네트워크 대기 시간을 줄이고 즉각적인 렌더링 속도를 확보했습니다.

**2️⃣ 순수 JavaScript 기반 SPA & 로컬 기록 관리**
- 프레임워크 없이 **Vanilla JS**만으로 상태 관리, 화면 전환, `LocalStorage` 기반 **나의 생성 기록(선택 삭제·전체 삭제)** 기능을 구현했습니다.
- `document.createElement` 등 DOM API를 직접 활용해 동적 UI와 20% 확률의 레어 연출 모달을 구현했습니다.

**3️⃣ 다크모드 반응형 UI/UX 및 운영 최적화 (SEO & Deployment)**
- 모바일·폴더블폰·데스크톱 해상도에 대응하는 **다크 슬레이트 반응형 디자인**을 적용했습니다.
- `sitemap.xml`, Open Graph 태그, 이용 가이드 및 정책 페이지(`about.html`, `privacy.html`)를 구축하고 실제 도메인(`barolotto.com`)에 HTTPS를 적용했습니다.

[🔝 맨 위로 가기](#Top)




