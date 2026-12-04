import gsap from 'gsap';

export function playHeroIntro(
  hero: HTMLElement,
  portrait: HTMLImageElement,
  navigation: (HTMLElement | null)[],
) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const words = Array.from(hero.querySelectorAll<HTMLElement>('.js-mask'));
  const overlay = hero.querySelector<HTMLElement>('.styles_initIntroPlaceHolder__brYX0');
  const caption = overlay?.querySelector('p');
  const name = caption?.querySelector('span');
  const canvas = hero.querySelector('canvas');
  if (motion.matches || words.length !== 4 || !overlay || !caption || !name || !canvas) {
    return () => {};
  }

  const details = hero.querySelectorAll('.styles_heroSec_flex__sub__77caW, .styles_scrollToDiscover__P6dpT');
  const nav = navigation.filter((el): el is HTMLElement => el !== null);
  const context = gsap.context(() => {
    gsap.set([...words, ...details, ...nav, canvas], { opacity: 0 });
    // The second row normally clips its contents to the final title position.
    gsap.set('.styles_heroSec_flex__JU28_', { overflow: 'visible' });
    gsap.set(overlay.querySelectorAll('h2'), { visibility: 'hidden' });
    gsap.set(name, { yPercent: 110 });
  }, hero);

  const initialWidth = window.innerWidth;
  const mobile = initialWidth < 1200;
  const onResize = () => {
    if (!mobile || window.innerWidth !== initialWidth) finish();
  };
  let finished = false;
  let started = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(fallback);
    window.removeEventListener('scroll', skipOnScroll);
    window.removeEventListener('resize', onResize);
    motion.removeEventListener('change', finish);
    context.revert();
  };
  const skipOnScroll = () => {
    if (window.scrollY > 0) finish();
  };

  const start = () => {
    if (finished || started) return;
    started = true;
    window.clearTimeout(fallback);
    context.add(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: finish });
      const rows = words.map(word => word.getBoundingClientRect());
      const centre = window.innerWidth / 2;
      const captionBox = caption.getBoundingClientRect();
      const captionCentre = captionBox.top + captionBox.height / 2;
      const captionOrigin = Number(gsap.getProperty(caption, 'y')) - captionCentre;
      const beat = mobile ? 0.62 : 0.88;
      gsap.set(overlay, { opacity: 1 });
      gsap.set(caption, {
        x: `+=${centre - captionBox.left - captionBox.width / 2}`,
        y: captionOrigin + window.innerHeight / 2,
        whiteSpace: 'nowrap',
      });
      timeline.to(name, { yPercent: 0, duration: 0.75, ease: 'power3.out' });

      // Measure the ink's position inside each full-width heading after fonts load.
      words.forEach((word, index) => {
        const range = document.createRange();
        range.selectNodeContents(word);
        const text = range.getBoundingClientRect();
        gsap.set(word, {
          transformOrigin: `${text.left + text.width / 2 - rows[index].left}px 50%`,
          x: centre - text.left - text.width / 2,
          y: window.innerHeight - rows[index].top,
          scale: 0.8,
          opacity: 1,
        });
      });

      // Each incoming word lifts the preceding rows by one measured line.
      words.forEach((_, index) => {
        const at = 0.72 + index * beat;
        const firstRow = words.length - 1 - index;
        timeline.to(words.slice(0, index + 1), {
          y: (i: number) => rows[firstRow + i].top - rows[i].top,
          scale: 1,
          duration: beat,
        }, at);
        const titleTop = rows[firstRow].top;
        timeline.to(caption, {
          y: captionOrigin + Math.min(window.innerHeight / 2, titleTop - captionBox.height),
          duration: beat,
        }, at);
      });

      const settle = 0.72 + words.length * beat + 0.24;
      timeline.to(name, { yPercent: -110, duration: 0.55 }, settle);
      const indent = rows[1].left - rows[0].left;
      timeline.to(words, { x: (i: number) => i === 1 && !mobile ? -indent : 0, duration: 1.15 }, settle);
      timeline.to(words[1], { x: 0, duration: 0.85 }, settle + 1.15);
      timeline.to(nav, { opacity: 1, duration: 0.8 }, settle + 0.5);
      timeline.to(details, { opacity: 1, duration: 0.8 }, settle + 1.4);
      timeline.fromTo(canvas, { y: '5vh', opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.5, ease: 'power2.out',
      }, settle + 1.15);
    });
  };

  const fallback = window.setTimeout(start, 1200);
  window.addEventListener('scroll', skipOnScroll, { passive: true });
  window.addEventListener('resize', onResize);
  motion.addEventListener('change', finish);
  Promise.allSettled([document.fonts.ready, portrait.decode()]).then(start);
  return finish;
}
