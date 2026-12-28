// The ordinary links work without JavaScript. Keep the reader's section on long pages.
const languageLink = document.querySelector('.ss-languages a');
const ruleSections = Array.from(document.querySelectorAll('main section[id]'));
if (languageLink && ruleSections.length) {
  function linkSection() {
    const visible = ruleSections.find(section => {
      const box = section.getBoundingClientRect();
      return box.top <= 170 && box.bottom > 60;
    });
    languageLink.hash = visible ? visible.id : location.hash;
  }
  linkSection();
  for (const event of ['pointerdown', 'focus', 'click', 'contextmenu']) {
    languageLink.addEventListener(event, linkSection);
  }
}
