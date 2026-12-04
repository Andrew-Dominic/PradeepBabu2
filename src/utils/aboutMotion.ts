import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Use the existing signature canvas for Pradeep Babu's initials.
function drawInitials(canvas: HTMLCanvasElement) {
  canvas.width = 348;
  canvas.height = 186;
  const pen = canvas.getContext('2d');
  if (!pen) return;
  pen.scale(2, 2);
  pen.strokeStyle = '#ef5143';
  pen.lineWidth = 3;
  pen.lineCap = 'round';
  pen.lineJoin = 'round';
  pen.stroke(new Path2D(
    'M44 73 L69 15 M49 32 C93 -6 111 27 56 47 ' +
    'M84 69 L108 13 M91 25 C133 -5 143 21 101 37 ' +
    'C154 20 130 63 89 65 M26 78 Q92 56 151 54'
  ));
}

export function animateAbout(root: HTMLElement) {
  const select = gsap.utils.selector(root);
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    const hero = select('.styles_aboutHero_container__fHDqS')[0];
    const initials = hero.querySelector('canvas');
    if (initials) drawInitials(initials);
    if (!window.scrollY && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.timeline({ defaults: { ease: 'power3.inOut' } })
        .fromTo(hero, { '--p': '100%' }, { '--p': '0%', duration: 1.35 })
        .fromTo(select('.styles_aboutHero_titleMeasure__gHx31'),
          { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.25 }, 0.82)
        .fromTo(select('.styles_aboutHero_lottie__zvJv2'),
          { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.05 }, 1.45)
        .from(select('.styles_aboutHero_desc__pHhMb .lineChild'), {
          yPercent: 110, stagger: 0.09, duration: 0.9,
        }, 1.15)
        .from(select('.styles_aboutHero_scrolling__fgS6K'), { opacity: 0, duration: 0.5 }, 1.9);
    }

    for (const heading of select('.styles_missionSec_mainP___dOYO, .styles_experience_mainTitle__5RB_q')) {
      gsap.fromTo(heading.querySelectorAll('.word-mask'), { backgroundPositionX: '100%' }, {
        backgroundPositionX: '0%', stagger: 1, duration: 1, ease: 'none',
        scrollTrigger: { trigger: heading, start: 'top bottom', end: 'bottom center', scrub: true },
      });
    }
    for (const block of select('.styles_contentBlock__KIkmt, .styles_industries_heading__JTD6B')) {
      gsap.from(block.querySelectorAll('.lineChild'), {
        yPercent: 110, stagger: 0.06, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: block, start: 'top 85%', once: true },
      });
    }

    const titles = select('.styles_whoIAm_titles__hUWm5')[0];
    const bright = select('.styles_whoIAm_titles__one__nHOzp')[0];
    const dim = select('.styles_whoIAm_titles__two__wh_s1')[0];
    const words = select('.styles_titleAnimate__ATRQJ');
    const stripes = select('.js-svg');
    const graphic = select('.styles_whoIAm_containerSvg__K_7BW')[0];
    const spacer = select('.spacer_one')[0];
    const skew = gsap.quickTo([bright, dim], 'skewY', { duration: 0.55, ease: 'power3.out' });
    gsap.fromTo(bright, { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 -10% 0)', ease: 'none',
      scrollTrigger: {
        trigger: bright, start: 'top center', end: 'bottom center', scrub: true,
        onUpdate: self => {
          if (window.innerWidth < 1200) return;
          const tilt = gsap.utils.clamp(-4, 4, -self.getVelocity() / 1000);
          skew(0, tilt);
        },
      },
    });

    const strip = select('.styles_imageCarousel_inner__8_0XH')[0];
    gsap.fromTo(strip, { xPercent: 0 }, {
      x: () => Math.min(0, window.innerWidth - strip.scrollWidth), ease: 'none',
      scrollTrigger: {
        trigger: strip.parentElement, start: 'top bottom', end: 'bottom top',
        scrub: 0.65, invalidateOnRefresh: true,
      },
    });
    const gallery = select('.js-marquee-container')[0];
    // Discard the transform captured mid-scroll in the archived template.
    gsap.set(gallery, { x: 0, xPercent: -20 });
    const slide = gsap.to(gallery, {
      xPercent: -2, ease: 'none',
      scrollTrigger: { trigger: gallery, start: 'top bottom', end: 'bottom center', scrub: true },
    });

    media.add('(min-width: 1200px)', () => {
      const sizeSpacer = () => {
        spacer.style.height = Math.max(0, titles.scrollHeight - stripes[1].offsetHeight / 2 + 42) + 'px';
      };
      sizeSpacer();
      ScrollTrigger.addEventListener('refreshInit', sizeSpacer);
      gsap.fromTo(stripes, { x: 0, xPercent: (i: number) => i === 1 ? -120 : 120 }, {
        xPercent: 0, ease: 'none',
        scrollTrigger: {
          trigger: graphic, start: () => 'top-=' + parseFloat(getComputedStyle(graphic.closest('section')!).paddingTop) + ' bottom',
          end: 'center center', scrub: true,
        },
      });
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: graphic, pin: true, pinSpacing: false, start: 'center center',
          end: () => '+=' + titles.scrollHeight, scrub: true, invalidateOnRefresh: true,
        },
      }).to(stripes[0].firstElementChild, { yPercent: 100 })
        .to(stripes[2].firstElementChild, { yPercent: -100 }, 0)
        .to(stripes[1], { scale: 0.05 });

      const zoom = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: titles, pin: true, pinSpacing: false, start: 'bottom center-=50',
          endTrigger: select('.styles_spacerTwo__ok6rP')[0], end: 'bottom center',
          scrub: true, invalidateOnRefresh: true,
          onUpdate: self => titles.classList.toggle('is-zooming', self.progress > 0),
        },
      });
      zoom.to(words[words.length - 1], { scale: 120 })
        .to(words.slice(0, -1), { y: () => -window.innerHeight }, 0);

      const source = select('[data-flip-element="target"]')[0];
      const frame = source.parentElement!;
      const destination = select('.styles_achievements_bigImage__bmtNF')[0];
      const cover = destination.firstElementChild;
      const angle = 5 * Math.PI / 180;
      // Convert the centre-to-centre movement into the tilted gallery's coordinates.
      const fitPhoto = (self: ScrollTrigger) => {
        const p = self.progress;
        const from = frame.getBoundingClientRect();
        const to = destination.getBoundingClientRect();
        const dx = to.left + to.width / 2 - from.left - from.width / 2;
        const dy = to.top + to.height / 2 - from.top - from.height / 2;
        const dw = to.width - frame.offsetWidth;
        const dh = to.height - frame.offsetHeight;
        gsap.set(source, {
          width: frame.offsetWidth + dw * p, height: frame.offsetHeight + dh * p,
          x: (dx * Math.cos(angle) - dy * Math.sin(angle) - dw / 2) * p,
          y: (dx * Math.sin(angle) + dy * Math.cos(angle) - dh / 2) * p,
          rotation: 5 * p, autoAlpha: p === 1 ? 0 : 1,
        });
        gsap.set(cover, { autoAlpha: p === 1 ? 1 : 0 });
      };
      ScrollTrigger.create({
        trigger: frame, start: () => slide.scrollTrigger!.end, endTrigger: destination,
        end: 'top top', onUpdate: fitPhoto, onRefresh: fitPhoto,
      });
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', sizeSpacer);
        spacer.style.height = '';
        titles.classList.remove('is-zooming');
        gsap.set([source, cover], { clearProps: 'width,height,transform,opacity,visibility' });
      };
    });
  }, root);
  let mounted = true;
  document.fonts.ready.then(() => {
    if (mounted) ScrollTrigger.refresh();
  });
  return () => {
    mounted = false;
    media.revert();
    context.revert();
  };
}
