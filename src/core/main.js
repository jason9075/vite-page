import './core.css';

import { initHero } from '../pages/hero/hero.js';
import { initAbout } from '../pages/about/about.js';
import { initProjects } from '../pages/projects/projects.js';

document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initAbout();
  initProjects();
});
