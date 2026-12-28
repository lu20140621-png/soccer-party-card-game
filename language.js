// The ordinary links work without JavaScript. Keep the reader's section on long pages.
const languageLink = document.querySelector('.ss-languages a');
const ruleSections = Array.from(document.querySelectorAll('main section[id]'));
if (languageLink && ruleSections.length) {
  const header = document.querySelector('.ss-heading');
  let lastJump;
  function copyAnchor() {
    lastJump = performance.now();
    languageLink.hash = location.hash;
  }
  function linkSection() {
    const top = header ? header.getBoundingClientRect().bottom : 0;
    const target = ruleSections.find(section => '#' + section.id === location.hash);
    // Smooth scrolling and the sticky menu can leave the preceding section in view.
    if (target) {
      const box = target.getBoundingClientRect();
      if (performance.now() - lastJump < 1200 || (box.top < window.innerHeight && box.bottom > top)) {
        languageLink.hash = location.hash;
        return;
      }
    }
    // If the reader scrolled away, use the last heading close to the top.
    const visible = ruleSections.slice().reverse().find(section => {
      const box = section.getBoundingClientRect();
      return box.top <= Math.max(top + 12, 170) && box.bottom > top;
    });
    languageLink.hash = visible ? visible.id : '';
  }
  copyAnchor();
  window.addEventListener('hashchange', copyAnchor);
  for (const event of ['pointerdown', 'focus', 'click', 'contextmenu']) {
    languageLink.addEventListener(event, linkSection);
  }
}
