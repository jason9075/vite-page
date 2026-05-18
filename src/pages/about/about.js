import './about.css';

/** Animate skill tags in on scroll using IntersectionObserver. */
export function initAbout() {
  const tags = document.querySelectorAll('#about .tag');
  if (!tags.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('tag--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 },
  );

  tags.forEach((tag, i) => {
    tag.style.setProperty('--tag-delay', `${i * 40}ms`);
    observer.observe(tag);
  });
}
