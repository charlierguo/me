import {
  essays,
  focusAreas,
  nowItems,
  projects,
  site,
  timeline,
  writingPaths,
} from "./content.js";

const navItems = [
  { href: "/", label: "Home", page: "home" },
  { href: "/about/", label: "About", page: "about" },
  { href: "/work/", label: "Work", page: "work" },
  { href: "/writing/", label: "Writing", page: "writing" },
  { href: "/contact/", label: "Contact", page: "contact" },
];

const page = document.body.dataset.page;

function renderHeader() {
  const headerTarget = document.querySelector("[data-site-header]");
  if (!headerTarget) {
    return;
  }

  const navMarkup = navItems
    .map((item) => {
      const activeClass = item.page === page ? "nav-link active" : "nav-link";
      return `<a class="${activeClass}" href="${item.href}">${item.label}</a>`;
    })
    .join("");

  headerTarget.innerHTML = `
    <header class="site-header reveal">
      <div class="brand-lockup">
        <a class="brand-name" href="/">${site.name}</a>
        <p class="brand-tag">${site.intro}</p>
      </div>
      <nav class="site-nav" aria-label="Main navigation">
        ${navMarkup}
      </nav>
      <a class="substack-link" href="https://www.ignorance.ai/" target="_blank" rel="noreferrer">Substack</a>
    </header>
  `;
}

function renderFooter() {
  const footerTarget = document.querySelector("[data-site-footer]");
  if (!footerTarget) {
    return;
  }

  footerTarget.innerHTML = `
    <footer class="site-footer reveal">
      <div>
        <p class="footer-title">${site.name}</p>
        <p class="footer-copy">A home base for selected work, context, and the kind of conversations I want to have more of.</p>
      </div>
      <div class="footer-links">
        ${site.socials
          .map(
            (item) =>
              `<a href="${item.href}" target="_blank" rel="noreferrer">${item.label}</a>`
          )
          .join("")}
      </div>
    </footer>
  `;
}

function cardLinkMarkup(href, label) {
  return `<a class="text-link" href="${href}" target="_blank" rel="noreferrer">${label}</a>`;
}

function renderProjectCards(selector, items) {
  const target = document.querySelector(selector);
  if (!target) {
    return;
  }

  target.innerHTML = items
    .map(
      (item) => `
        <article class="project-card">
          <div class="meta-row">
            <span>${item.period}</span>
            <span>${item.role}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="card-summary">${item.summary}</p>
          <div class="detail-block">
            <p><strong>Why it mattered:</strong> ${item.why}</p>
            <p><strong>What it taught me:</strong> ${item.learned}</p>
          </div>
          ${item.href ? cardLinkMarkup(item.href, item.linkLabel || "Learn more") : ""}
        </article>
      `
    )
    .join("");
}

function renderEssayCards(selector, items) {
  const target = document.querySelector(selector);
  if (!target) {
    return;
  }

  target.innerHTML = items
    .map(
      (item) => `
        <article class="essay-card">
          <p class="card-tag">${item.theme}</p>
          <h3>${item.title}</h3>
          <p class="card-summary">${item.blurb}</p>
          <p class="card-why">${item.why}</p>
          ${cardLinkMarkup(item.href, "Read essay")}
        </article>
      `
    )
    .join("");
}

function renderFocusList() {
  const target = document.querySelector("[data-focus-list]");
  if (!target) {
    return;
  }

  target.innerHTML = focusAreas
    .map(
      (item) => `
        <article class="focus-item">
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function renderNowList() {
  const target = document.querySelector("[data-now-list]");
  if (!target) {
    return;
  }

  target.innerHTML = nowItems
    .map(
      (item) => `
        <article class="note-card">
          <p class="note-label">${item.title}</p>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function renderTimeline() {
  const target = document.querySelector("[data-timeline]");
  if (!target) {
    return;
  }

  target.innerHTML = timeline
    .map(
      (item) => `
        <article class="timeline-item">
          <div class="timeline-era">${item.era}</div>
          <div>
            <h3>${item.label}</h3>
            <p>${item.text}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderWritingPaths() {
  const target = document.querySelector("[data-writing-paths]");
  if (!target) {
    return;
  }

  target.innerHTML = writingPaths
    .map(
      (item) => `
        <article class="path-item">
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function renderContactLinks(selector = "[data-contact-links]") {
  const targetNodes = document.querySelectorAll(selector);
  if (!targetNodes.length) {
    return;
  }

  const markup = site.socials
    .map((item) => {
      const className = item.primary ? "button" : "button button-secondary";
      return `<a class="${className}" href="${item.href}" target="_blank" rel="noreferrer">${item.label}</a>`;
    })
    .join("");

  targetNodes.forEach((target) => {
    target.innerHTML = markup;
  });
}

function revealOnScroll() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  nodes.forEach((node) => observer.observe(node));
}

renderHeader();
renderFooter();
renderFocusList();
renderNowList();
renderProjectCards(
  "[data-featured-projects]",
  projects.filter((item) => item.featured)
);
renderProjectCards("[data-all-projects]", projects);
renderEssayCards("[data-featured-essays]", essays.slice(0, 4));
renderEssayCards("[data-all-essays]", essays);
renderTimeline();
renderWritingPaths();
renderContactLinks();
revealOnScroll();
