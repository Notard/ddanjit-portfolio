# 웹 딴짓 포트폴리오

작은 웹 결과물들을 카드 격자로 모아 보여주는 정적 포트폴리오입니다.

## 딴짓 추가/삭제

카드는 `projects.js`의 `projects` 배열에서 관리합니다.

- 추가: 배열에 객체 하나를 더 넣습니다.
- 삭제: 해당 객체를 지웁니다.
- 순서 변경: 객체 순서를 바꿉니다.
- 크게 보여 주기: 원하는 객체에 `featured: true`를 넣습니다.

```js
{
  title: "새 딴짓 제목",
  description: "한 줄 설명",
  href: "projects/28/new-project/index.html",
  preview: "assets/previews/28.png",
  tag: "tool",
  featured: true
}
```

## 배포 메모

이 폴더는 배포용으로 독립되어 있습니다. `projects/` 안에 각 딴짓의 HTML 파일이 함께 들어 있으므로, `ddanjit-portfolio` 폴더만 정적 사이트로 올리면 됩니다. GitHub Pages에서는 `main` 브랜치의 루트가 그대로 공개됩니다.
