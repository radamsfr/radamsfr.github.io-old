const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
function updateThemeLabel() {
  toggle.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
updateThemeLabel();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  updateThemeLabel();
});
for (const media of document.querySelectorAll('.project-media')) {
  const video = media.querySelector('video');
  if (!video) continue;
  const play = () => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {}); };
  const pause = () => { if (!media.matches(':hover, :focus')) video.pause(); };
  media.addEventListener('mouseenter', play);
  media.addEventListener('focus', play);
  media.addEventListener('mouseleave', pause);
  media.addEventListener('blur', pause);
}
