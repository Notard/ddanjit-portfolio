const grid = document.querySelector("[data-project-grid]");
const count = document.querySelector("[data-project-count]");
const tagList = document.querySelector("[data-tag-list]");
const searchInput = document.querySelector("[data-search]");
const emptyState = document.querySelector("[data-empty]");

let activeTag = "all";

const tags = ["all", ...new Set(projects.map((project) => project.tag))];

function renderTags() {
  tagList.innerHTML = tags
    .map((tag) => {
      const label = tag === "all" ? "전체" : tag;
      return `<button class="tag-button${tag === activeTag ? " is-active" : ""}" type="button" data-tag="${tag}">${label}</button>`;
    })
    .join("");
}

function projectMatches(project, query) {
  const text = `${project.title} ${project.description} ${project.tag}`.toLowerCase();
  return text.includes(query.trim().toLowerCase());
}

function renderProjects() {
  const query = searchInput.value;
  const visibleProjects = projects.filter((project) => {
    const matchesTag = activeTag === "all" || project.tag === activeTag;
    return matchesTag && projectMatches(project, query);
  });

  count.textContent = `${visibleProjects.length}개의 딴짓`;
  emptyState.hidden = visibleProjects.length !== 0;

  grid.innerHTML = visibleProjects
    .map((project) => {
      return `
        <article class="project-card">
          <a class="preview-link" href="${project.href}" target="_blank" rel="noreferrer">
            <img src="${project.preview}" alt="${project.title} 미리보기" loading="lazy" onerror="this.closest('.preview-link').classList.add('is-missing-preview')">
          </a>
          <div class="card-body">
            <div class="card-meta">
              <span>${project.tag}</span>
            </div>
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            <a class="open-link" href="${project.href}" target="_blank" rel="noreferrer">
              열어 보기
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

tagList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tag]");
  if (!button) return;

  activeTag = button.dataset.tag;
  renderTags();
  renderProjects();
});

searchInput.addEventListener("input", renderProjects);

renderTags();
renderProjects();
