# 하나씩 카운터

큰 숫자와 큰 버튼만 남긴 간단한 카운터 앱입니다. 버튼을 누르면 숫자가 1씩 올라가고, 값은 브라우저의 `localStorage`에 저장되어 다시 열어도 유지됩니다.

## 바로 실행

- `index.html`을 브라우저로 열면 바로 사용할 수 있습니다.
- PWA 설치와 오프라인 캐시는 로컬 파일이 아니라 웹 서버에 올렸을 때 동작합니다.

## 배포용 파일

`counter-button-app.zip`은 `index.html`이 압축 파일의 최상단에 오도록 묶은 업로드용 ZIP입니다. itch.io HTML5 업로드나 정적 웹 호스팅에 바로 쓸 수 있습니다.

## 파일 구성

- `index.html`: 앱 화면
- `styles.css`: 큰 숫자와 큰 버튼 스타일
- `app.js`: 카운터 저장과 버튼 동작
- `manifest.webmanifest`: PWA 메타데이터
- `sw.js`: 웹 서버 배포 시 오프라인 캐시
- `icon.svg`: 앱 아이콘
