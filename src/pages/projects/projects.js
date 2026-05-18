import './projects.css';

/** @type {Array<{icon: string, name: string, desc: string, tags: string[], github?: string, demo?: string}>} */
const PROJECTS = [
  {
    icon: '🔧',
    name: 'nix-dev-templates',
    desc: 'Opinionated Nix flake templates for Go, Rust, and Node.js — batteries included with direnv, just, and formatter hooks.',
    tags: ['Nix', 'Go', 'Rust', 'DevEx'],
    github: '#',
  },
  {
    icon: '⚡',
    name: 'vite-page',
    desc: 'This portfolio site — demonstrates HTML fragment assembly via a custom Vite plugin, auto-deployed to GitHub Pages.',
    tags: ['Vite', 'GitHub Actions', 'CSS'],
    github: '#',
    demo: '#',
  },
  {
    icon: '🗄️',
    name: 'pg-stream',
    desc: 'Zero-dependency PostgreSQL logical replication listener for Go. Streams row-level changes as typed events.',
    tags: ['Go', 'PostgreSQL', 'CDC'],
    github: '#',
  },
  {
    icon: '🦀',
    name: 'rustcask',
    desc: 'Bitcask-inspired log-structured key-value store implemented in Rust with async I/O and compaction support.',
    tags: ['Rust', 'Storage', 'async'],
    github: '#',
  },
  {
    icon: '🔍',
    name: 'lsp-toolkit',
    desc: 'Neovim Lua library for building context-aware code actions and diagnostics on top of the built-in LSP client.',
    tags: ['Lua', 'Neovim', 'LSP'],
    github: '#',
  },
  {
    icon: '📡',
    name: 'astra-gateway',
    desc: 'High-throughput API gateway with rate limiting, circuit breaker, and distributed tracing — deployed on NixOS clusters.',
    tags: ['Go', 'gRPC', 'Distributed'],
    github: '#',
  },
];

function renderCard(project, index) {
  const tagsHtml = project.tags
    .map((t) => `<li class="tag">${t}</li>`)
    .join('');

  const linksHtml = [
    project.github ? `<a href="${project.github}">↗ GitHub</a>` : '',
    project.demo   ? `<a href="${project.demo}">⬡ Demo</a>`   : '',
  ]
    .filter(Boolean)
    .join('');

  const card = document.createElement('article');
  card.className = 'project-card';
  card.style.setProperty('--card-delay', `${index * 80}ms`);
  card.innerHTML = `
    <div class="project-card__header">
      <span class="project-card__icon" aria-hidden="true">${project.icon}</span>
      <h3 class="project-card__name">${project.name}</h3>
    </div>
    <p class="project-card__desc">${project.desc}</p>
    <ul class="project-card__tags">${tagsHtml}</ul>
    <div class="project-card__links">${linksHtml}</div>
  `;
  return card;
}

export function initProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  PROJECTS.forEach((p, i) => fragment.appendChild(renderCard(p, i)));
  grid.appendChild(fragment);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('project-card--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  grid.querySelectorAll('.project-card').forEach((card) => observer.observe(card));
}
