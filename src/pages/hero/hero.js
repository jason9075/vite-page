import './hero.css';

const TITLES = [
  'Systems Engineer',
  'NixOS Enthusiast',
  'Functional Programmer',
  'Open Source Contributor',
];

const CODE_SNIPPET = `<span class="cm">-- flake.nix</span>
<span class="kw">let</span>
  pkgs = <span class="fn">nixpkgs.legacyPackages</span>.\${system};
  env = pkgs.<span class="fn">mkShell</span> {
    buildInputs = [
      pkgs.nodejs_22
      pkgs.bun
      pkgs.just
    ];
  };
<span class="kw">in</span> {
  devShells.<span class="fn">default</span> = env;
  <span class="cm">-- 🚀 nix develop</span>
}`;

/** Typewriter effect cycling through TITLES. */
function runTypewriter(el) {
  let titleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  const tick = () => {
    const current = TITLES[titleIdx];

    if (deleting) {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        titleIdx = (titleIdx + 1) % TITLES.length;
        setTimeout(tick, 400);
        return;
      }
    } else {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    }

    setTimeout(tick, deleting ? 60 : 90);
  };

  setTimeout(tick, 600);
}

export function initHero() {
  const titleText = document.querySelector('.hero__title-text');
  const codeEl = document.getElementById('hero-code');

  if (titleText) runTypewriter(titleText);
  if (codeEl) codeEl.innerHTML = CODE_SNIPPET;
}
