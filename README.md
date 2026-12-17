# 편한 홈케어 · 편한케어 고객 문의 접수 페이지 (운영 안내)

2026-12-17 배포. 부재중 전화 안내 문자에 넣어 보내는 모바일 문의·견적 접수 페이지.

## 공개 주소 (고객에게 보내는 주소)

```
https://harumarurang.github.io/pyeonhan-inquiry/
```

- GitHub Pages(이 저장소, Public, `main` 브랜치 루트)에서 서비스된다. 2026-12-17 켜고 확인함.
- 짧아서 부재중 자동문자(SMS 90바이트)에도 들어간다. 로그인 없이 열린다.
- 검색 노출을 막으려고 `index.html`에 `<meta name="robots" content="noindex, nofollow">`를 걸어 두었다.
- 2026-12-17 확인: HTTP 200, 로고·파비콘·og 이미지 로딩, 폼 제출 1건이 Google Form 7개 항목에 그대로 저장됨(테스트 응답은 삭제).

### 예전 주소 (Apps Script 웹앱, 그대로 살아 있음 — 백업용)

```
https://script.google.com/macros/s/AKfycbyUgc9_DcdxEPobCqH4KsB6jmZQ5QmJqJ01dmwuOYSQsqBYaaFq_PC30iA2-h07kDZz/exec
```

- 같은 페이지를 Apps Script로 띄우는 주소. GitHub Pages가 막힐 때 대신 보낼 수 있다.

## 구성 요소

| 무엇 | 어디 | ID |
| --- | --- | --- |
| 페이지 호스팅(본선) | GitHub Pages — 이 저장소 `main` / 루트 | `https://harumarurang.github.io/pyeonhan-inquiry/` |
| 웹앱(페이지 띄우기·전송) | script.google.com 프로젝트 `편한홈케어 문의접수 페이지` | `1b0Dat3dbAdta9XGCYYjPl4fvyPUvLu8SaNK6wVS-RSQsNT1wSSukIDhr` |
| 페이지 원본(HTML) | 내 드라이브 `편한홈케어_문의접수_page.html` | `1WDTUpzYmuqSF7Kcc5DPnUirlLLOMKWpI` |
| 응답이 쌓이는 곳 | Google Form `편한 홈케어 · 편한케어 고객 문의 접수` | `1DPE0e1nHIyFt84ZqXBtMkeiyHwHwoSAGk5qyOfFwv2I` |

작업 폴더(이 저장소) 파일:
- `index.html` — 페이지 원본(그대로 배포 가능한 정적 버전)
- `appsscript.html` — Apps Script용으로 로고·아이콘을 내장(data URI)으로 바꾼 판본. **드라이브에 올라간 것은 이 파일**
- `appsscript/Code.gs` — Apps Script 코드(doGet으로 드라이브 HTML을 읽어 표시, submitInquiry로 폼에 전송)
- `assets/` — 로고·파비콘·SNS 미리보기 이미지

## 동작 방식

1. 고객이 `/exec` 주소를 연다 → Apps Script `doGet()`이 드라이브의 `편한홈케어_문의접수_page.html`을 읽어 그대로 보여준다.
2. 고객이 "문의 남기기"를 누른다 → 페이지가 `google.script.run.submitInquiry(...)`를 호출한다.
3. 서버가 `UrlFetchApp`으로 Google Form의 `formResponse`에 POST → 응답이 폼에 저장된다.
4. 새 응답이 오면 harumarurang@gmail.com으로 **이메일 알림**이 온다(2026-12-17 켜 둠). 보내는 사람은 `Google Forms <forms-receipts-noreply@google.com>`, 제목은 `양식 편한 홈케어 · 편한케어 고객 문의 접수에 새로운 응답이 있습니다.` — 2026-12-17 17:54 테스트 응답으로 수신 확인(제출 후 약 30초).

폼 문항과 `entry.번호` 대응(바꾸면 아래 표와 `appsscript/Code.gs`, `index.html`의 `ENTRY`를 함께 고쳐야 함):

| 문항 | entry |
| --- | --- |
| 성함 / 업체명 | entry.247504756 |
| 연락처 | entry.1084788544 |
| 서비스 구분(라디오) | entry.895907356 |
| 지역 (동 단위) | entry.1247727417 |
| 기종·대수 / 평수 | entry.2012769902 |
| 희망 일정 | entry.602351238 |
| 기타 요청사항 | entry.1838760262 |

## 고칠 때

### 문구·디자인 바꾸기 (GitHub Pages — 이쪽이 본선)
1. `index.html`을 고친다(로고는 `assets/logo.png` 상대 경로 그대로).
2. 커밋해서 `main`에 push하면 Pages가 1분 안에 자동으로 다시 올린다.
   ```
   git add -A && git commit -m "문구 수정" && git push
   ```
3. 바꾼 주소에서 새로고침(캐시 10분, `cache-control: max-age=600`).

### 같은 내용을 Apps Script 판에도 반영하기(백업 주소용)
1. `appsscript.html`을 다시 만든다(로고 내장 치환 + og 메타 제거).
2. 드라이브 파일을 같은 ID로 덮어쓴다:
   ```
   gog drive upload work/pyeonhan-inquiry/appsscript.html \
     --replace 1WDTUpzYmuqSF7Kcc5DPnUirlLLOMKWpI
   ```
3. 새로고침하면 바로 반영된다(`doGet`이 요청마다 파일을 읽음).

### 코드(Code.gs)를 바꾸기
1. script.google.com 프로젝트를 연다 → Code.gs 수정 → 저장.
2. 배포 → **배포 관리** → 연필(수정) → 버전 "새 버전" → 배포.
   ⚠️ "새 배포"를 만들면 **주소가 새로 생기고 지금 주소는 그대로**다. 문자에 넣은 주소를 유지하려면 반드시 배포 관리를 수정한다.

### 응답 확인
- 폼 편집 화면의 `응답` 탭, 또는 `gog forms responses list 1DPE0e1nHIyFt84ZqXBtMkeiyHwHwoSAGk5qyOfFwv2I`
- 새 응답은 메일로도 온다(위 '동작 방식' 4번).
- 테스트 응답을 지우려면: 응답 탭 → `개별 응답 보기` → `응답 삭제`.(Forms API에는 응답 삭제 기능이 없어 화면에서 지워야 한다)
- 엑셀로 받으려면 응답 탭 → ⋮ → `응답 다운로드(.csv)` / `Sheets에 연결`

## 주의

- 드라이브의 `편한홈케어_문의접수_page.html`을 **지우거나 이름을 바꾸면 페이지가 깨진다**(ID로 찾기 때문). 휴지통으로 보내지 말 것.
- 이 웹앱은 사용자(harumarurang@gmail.com) 계정 권한으로 실행된다. 승인된 권한: 드라이브 파일 읽기, 외부 서비스 연결(UrlFetch). 프로젝트를 지우면 주소도 죽는다.
- 페이지 맨 위의 회색 띠("이 애플리케이션은 Google Apps Script 사용자가 만들었습니다")는 Google이 붙이는 것으로 없앨 수 없다.
- 짧은 주소(`*.github.io` 등)로 옮기려면 GitHub에 공개 저장소를 만들고 `index.html` + `assets/`만 올려 Pages를 켜면 된다. 페이지 자체는 그대로 쓸 수 있다(정적 호스팅에서는 `formResponse` 직접 전송 경로로 동작).
