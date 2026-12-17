# 편한 홈케어 · 편한케어 고객 문의 접수 페이지

부재중 전화 안내 문자에 넣어 보내는 모바일 문의·견적 접수 페이지입니다.
정적 페이지(GitHub Pages)이고, 제출 내용은 Google Forms(`편한 홈케어 · 편한케어 고객 문의 접수`)에 저장됩니다.

- 공개 주소: https://harumarurang.github.io/pyeonhan-inquiry/
- Google Form 관리: https://docs.google.com/forms/d/1DPE0e1nHIyFt84ZqXBtMkeiyHwHwoSAGk5qyOfFwv2I/edit
- 응답 확인: https://docs.google.com/forms/d/1DPE0e1nHIyFt84ZqXBtMkeiyHwHwoSAGk5qyOfFwv2I/edit#responses

## 구조

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 전체(HTML + CSS + JS 한 파일) |
| `assets/logo.png` | 편한 홈케어 로고 B (가로형) |
| `assets/og.png` | 문자·카카오톡 링크 미리보기 이미지(1200×630) |
| `assets/icon-*.png`, `favicon-*.png`, `apple-touch-icon.png` | 파비콘·홈화면 아이콘 |

## 다른 내용으로 바꿀 때

1. **연락처** — `index.html`에서 `010-6443-3034` / `tel:01064433034` 를 찾아 바꿉니다(성공 화면·하단 두 곳).
2. **문항** — Google Form에서 질문을 고치면 `entry.번호`가 바뀝니다.
   `https://docs.google.com/forms/d/e/<폼ID>/viewform` 페이지 소스의
   `FB_PUBLIC_LOAD_DATA_` 값에서 각 질문의 첫 숫자가 `entry.<숫자>`입니다.
   `index.html`의 `ENTRY` 객체와 폼 ID(`FORM_ACTION`)를 같이 고쳐야 합니다.
3. **문구·디자인** — `index.html`의 색상 변수(`:root`)와 문구를 직접 수정합니다.

## 전송 방식

`formResponse` 엔드포인트로 `fetch(..., {mode:'no-cors'})` POST 전송하고,
브라우저가 막으면 숨은 iframe POST로 대체합니다.
Google Forms는 응답을 파일로 저장하므로 이 저장소에는 아무 개인정보도 남지 않습니다.
