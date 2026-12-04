import { animateAbout } from './aboutMotion';
import { playHeroIntro } from './playHeroIntro';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import lottie from 'lottie-web';
import {
  RouteKey,
  computeArticleThemeVars,
  computeMenuThemeVars,
  interpolateParallaxVar,
} from './studioLogic';

gsap.registerPlugin(ScrollTrigger, Flip, SplitText);
gsap.ticker.lagSmoothing(0);

export interface HydrateCallbacks {
  onNavigate: (path: string) => void;
  onOpenContact: () => void;
  onOpenColophon: () => void;
  onOpenVideoHome: () => void;
  onOpenShowreel?: () => void;
  onOpenVideoServices?: () => void;
}

export function hydrateStudioPage(
  rootEl: HTMLElement,
  route: RouteKey,
  callbacks: HydrateCallbacks
): () => void {
  const cleanups: Array<() => void> = [];
  const ctx = gsap.context(() => {}, rootEl);
  const lenis = new Lenis({ lerp: 0.12, autoRaf: false });
  const tick = (time: number) => lenis.raf(time * 1000);
  const unsubscribeScroll = lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  cleanups.push(() => {
    gsap.ticker.remove(tick);
    unsubscribeScroll();
    lenis.destroy();
  });

  // Set html.isLoaded so pageLoader fades out
  document.documentElement.classList.add('isLoaded');

  const header = rootEl.querySelector<HTMLElement>('.styles_header__I7JDT');
  const wonLogo = rootEl.querySelector<HTMLElement>('.styles_wonLogo__7GLmk');
  const wonLogoWrapDiv = wonLogo?.parentElement || null;
  const changeThemeArticle = rootEl.querySelector<HTMLElement>('.styles_changeTheme__9S9qb');

  // Ensure header and top-left W logo are revealed
  header?.classList.add('styles_reavel__YbsXB');
  wonLogo?.classList.add('styles_isReavel__PsBfz');

  // Helper: Apply Menu/Header & Top-Left W Logo Theme Variables (exact module 77327)
  const applyMenuTheme = (menuTheme: string) => {
    const tokens = computeMenuThemeVars(menuTheme);
    const targets = [rootEl, header, wonLogo, wonLogoWrapDiv].filter(
      (t): t is HTMLElement => Boolean(t)
    );
    for (const target of targets) {
      if (tokens.peachCream) {
        target.style.setProperty('--peach-cream', tokens.peachCream);
      } else {
        target.style.removeProperty('--peach-cream');
      }
      if (tokens.bgNav) {
        target.style.setProperty('--bg-nav', tokens.bgNav);
      } else {
        target.style.removeProperty('--bg-nav');
      }
      if (tokens.lineCAlmostBlack) {
        target.style.setProperty('--line-c-almost-black', tokens.lineCAlmostBlack);
      } else {
        target.style.removeProperty('--line-c-almost-black');
      }
      if (tokens.darkGrey) {
        target.style.setProperty('--dark-grey', tokens.darkGrey);
      } else {
        target.style.removeProperty('--dark-grey');
      }
      if (tokens.cActiveNav) {
        target.style.setProperty('--c-activeNav', tokens.cActiveNav);
      } else {
        target.style.removeProperty('--c-activeNav');
      }
      if (tokens.cP) {
        target.style.setProperty('--c-p', tokens.cP);
      } else {
        target.style.removeProperty('--c-p');
      }
    }
  };

  // Helper: Apply Article Section Background & Accent Color Inversion (exact module 92304)
  const applyArticleTheme = (theme: string) => {
    if (!changeThemeArticle) return;
    const tokens = computeArticleThemeVars(theme);
    if (tokens.bg) {
      changeThemeArticle.style.setProperty('--bg', tokens.bg);
    } else {
      changeThemeArticle.style.removeProperty('--bg');
    }
    if (tokens.sunsetOrange) {
      changeThemeArticle.style.setProperty('--sunset-orange', tokens.sunsetOrange);
    } else {
      changeThemeArticle.style.removeProperty('--sunset-orange');
    }
    if (tokens.darkGrey) {
      changeThemeArticle.style.setProperty('--dark-grey', tokens.darkGrey);
    } else {
      changeThemeArticle.style.removeProperty('--dark-grey');
    }
  };

  // Initial route theme setup
  if (route === 'mentorship') {
    applyMenuTheme('warm-sand');
    applyArticleTheme('warm-sand');
  } else {
    applyMenuTheme('almost-black');
    applyArticleTheme('almost-black');
  }

  // Ensure all autoplay videos actually play when in view
  const allVideos = Array.from(rootEl.querySelectorAll<HTMLVideoElement>('video[autoplay]'));
  allVideos.forEach((vid) => {
    vid.muted = true;
    vid.playsInline = true;
    vid.play().catch(() => {});
  });

  // 1. Burger Menu Toggle
  const burger = rootEl.querySelector<HTMLElement>('.styles_burger__5IS8Z');
  const menu = rootEl.querySelector<HTMLElement>('.styles_menu__9VCB2');
  const menuVideo = menu?.querySelector<HTMLVideoElement>('video');
  const menuAnimatedSpans = menu
    ? Array.from(menu.querySelectorAll<HTMLElement>('.styles_animated__1Mab2'))
    : [];

  if (menu) {
    gsap.set(menu, { autoAlpha: 0 });
  }

  let isMenuOpen = false;
  const setMenuState = (open: boolean) => {
    isMenuOpen = open;
    if (!burger || !menu) return;
    if (open) {
      burger.classList.add('styles_menuOpen__yZ1VI');
      header?.classList.add('styles_hideScrollList__LduX8');
      gsap.to(menu, { autoAlpha: 1, duration: 0.6, ease: 'power3.out' });
      gsap.fromTo(
        menuAnimatedSpans,
        { y: '110%' },
        { y: '0%', stagger: 0.03, duration: 0.6, ease: 'power3.out' }
      );
      if (menuVideo) {
        menuVideo.muted = true;
        menuVideo.play().catch(() => {});
      }
    } else {
      burger.classList.remove('styles_menuOpen__yZ1VI');
      header?.classList.remove('styles_hideScrollList__LduX8');
      gsap.to(menuAnimatedSpans, { y: '110%', stagger: 0.03, duration: 0.5 });
      gsap.to(menu, {
        autoAlpha: 0,
        duration: 0.5,
        delay: 0.15,
        onComplete: () => {
          menuVideo?.pause();
        },
      });
    }
  };

  if (burger) {
    const onBurgerClick = () => setMenuState(!isMenuOpen);
    burger.addEventListener('click', onBurgerClick);
    cleanups.push(() => burger.removeEventListener('click', onBurgerClick));
  }

  // 2. Header "LET'S CONNECT" button
  const connectBtn = rootEl.querySelector<HTMLElement>('.styles_header_btn___W5Kh');
  if (connectBtn) {
    const onConnectClick = () => {
      callbacks.onOpenContact();
    };
    connectBtn.addEventListener('click', onConnectClick);
    cleanups.push(() => connectBtn.removeEventListener('click', onConnectClick));
  }

  // 3. Footer "Colophon" trigger & "LET'S HAVE A CHAT" contact trigger
  const typoBtns = Array.from(rootEl.querySelectorAll<HTMLElement>('.styles_typobutton__hfEUq'));
  for (const tb of typoBtns) {
    if (tb.textContent?.trim().toLowerCase() === 'site info' && tb.parentElement) {
      const parent = tb.parentElement;
      parent.style.cursor = 'pointer';
      const onColophonClick = (e: Event) => {
        e.preventDefault();
        callbacks.onOpenColophon();
      };
      parent.addEventListener('click', onColophonClick);
      cleanups.push(() => parent.removeEventListener('click', onColophonClick));
    }
  }

  // 4. Internal links & Anchor scroll links
  const allLinks = Array.from(rootEl.querySelectorAll<HTMLAnchorElement>('a[href]'));
  for (const link of allLinks) {
    const href = link.getAttribute('href') || '';
    if (href.startsWith('#')) {
      const onAnchorClick = (e: MouseEvent) => {
        e.preventDefault();
        const targetId = href.slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          const achievements = ScrollTrigger.getById('about-achievements');
          if (targetId === 'section-achievements' && achievements) {
            lenis.scrollTo(achievements.start);
            return;
          }
          const horizontalTrigger = homeHorizTl?.scrollTrigger;
          const horizontalInner = rootEl.querySelector<HTMLElement>('.styles_homeModule_inner__1LaNK');
          if (window.innerWidth >= 1200 && horizontalTrigger && horizontalInner?.contains(targetEl)) {
            const left = targetEl.getBoundingClientRect().left - horizontalInner.getBoundingClientRect().left;
            const travel = horizontalInner.scrollWidth - window.innerWidth;
            const progress = travel > 0 ? gsap.utils.clamp(0, 1, left / travel) : 0;
            lenis.scrollTo(horizontalTrigger.start + progress * (horizontalTrigger.end - horizontalTrigger.start));
          } else {
            lenis.scrollTo(targetEl);
          }
        }
      };
      link.addEventListener('click', onAnchorClick);
      cleanups.push(() => link.removeEventListener('click', onAnchorClick));
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      const onRouteClick = (e: MouseEvent) => {
        e.preventDefault();
        if (isMenuOpen) setMenuState(false);
        callbacks.onNavigate(href);
      };
      link.addEventListener('click', onRouteClick);
      cleanups.push(() => link.removeEventListener('click', onRouteClick));
    }
  }

  // 5. Global Hover Animations: ButtonLineArrow (module 98671) & TextUnderline (module 22552)
  const arrowBtns = Array.from(
    rootEl.querySelectorAll<HTMLElement>('.styles_buttonLineArrow__v1w33')
  );
  arrowBtns.forEach((btn) => {
    const onEnter = () => {
      gsap.to(btn, {
        '--translateXVal1': '120%',
        '--translateYVal1': '-120%',
        '--translateXVal2': '0%',
        '--translateYVal2': '0%',
        '--rotateVal': '45deg',
        duration: 0.45,
        ease: 'power3.out',
      });
    };
    const onLeave = () => {
      gsap.to(btn, {
        '--translateXVal1': '0%',
        '--translateYVal1': '0%',
        '--translateXVal2': '-120%',
        '--translateYVal2': '120%',
        '--rotateVal': '0deg',
        duration: 0.45,
        ease: 'power3.out',
      });
    };
    btn.addEventListener('mouseenter', onEnter);
    btn.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      btn.removeEventListener('mouseenter', onEnter);
      btn.removeEventListener('mouseleave', onLeave);
    });
  });

  const underlines = Array.from(
    rootEl.querySelectorAll<HTMLElement>('.styles_textUnderline__V2vlH')
  );
  underlines.forEach((u) => {
    const lines = u.querySelectorAll<HTMLElement>('.styles_textUnderline_line__CGk_L');
    if (lines.length === 2) {
      const onEnter = () => {
        gsap.to(lines[0], { xPercent: 100, duration: 0.4, ease: 'power2.out' });
        gsap.fromTo(
          lines[1],
          { xPercent: -100 },
          { xPercent: 0, duration: 0.4, delay: 0.08, ease: 'power2.out' }
        );
      };
      const onLeave = () => {
        gsap.set(lines[0], { xPercent: 0 });
        gsap.set(lines[1], { xPercent: -100 });
      };
      u.addEventListener('mouseenter', onEnter);
      u.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        u.removeEventListener('mouseenter', onEnter);
        u.removeEventListener('mouseleave', onLeave);
      });
    }
  });

  // 6. Accordions (Services Testimonials, Mentorship FAQ, About Recognition Mobile)
  const accordionRoots = Array.from(
    rootEl.querySelectorAll<HTMLElement>(
      '.styles_accordionRoot__2mPrN, .styles_accordionRoot__3ojVv'
    )
  );
  for (const accRoot of accordionRoots) {
    const items = Array.from(
      accRoot.querySelectorAll<HTMLElement>(
        '.styles_accordionItem__vTBns, .styles_accordionItem__mUVo9'
      )
    );
    items.forEach((item) => {
      const btn = item.querySelector<HTMLButtonElement>('button');
      const content = item.querySelector<HTMLElement>('[role="region"]');
      if (!btn || !content) return;

      const initOpen = item.getAttribute('data-state') === 'open';
      content.style.display = initOpen ? 'block' : 'none';
      content.style.overflow = 'hidden';

      const onToggle = () => {
        const currentlyOpen = item.getAttribute('data-state') === 'open';
        items.forEach((other) => {
          const otherBtn = other.querySelector<HTMLButtonElement>('button');
          const otherContent = other.querySelector<HTMLElement>('[role="region"]');
          other.setAttribute('data-state', 'closed');
          otherBtn?.setAttribute('data-state', 'closed');
          otherBtn?.setAttribute('aria-expanded', 'false');
          if (otherContent) {
            otherContent.setAttribute('data-state', 'closed');
            otherContent.style.display = 'none';
          }
        });
        if (!currentlyOpen) {
          item.setAttribute('data-state', 'open');
          btn.setAttribute('data-state', 'open');
          btn.setAttribute('aria-expanded', 'true');
          content.setAttribute('data-state', 'open');
          content.style.display = 'block';
          gsap.fromTo(
            content,
            { height: 0, opacity: 0 },
            { height: 'auto', opacity: 1, duration: 0.4, ease: 'power2.out' }
          );
        }
        ScrollTrigger.refresh();
      };
      btn.addEventListener('click', onToggle);
      cleanups.push(() => btn.removeEventListener('click', onToggle));
    });
  }

  // 7. Curtain Parallax Variables (--p-footer, --p-ex, --p-why, --p-belief — module 68304)
  const setGlobalParallaxVar = (prop: string, val: number) => {
    document.documentElement.style.setProperty(`--${prop}`, String(val));
    rootEl.style.setProperty(`--${prop}`, String(val));
  };
  setGlobalParallaxVar('p-footer', 0);
  setGlobalParallaxVar('p-ex', 0);
  setGlobalParallaxVar('p-why', 0);
  setGlobalParallaxVar('p-belief', 0);

  const wireCurtainParallax = (selector: string, prop: string, startVal: number) => {
    const targetSec = rootEl.querySelector<HTMLElement>(selector);
    if (!targetSec) return;
    const st = ScrollTrigger.create({
      trigger: targetSec,
      start: 'top bottom',
      end: 'top 25%',
      scrub: true,
      onUpdate: (self) => {
        const v = interpolateParallaxVar(startVal, self.progress);
        setGlobalParallaxVar(prop, v);
      },
      onLeave: () => setGlobalParallaxVar(prop, 0),
    });
    cleanups.push(() => st.kill());
  };

  wireCurtainParallax(route === 'about' ? '.style_footer__RiS87' : '.style_footer__d5d3f', 'p-footer', -500);
  if (route === 'services') {
    wireCurtainParallax('.styles_expertiseSectionWrap__4edLe', 'p-ex', -500);
    wireCurtainParallax('.styles_getinSection__dq5E8', 'p-why', -800);
    wireCurtainParallax('.styles_beliefSection__vbdv1', 'p-belief', -500);
  }

  // 8. Homepage portrait and opening titles
  if (route === 'home') {
    const introCanvas = rootEl.querySelector<HTMLCanvasElement>(
      '#intro-canvas, .styles_introCanvas__d6UKJ canvas'
    );
    const scrollCanvas = rootEl.querySelector<HTMLCanvasElement>(
      '#scroll-canvas, .styles_scrollCanvas__wIB4V canvas'
    );
    if (introCanvas && scrollCanvas) {
      introCanvas.style.opacity = '1';
      scrollCanvas.style.opacity = '0';
      const portrait = new Image();
      const drawPortrait = () => {
        const rect = introCanvas.getBoundingClientRect();
        introCanvas.width = rect.width || window.innerWidth;
        introCanvas.height = rect.height || window.innerHeight;
        const context = introCanvas.getContext('2d');
        if (!context || !portrait.naturalWidth) return;
        const scale = Math.min(introCanvas.width / portrait.naturalWidth, introCanvas.height / portrait.naturalHeight);
        const width = portrait.naturalWidth * scale;
        const height = portrait.naturalHeight * scale;
        context.clearRect(0, 0, introCanvas.width, introCanvas.height);
        const x = (introCanvas.width - width) * (window.innerWidth >= 1200 ? 0.12 : 0.5);
        context.drawImage(portrait, x, introCanvas.height - height, width, height);
      };
      portrait.onload = drawPortrait;
      portrait.fetchPriority = 'high';
      portrait.src = '/karate/headshot.webp';
      window.addEventListener('resize', drawPortrait);
      cleanups.push(() => window.removeEventListener('resize', drawPortrait));

      const hero = rootEl.querySelector<HTMLElement>('#section-intro');
      if (hero && !window.scrollY && !location.hash) {
        cleanups.push(playHeroIntro(hero, portrait, [header, wonLogo]));
      }
    }

    // Showreel inline video trigger & SVG play circle draw animation (#section-1)
    const showreelMedia = rootEl.querySelector<HTMLElement>(
      '.styles_introduce_bot__media__pQTTH'
    );
    const playCirclePath = showreelMedia?.querySelector<SVGPathElement>(
      '.styles_btnPlay_circle__xTZdq path'
    );
    const inlineShowreelVideo = showreelMedia?.querySelector<HTMLVideoElement>('video');
    if (inlineShowreelVideo) {
      inlineShowreelVideo.muted = true;
      inlineShowreelVideo.loop = true;
      inlineShowreelVideo.playsInline = true;
      inlineShowreelVideo.play().catch(() => {});
    }
    if (showreelMedia) {
      showreelMedia.style.cursor = 'pointer';
      const onEnter = () => {
        if (playCirclePath) {
          gsap.to(playCirclePath, {
            strokeDashoffset: 0,
            duration: 0.65,
            ease: 'power3.out',
          });
        }
      };
      const onLeave = () => {
        if (playCirclePath) {
          gsap.to(playCirclePath, {
            strokeDashoffset: 123,
            duration: 0.55,
            ease: 'power3.inOut',
          });
        }
      };
      const onClick = () => {
        if (callbacks.onOpenShowreel) {
          callbacks.onOpenShowreel();
        } else {
          callbacks.onOpenVideoHome();
        }
      };
      showreelMedia.addEventListener('mouseenter', onEnter);
      showreelMedia.addEventListener('mouseleave', onLeave);
      showreelMedia.addEventListener('click', onClick);
      cleanups.push(() => {
        showreelMedia.removeEventListener('mouseenter', onEnter);
        showreelMedia.removeEventListener('mouseleave', onLeave);
        showreelMedia.removeEventListener('click', onClick);
      });
    }
  }

  // 9. Services Video Trigger, Magnetic Play Button, Why-I-Mentor ClipPath, & "Asian design dad." Meme Popup
  if (route === 'services') {
    const heroImgBox = rootEl.querySelector<HTMLElement>('.styles_heroContent_image___jcd1');
    const playOverlay = heroImgBox?.querySelector<HTMLElement>(
      '.styles_heroContent_overlay__Yu29L'
    );
    const servicesVideo = heroImgBox?.querySelector<HTMLVideoElement>('video');

    if (heroImgBox) {
      heroImgBox.style.cursor = 'pointer';
      const onMove = (e: MouseEvent) => {
        if (!playOverlay) return;
        const rect = heroImgBox.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        gsap.to(playOverlay, {
          x: relX * 0.45,
          y: relY * 0.45,
          duration: 0.4,
          ease: 'power3.out',
        });
      };
      const onLeave = () => {
        if (!playOverlay) return;
        gsap.to(playOverlay, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      };
      const onClick = () => {
        if (callbacks.onOpenVideoServices) {
          callbacks.onOpenVideoServices();
        } else if (servicesVideo) {
          servicesVideo.muted = false;
          servicesVideo.controls = true;
          servicesVideo.play().catch(() => {});
        }
      };
      heroImgBox.addEventListener('mousemove', onMove);
      heroImgBox.addEventListener('mouseleave', onLeave);
      heroImgBox.addEventListener('click', onClick);
      cleanups.push(() => {
        heroImgBox.removeEventListener('mousemove', onMove);
        heroImgBox.removeEventListener('mouseleave', onLeave);
        heroImgBox.removeEventListener('click', onClick);
      });
    }

    // #section-why-i-mentor clipPath & divider progress scrub
    const getinSec = rootEl.querySelector<HTMLElement>('.styles_getinSection__dq5E8');
    const getinClip = getinSec?.querySelector<HTMLElement>('.styles_clipPath__aTnGc');
    const getinDivider = getinSec?.querySelector<HTMLElement>('.styles_divider__lk0nr');
    if (getinSec && getinClip) {
      gsap.to(getinClip, {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        scrollTrigger: {
          trigger: getinSec,
          start: 'top 75%',
          end: 'center center',
          scrub: true,
        },
      });
    }
    if (getinSec && getinDivider) {
      gsap.to(getinDivider, {
        '--progress': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: getinSec,
          start: 'top 80%',
          end: 'center center',
          scrub: true,
        },
      });
    }

    // #section-belief "Asian design dad." meme popup (/Won/Services/02.jpg)
    const dadLink = rootEl.querySelector<HTMLElement>('.styles_inlineLink__rSkQ1');
    const dadDecor = rootEl.querySelector<HTMLElement>('.styles_imageDecor__7OAsB');
    if (dadLink && dadDecor) {
      dadLink.style.cursor = 'pointer';
      const showMeme = () => {
        gsap.to(dadDecor, {
          '--v-scale': 1,
          scale: 1,
          autoAlpha: 1,
          duration: 0.7,
          ease: 'elastic.out(1, 0.5)',
        });
      };
      const hideMeme = () => {
        gsap.to(dadDecor, {
          '--v-scale': 0,
          scale: 0,
          duration: 0.35,
          ease: 'power2.in',
        });
      };
      dadLink.addEventListener('mouseenter', showMeme);
      dadLink.addEventListener('mouseleave', hideMeme);
      dadLink.addEventListener('click', showMeme);
      cleanups.push(() => {
        dadLink.removeEventListener('mouseenter', showMeme);
        dadLink.removeEventListener('mouseleave', hideMeme);
        dadLink.removeEventListener('click', showMeme);
      });
    }
  }

  // 10. Lottie Animations (Social icons, Signatures)
  const lottieConfigs: Array<{ selector: string; path: string; loop?: boolean }> = [
    {
      selector: 'a[href*="linkedin.com"] .style_footer_t__lottie__20ERi',
      path: '/lottie/03_linkedin_new.json',
    },
    {
      selector: 'a[href*="instagram.com"] .style_footer_t__lottie__20ERi',
      path: '/lottie/04_instagram_new.json',
    },
    
    
    
    
  ];

  for (const cfg of lottieConfigs) {
    const containers = Array.from(rootEl.querySelectorAll<HTMLElement>(cfg.selector));
    for (const container of containers) {
      container.innerHTML = '';
      const anim = lottie.loadAnimation({
        container,
        renderer: 'svg',
        loop: Boolean(cfg.loop),
        autoplay: true,
        path: cfg.path,
      });
      const parentAnchor = container.closest('a');
      if (parentAnchor) {
        const onEnter = () => anim.goToAndPlay(0, true);
        parentAnchor.addEventListener('mouseenter', onEnter);
        cleanups.push(() => parentAnchor.removeEventListener('mouseenter', onEnter));
      }
      cleanups.push(() => anim.destroy());
    }
  }

  // 11. GSAP ScrollTriggers & Responsive MatchMedia
  const mm = gsap.matchMedia();

  // A. Scroll-Driven Theme & Menu Color Inversions (data-theme AND data-menu-theme)
  const allThemedSections = Array.from(
    rootEl.querySelectorAll<HTMLElement>('section[data-theme], section[data-menu-theme]')
  );
  allThemedSections.forEach((sec) => {
    const theme = sec.getAttribute('data-theme');
    const menuTheme = sec.getAttribute('data-menu-theme');
    const st = ScrollTrigger.create({
      trigger: sec,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => {
        if (theme) applyArticleTheme(theme);
        if (menuTheme) applyMenuTheme(menuTheme);
      },
      onEnterBack: () => {
        if (theme) applyArticleTheme(theme);
        if (menuTheme) applyMenuTheme(menuTheme);
      },
    });
    cleanups.push(() => st.kill());
  });

  // Home route top sections (#section-intro, #section-1, #section-mentorship, #section-about) reset to almost-black
  if (route === 'home') {
    const topDarkSections = Array.from(
      rootEl.querySelectorAll<HTMLElement>(
        '#section-intro, #section-1, #section-mentorship, #section-about'
      )
    );
    topDarkSections.forEach((sec) => {
      const st = ScrollTrigger.create({
        trigger: sec,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          applyArticleTheme('almost-black');
          applyMenuTheme('almost-black');
        },
        onEnterBack: () => {
          applyArticleTheme('almost-black');
          applyMenuTheme('almost-black');
        },
      });
      cleanups.push(() => st.kill());
    });
  }

  // Services route light vs dark sections menu color inversion
  if (route === 'services') {
    const lightServicesSecs = Array.from(
      rootEl.querySelectorAll<HTMLElement>(
        '#section-expertise, #section-belief, #section-coaching-approach'
      )
    );
    lightServicesSecs.forEach((sec) => {
      const st = ScrollTrigger.create({
        trigger: sec,
        start: 'top 100px',
        end: 'bottom 100px',
        onEnter: () => applyMenuTheme('warm-sand'),
        onEnterBack: () => applyMenuTheme('warm-sand'),
      });
      cleanups.push(() => st.kill());
    });

    const darkServicesSecs = Array.from(
      rootEl.querySelectorAll<HTMLElement>(
        '#section-overview, #section-why-i-mentor, #section-testimonials, #section-get-in-touch'
      )
    );
    darkServicesSecs.forEach((sec) => {
      const st = ScrollTrigger.create({
        trigger: sec,
        start: 'top 100px',
        end: 'bottom 100px',
        onEnter: () => applyMenuTheme('almost-black'),
        onEnterBack: () => applyMenuTheme('almost-black'),
      });
      cleanups.push(() => st.kill());
    });
  }

  // Mentorship route: switch menu theme to almost-black when entering dark #section-get-in-touch / footer
  if (route === 'mentorship') {
    const darkBottomSec = rootEl.querySelector<HTMLElement>('#section-get-in-touch');
    if (darkBottomSec) {
      const st = ScrollTrigger.create({
        trigger: darkBottomSec,
        start: 'top 100px',
        end: 'bottom bottom',
        onEnter: () => applyMenuTheme('almost-black'),
        onLeaveBack: () => applyMenuTheme('warm-sand'),
      });
      cleanups.push(() => st.kill());
    }
  }

  // B. Home Route Scroll Choreography
  let homeHorizTl: gsap.core.Timeline | undefined;
  if (route === 'home') {
    const training = rootEl.querySelector('.styles_overviewSection__0q_5N');
    if (training) {
      mm.add({
        desktop: '(min-width: 768px)',
        mobile: '(max-width: 767.98px)',
        motion: '(prefers-reduced-motion: no-preference)',
      }, ({ conditions }) => {
        if (!conditions?.motion) return;
        const headline = conditions.desktop ? '.styles_tabletUp__hmGjU' : '.styles_mobileUp__Frs0K';
        const targets = training.querySelectorAll<HTMLElement>(
          `${headline}, .styles_overviewSection_top__4_HQ1 p, .styles_overviewSection_bot__desc__a_cmB`
        );
        const splits = Array.from(targets, target => SplitText.create(target, {
          type: 'lines',
          tag: 'span',
          mask: 'lines',
          autoSplit: true,
          onSplit(split) {
            return gsap.fromTo(split.lines, { yPercent: 110 }, {
              yPercent: 0,
              duration: 1.05,
              stagger: 0.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: target,
                start: 'top 76%',
                end: 'bottom top',
                toggleActions: 'play none none reset',
              },
            });
          },
        }));
        return () => splits.forEach(split => split.revert());
      });
    }

    const homeModule = rootEl.querySelector<HTMLElement>('.styles_homeModule__F5grj');
    const homeInner = rootEl.querySelector<HTMLElement>('.styles_homeModule_inner__1LaNK');
    const videoMaskSec = rootEl.querySelector<HTMLElement>('.styles_videoMaskSec__tC_vo');
    const maskPath = videoMaskSec?.querySelector<SVGTextElement>('#myMask text');
    const maskClip = videoMaskSec?.querySelector<HTMLElement>('#myMask');
    const letitBg = videoMaskSec?.querySelector<HTMLElement>('#letit');
    const vid1 = videoMaskSec?.querySelector<HTMLElement>('.styles_vid1__mS2mg');
    const cursorPlay = rootEl.querySelector<HTMLElement>('.styles_cursorPlay___PcY4');

    if (vid1) {
      vid1.style.cursor = 'pointer';
      const onVid1Click = () => callbacks.onOpenVideoHome();
      vid1.addEventListener('click', onVid1Click);
      cleanups.push(() => vid1.removeEventListener('click', onVid1Click));
    }

    // Floating "watch intro" cursor on #section-mentorship
    if (videoMaskSec && cursorPlay) {
      const onMove = (e: MouseEvent) => {
        gsap.to(cursorPlay, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.25,
          ease: 'power2.out',
        });
      };
      const onEnter = () => {
        cursorPlay.classList.add('styles_isShow__3X4aB');
        gsap.to(cursorPlay, { autoAlpha: 1, scale: 1, duration: 0.3 });
      };
      const onLeave = () => {
        cursorPlay.classList.remove('styles_isShow__3X4aB');
        gsap.to(cursorPlay, { autoAlpha: 0, scale: 0.8, duration: 0.25 });
      };
      videoMaskSec.addEventListener('mousemove', onMove);
      videoMaskSec.addEventListener('mouseenter', onEnter);
      videoMaskSec.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        videoMaskSec.removeEventListener('mousemove', onMove);
        videoMaskSec.removeEventListener('mouseenter', onEnter);
        videoMaskSec.removeEventListener('mouseleave', onLeave);
      });
    }

    mm.add('(max-width: 1199px)', () => {
      if (!videoMaskSec || !maskPath || !letitBg) return;
      const defs = maskPath.closest('defs')!;
      const svg = 'http://www.w3.org/2000/svg';
      const clip = document.createElementNS(svg, 'clipPath');
      clip.id = 'mobile-shihan-mask';
      const lines = ['MEET', 'SHIHAN'].map(label => {
        const line = document.createElementNS(svg, 'text');
        line.textContent = label;
        line.setAttribute('font-family', 'avantt, sans-serif');
        line.setAttribute('font-weight', '800');
        line.setAttribute('lengthAdjust', 'spacingAndGlyphs');
        clip.append(line);
        return line;
      });
      defs.append(clip);
      const previousClip = letitBg.style.clipPath;
      letitBg.style.clipPath = 'url(#mobile-shihan-mask)';
      const zoom = { value: 0 };
      let pivotX = 0;
      let pivotY = 0;
      const render = () => {
        const scale = 1 + 90 * zoom.value;
        const dx = pivotX * (1 - scale) + (videoMaskSec.clientWidth / 2 - pivotX) * zoom.value;
        const dy = pivotY * (1 - scale) + (videoMaskSec.clientHeight / 2 - pivotY) * zoom.value;
        clip.setAttribute('transform', `translate(${dx} ${dy}) scale(${scale})`);
        letitBg.style.clipPath = zoom.value >= 0.98 ? 'none' : 'url(#mobile-shihan-mask)';
      };
      const measure = () => {
        const width = videoMaskSec.clientWidth;
        const height = videoMaskSec.clientHeight;
        const span = Math.min(width * 0.9, height * 1.2);
        lines.forEach((line, i) => {
          line.setAttribute('x', String((width - span) / 2));
          line.setAttribute('y', String(height / 2 + span * (i ? 0.24 : -0.025)));
          line.setAttribute('font-size', String(span * (i ? 0.29 : 0.39)));
          line.setAttribute('textLength', String(span));
        });
        // Zoom into the solid vertical stroke of the first E.
        pivotX = (width - span) / 2 + span * 0.439;
        pivotY = height / 2 - span * 0.16;
        render();
      };
      measure();
      gsap.to(zoom, {
        value: 1, ease: 'power2.inOut', onUpdate: render,
        scrollTrigger: {
          trigger: videoMaskSec, pin: true, start: 'top top', scrub: true,
          end: () => '+=' + 2 * videoMaskSec.offsetHeight, onRefresh: measure,
        },
      });
      return () => {
        clip.remove();
        letitBg.style.clipPath = previousClip;
      };
    });

    mm.add('(min-width: 1200px)', () => {
      if (homeModule && homeInner) {
        const horizTl = gsap.timeline({
          scrollTrigger: {
            trigger: homeModule,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            end: () => '+=' + Math.max(1000, homeInner.scrollWidth - window.innerWidth),
          },
        });
        homeHorizTl = horizTl;
        horizTl.to(
          homeInner,
          {
            x: () => -(homeInner.scrollWidth - window.innerWidth) + 'px',
            ease: 'none',
          },
          'start'
        );

        if (videoMaskSec && maskPath && maskClip && letitBg) {
          const vh = window.innerHeight;
          const vw = window.innerWidth;
          const targetH = 0.8 * vh;
          const ratio = targetH / 819.2;
          const targetW = 5002 * ratio;
          maskPath.setAttribute('font-size', String(targetH));
          maskPath.setAttribute('y', String(targetH * 0.88));
          maskPath.setAttribute('textLength', String(targetW));
          const svgEl = videoMaskSec.querySelector('svg');
          svgEl?.setAttribute('viewBox', `0 0 ${targetW} ${targetH}`);

          const sY = (vh - targetH) / 2;
          const originX = 0.943 * targetW;
          const centerX = vw / 2;
          gsap.set(maskClip, { y: sY, x: 0, scale: 1 });

          ScrollTrigger.create({
            trigger: videoMaskSec,
            containerAnimation: horizTl,
            start: 'left left',
            end: 'right right',
            scrub: true,
            onUpdate: (self) => {
              const p = Math.min(self.progress, 1);
              gsap.set(letitBg, { x: p * (videoMaskSec.scrollWidth - vw) });
              if (p <= 0.72) {
                const subP = p / 0.72;
                gsap.set(maskClip, { x: subP * (centerX - originX), scale: 1 });
              } else {
                const subP = (p - 0.72) / 0.28;
                gsap.set(maskClip, {
                  x: centerX - originX,
                  scale: 1 + subP * 20,
                  transformOrigin: `${originX}px center`,
                });
              }
            },
          });
        }
      }
    });

    // Experience Section (#section-about) Red Clip-Path Scrub + Velocity Skew + 5 Floating Parallax Assets
    const expSec = rootEl.querySelector<HTMLElement>('.style_experienceSection__VptL4');
    const expTitlesWrap = rootEl.querySelector<HTMLElement>(
      '.style_experienceSection_titles__e7q9a'
    );
    const expTitleRed = rootEl.querySelector<HTMLElement>(
      '.style_experienceSection_titleRed__MfSg3'
    );
    if (expSec && expTitleRed) {
      gsap.fromTo(
        expTitleRed,
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          ease: 'none',
          scrollTrigger: {
            trigger: expTitleRed,
            start: 'top 85%',
            end: 'bottom 35%',
            scrub: true,
            onUpdate: (self) => {
              if (expTitlesWrap) {
                const vel = self.getVelocity();
                const skew = Math.max(-4, Math.min(4, vel / 450));
                gsap.to(expTitlesWrap, {
                  skewY: skew,
                  duration: 0.35,
                  ease: 'power2.out',
                  overwrite: 'auto',
                });
              }
            },
          },
        }
      );
    }

    // 5 Floating Parallax Assets in #section-about (function M in page-011bdebe1cc99137.js)
    const parallaxRanges = [
      { start: 80, end: -120 },
      { start: 0, end: -80 },
      { start: 0, end: -40 },
      { start: 80, end: -200 },
      { start: 60, end: -120 },
    ];
    const expImages = Array.from(
      rootEl.querySelectorAll<HTMLElement>('.style_experienceSection_image__4c58H')
    );
    expImages.forEach((imgBox, idx) => {
      const range = parallaxRanges[idx] || { start: 40, end: -80 };
      gsap.fromTo(
        imgBox,
        { yPercent: range.start },
        {
          yPercent: range.end,
          ease: 'none',
          scrollTrigger: {
            trigger: imgBox,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // Career highlights: keep the photograph and label centred while the list scrolls.
    const brandSec = rootEl.querySelector<HTMLElement>('.style_brandShowcaseSec__fA_vB');
    const grid = brandSec?.querySelector<HTMLElement>('.style_brandShowcaseSec_grid__tsULh');
    const imageStack = brandSec?.querySelector<HTMLElement>('.style_brandShowcaseSec_titles__images__ftUwt');
    const subTitle = brandSec?.querySelector<HTMLElement>('.style_brandShowcaseSec_subTitle__khS_C');
    const rows = Array.from(brandSec?.querySelectorAll<HTMLElement>('.style_brandShowcaseSec_titles__container__EvDOC') ?? []);
    const imageCards = Array.from(brandSec?.querySelectorAll<HTMLElement>('.style_brandShowcaseSec_titles__image__9BIrG') ?? []);
    const filledTitles = rows.map(row => row.querySelector<HTMLElement>('.style_one__2T2ip'));

    if (brandSec && grid && imageStack && rows.length && rows.length === imageCards.length) {
      let activeIndex = -1;
      const showHighlight = (index: number) => {
        if (activeIndex === index) return;
        activeIndex = index;
        imageCards.forEach((card, cardIndex) => {
          card.style.opacity = cardIndex === index ? '1' : '0';
          card.setAttribute('aria-hidden', String(cardIndex !== index));
        });
        filledTitles.forEach((title, titleIndex) => {
          if (title) title.style.clipPath = titleIndex <= index ? 'inset(0% 0% -10% 0%)' : 'inset(0% 0% 100% 0%)';
        });
      };

      const updateShowcase = () => {
        const rowCenters = rows.map(row => {
          const rect = row.getBoundingClientRect();
          return rect.top + rect.height / 2;
        });
        const viewportCenter = window.innerHeight / 2;
        const target = Math.max(rowCenters[0], Math.min(viewportCenter, rowCenters[rowCenters.length - 1]));
        const index = rowCenters.reduce((nearest, center, rowIndex) =>
          Math.abs(center - target) < Math.abs(rowCenters[nearest] - target) ? rowIndex : nearest, 0);
        const gridTop = grid.getBoundingClientRect().top;

        // Translate only the absolute image stack and the label. The list stays in document flow.
        gsap.set(imageStack, { y: target - gridTop - imageStack.offsetTop - imageStack.offsetHeight / 2 });
        if (subTitle && window.innerWidth >= 768) {
          gsap.set(subTitle, { y: target - gridTop - subTitle.offsetTop - subTitle.offsetHeight / 2 });
        } else if (subTitle) {
          gsap.set(subTitle, { y: 0 });
        }
        showHighlight(index);
      };

      rows.forEach((row, index) => {
        const onMove = () => showHighlight(index);
        row.addEventListener('pointermove', onMove);
        cleanups.push(() => row.removeEventListener('pointermove', onMove));
      });
      const showcaseTrigger = ScrollTrigger.create({
        trigger: grid,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: updateShowcase,
        onRefresh: updateShowcase,
      });
      updateShowcase();
      cleanups.push(() => showcaseTrigger.kill());
    }

    // Education Section (#section-education) "Professor" Fan-Out Stack
    const callMeSec = rootEl.querySelector<HTMLElement>('.styles_callMeSec__d0oPN');
    const callMeTitle = rootEl.querySelector<HTMLElement>(
      '.styles_callMeSec_title__b4b5x'
    );
    if (callMeSec && callMeTitle) {
      const totalWords = 7;
      const tyIncrement = 44;
      const delayIncrement = 0.02;
      const half = Math.floor(totalWords / 2);
      let spansHtml = '';
      for (let i = 0; i < totalWords; i++) {
        let ty = 0;
        let delay = 0;
        if (i === totalWords - 1) {
          ty = 0;
          delay = 0;
        } else if (i < half) {
          ty = half * tyIncrement - tyIncrement * i;
          delay = delayIncrement * (half - i) - delayIncrement;
        } else {
          ty = -1 * (half * tyIncrement - (i - half) * tyIncrement);
          delay = delayIncrement * (half - (i - half)) - delayIncrement;
        }
        spansHtml += `<span class="mounted" data-delay="${delay}" data-ty="${ty}">Shihan</span>`;
      }
      callMeTitle.innerHTML = spansHtml;
      callMeTitle.classList.add('text-rep');
      const spans = Array.from(callMeTitle.querySelectorAll<HTMLElement>('span')).slice(
        0,
        -1
      );

      mm.add('(min-width: 1200px)', () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: callMeSec,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }).to(spans, {
          yPercent: (_i, el: HTMLElement) => parseFloat(el.dataset.ty || '0'),
          ease: 'none',
        });
      });
      mm.add('(max-width: 1199px) and (prefers-reduced-motion: no-preference)', () => {
        const subtitle = callMeSec.querySelector('.styles_callMeSec_centerSub__S_aEv');
        const fan = gsap.timeline({
          scrollTrigger: {
            trigger: callMeSec,
            start: 'top 12%',
            end: 'bottom 92%',
            scrub: 0.85,
          },
        }).fromTo(spans, { yPercent: 0 }, {
          yPercent: (_i, el: HTMLElement) => Number(el.dataset.ty),
          duration: 1,
          ease: 'sine.inOut',
        });
        if (subtitle) {
          fan.fromTo(subtitle, { opacity: 0, y: 12 }, {
            opacity: 1, y: 0, duration: 0.42, ease: 'sine.out',
          }, 0.55);
        }
      });
    }
  }

  // C. About Route Interactions & Scroll Choreography
  if (route === 'about') {
    cleanups.push(animateAbout(rootEl));

    // 4. Industries Hover Logo Marquee (#section-industries)
    const industryItems = Array.from(
      rootEl.querySelectorAll<HTMLElement>('.styles_industries_item__d1kKP')
    );
    industryItems.forEach((item) => {
      const titleEl = item.querySelector<HTMLElement>(
        '.styles_industries_item__title__Oa1G2'
      );
      const logoWrap = item.querySelector<HTMLElement>(
        '.styles_industries_item__logoWrap__6INyO'
      );
      let marqueeTween: gsap.core.Tween | null = null;
      const targetEl = titleEl || item;
      targetEl.style.cursor = 'pointer';

      const onEnter = () => {
        item.classList.add('styles_active__qKclI');
        if (logoWrap) {
          marqueeTween?.kill();
          marqueeTween = gsap.fromTo(
            logoWrap,
            { xPercent: 0 },
            { xPercent: -50, duration: 12, ease: 'none', repeat: -1 }
          );
        }
      };
      const onLeave = () => {
        item.classList.remove('styles_active__qKclI');
        marqueeTween?.kill();
      };
      targetEl.addEventListener('mouseenter', onEnter);
      targetEl.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        targetEl.removeEventListener('mouseenter', onEnter);
        targetEl.removeEventListener('mouseleave', onLeave);
        marqueeTween?.kill();
      });
    });

    // 5. Horizontal Scroll on #section-achievements (.horizontal / .horizontal-inner)
    const horizWrap = rootEl.querySelector<HTMLElement>('.horizontal');
    const horizInner = rootEl.querySelector<HTMLElement>('.horizontal-inner');
    if (horizWrap && horizInner) {
      mm.add('(min-width: 1200px)', () => {
        const travel = gsap.to(horizInner, {
          x: () => -(horizInner.scrollWidth - window.innerWidth) + 'px',
          ease: 'none',
          scrollTrigger: {
            trigger: horizWrap,
            id: 'about-achievements',
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            end: () => '+=' + Math.max(800, horizInner.scrollWidth - window.innerWidth),
          },
        });
        for (const block of horizInner.querySelectorAll<HTMLElement>('.styles_achievementsBlock__odcmm')) {
          gsap.from(block.querySelectorAll('.lineChild'), {
            yPercent: 110, stagger: 0.06, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: block, containerAnimation: travel, start: 'left 85%', once: true },
          });
        }
      });
    }

    // 6. Recognition Section (#section-recognition) Press Mentions + Horizontal Panels + 2D Physics Awards Circles
    const recogSec = rootEl.querySelector<HTMLElement>('.styles_recogSection__jY50X');
    if (recogSec) {
      const pressItems = Array.from(
        recogSec.querySelectorAll<HTMLElement>('.js-pressMentionTitleWrap')
      );
      const botBlocks = Array.from(
        recogSec.querySelectorAll<HTMLElement>('.js-botBlock')
      );
      const photos = Array.from(recogSec.querySelectorAll<HTMLElement>('.js-pressMentionImage'))
        .map(image => image.parentElement!);
      const archivedPreview = recogSec.querySelector<HTMLElement>('.styles_pressMention_image__bRgCh');
      if (archivedPreview?.parentElement) archivedPreview.parentElement.hidden = true;
      gsap.set(photos[0], { clipPath: 'inset(0% 0 0 0)' });
      let activePhoto = 0;

      // Initialize botBlocks so only index 0 is visible on mount
      botBlocks.forEach((block, bIdx) => {
        const isFirst = bIdx === 0;
        block.classList.toggle('styles_active__fUNi6', isFirst);
        block.style.opacity = isFirst ? '1' : '0';
        block.style.visibility = isFirst ? 'visible' : 'hidden';
        const lines = block.querySelectorAll<HTMLElement>('.lineChild');
        const btn = block.querySelector<HTMLElement>('.js-botBlockBtn');
        gsap.set(lines, { y: isFirst ? '0%' : '-111%' });
        if (btn) gsap.set(btn, { y: isFirst ? '0%' : '-111%' });
      });

      pressItems.forEach((pItem, idx) => {
        pItem.style.cursor = 'pointer';
        const onActivate = () => {
          if (idx === activePhoto) return;
          pressItems.forEach((other, oIdx) => {
            other.classList.toggle('styles_active__fUNi6', oIdx === idx);
          });
          botBlocks.forEach((block, bIdx) => {
            const isMatch = bIdx === idx;
            block.classList.toggle('styles_active__fUNi6', isMatch);
            block.style.opacity = isMatch ? '1' : '0';
            block.style.visibility = isMatch ? 'visible' : 'hidden';
            const lines = block.querySelectorAll<HTMLElement>('.lineChild');
            const btn = block.querySelector<HTMLElement>('.js-botBlockBtn');
            if (isMatch) {
              gsap.fromTo(
                lines,
                { y: '111%' },
                { y: '0%', duration: 0.5, ease: 'power3.out' }
              );
              if (btn) {
                gsap.fromTo(
                  btn,
                  { y: '111%' },
                  { y: '0%', duration: 0.5, ease: 'power3.out' }
                );
              }
            } else {
              gsap.to(lines, { y: '-111%', duration: 0.4 });
              if (btn) gsap.to(btn, { y: '-111%', duration: 0.4 });
            }
          });
          const previous = photos[activePhoto];
          const next = photos[idx];
          gsap.set(photos, { zIndex: 0 });
          gsap.set(previous, { zIndex: 1 });
          gsap.set(next, { zIndex: 2 });
          gsap.fromTo(next, { clipPath: 'inset(100% 0 0 0)' }, {
            clipPath: 'inset(0% 0 0 0)', duration: 0.65, ease: 'power3.inOut', overwrite: true,
          });
          gsap.fromTo(next.firstElementChild, { scale: 1.15 }, {
            scale: 1, duration: 0.85, ease: 'power3.out', overwrite: true,
          });
          activePhoto = idx;
        };
        pItem.tabIndex = 0;
        pItem.addEventListener('focus', onActivate);
        cleanups.push(() => pItem.removeEventListener('focus', onActivate));
        pItem.addEventListener('mouseenter', onActivate);
        pItem.addEventListener('click', onActivate);
        cleanups.push(() => {
          pItem.removeEventListener('mouseenter', onActivate);
          pItem.removeEventListener('click', onActivate);
        });
      });

      // Interactive 2D Physics Simulation on the 9 Award Badges (/Won/About/Awards/001.jpg..009.jpg)
      const gravityBox = recogSec.querySelector<HTMLElement>('.styles_gravity__iTetL');
      const awardBodies = gravityBox
        ? Array.from(gravityBox.querySelectorAll<HTMLElement>('.styles_matterBody__Jkm4v'))
        : [];
      if (gravityBox && awardBodies.length > 0) {
        interface Ball {
          el: HTMLElement;
          x: number;
          y: number;
          vx: number;
          vy: number;
          r: number;
          angle: number;
          va: number;
          dragging: boolean;
        }
        const rect = gravityBox.getBoundingClientRect();
        const boxW = rect.width || 1100;
        const boxH = rect.height || 620;
        const balls: Ball[] = awardBodies.map((el, i) => {
          const w = el.offsetWidth || 210;
          const r = w / 2;
          const col = i % 3;
          const row = Math.floor(i / 3);
          return {
            el,
            x: 160 + col * (r * 2.1) + (i % 2) * 30,
            y: r + row * (r * 1.85),
            vx: (i % 2 === 0 ? 1 : -1) * 1.2,
            vy: 0,
            r,
            angle: (i - 4) * 0.12,
            va: 0,
            dragging: false,
          };
        });

        let activeDrag: Ball | null = null;
        let mouseX = -9999;
        let mouseY = -9999;

        awardBodies.forEach((el, idx) => {
          el.classList.remove('styles_disable__5OGbp');
          el.style.cursor = 'grab';
          const onDown = (e: MouseEvent) => {
            e.preventDefault();
            activeDrag = balls[idx];
            activeDrag.dragging = true;
            el.style.cursor = 'grabbing';
          };
          el.addEventListener('mousedown', onDown);
          cleanups.push(() => el.removeEventListener('mousedown', onDown));
        });

        const onMove = (e: MouseEvent) => {
          const bRect = gravityBox.getBoundingClientRect();
          mouseX = e.clientX - bRect.left;
          mouseY = e.clientY - bRect.top;
          if (activeDrag) {
            activeDrag.vx = (mouseX - activeDrag.x) * 0.35;
            activeDrag.vy = (mouseY - activeDrag.y) * 0.35;
            activeDrag.x = mouseX;
            activeDrag.y = mouseY;
          }
        };
        const onUp = () => {
          if (activeDrag) {
            activeDrag.el.style.cursor = 'grab';
            activeDrag.dragging = false;
            activeDrag = null;
          }
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
        cleanups.push(() => {
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onUp);
        });

        let rafId = 0;
        const stepPhysics = () => {
          const curW = gravityBox.offsetWidth || boxW;
          const curH = gravityBox.offsetHeight || boxH;
          for (let i = 0; i < balls.length; i++) {
            const b = balls[i];
            if (!b.dragging) {
              b.vy += 0.32; // gravity
              // Gentle mouse repulsion on hover
              const dxM = b.x - mouseX;
              const dyM = b.y - mouseY;
              const distM = Math.hypot(dxM, dyM);
              if (distM > 0 && distM < b.r * 1.35) {
                const push = (b.r * 1.35 - distM) * 0.04;
                b.vx += (dxM / distM) * push;
                b.vy += (dyM / distM) * push;
              }
              b.vx *= 0.985;
              b.vy *= 0.985;
              b.x += b.vx;
              b.y += b.vy;
              b.va = b.vx * 0.004;
              b.angle += b.va;
            }
            // Floor & walls
            if (b.y + b.r > curH) {
              b.y = curH - b.r;
              b.vy *= -0.55;
            }
            if (b.y - b.r < 0) {
              b.y = b.r;
              b.vy *= -0.55;
            }
            if (b.x - b.r < 0) {
              b.x = b.r;
              b.vx *= -0.6;
            }
            if (b.x + b.r > curW) {
              b.x = curW - b.r;
              b.vx *= -0.6;
            }
          }
          // Circle-circle collisions
          for (let i = 0; i < balls.length; i++) {
            for (let j = i + 1; j < balls.length; j++) {
              const a = balls[i];
              const b = balls[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const dist = Math.hypot(dx, dy);
              const minDist = a.r + b.r;
              if (dist > 0 && dist < minDist) {
                const overlap = (minDist - dist) * 0.5;
                const nx = dx / dist;
                const ny = dy / dist;
                if (!a.dragging) {
                  a.x -= nx * overlap;
                  a.y -= ny * overlap;
                }
                if (!b.dragging) {
                  b.x += nx * overlap;
                  b.y += ny * overlap;
                }
                const kx = a.vx - b.vx;
                const ky = a.vy - b.vy;
                const p = 2 * (nx * kx + ny * ky) * 0.4;
                if (!a.dragging) {
                  a.vx -= p * nx;
                  a.vy -= p * ny;
                }
                if (!b.dragging) {
                  b.vx += p * nx;
                  b.vy += p * ny;
                }
              }
            }
          }
          for (const b of balls) {
            b.el.style.transform = `translate(${(b.x - b.r).toFixed(1)}px, ${(
              b.y - b.r
            ).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`;
          }
          rafId = window.requestAnimationFrame(stepPhysics);
        };
        const visibility = new IntersectionObserver(([entry]) => {
          window.cancelAnimationFrame(rafId);
          if (entry.isIntersecting) rafId = window.requestAnimationFrame(stepPhysics);
        });
        visibility.observe(gravityBox);
        cleanups.push(() => {
          visibility.disconnect();
          window.cancelAnimationFrame(rafId);
        });
      }

      // Horizontal Panel Stack ScrollTrigger on Desktop
      mm.add('(min-width: 1200px)', () => {
        const panels = gsap.utils.toArray<HTMLElement>('.js-panel', recogSec);
        const headingEl = recogSec.querySelector<HTMLElement>('.js-panelHeading');
        if (panels.length > 1 && headingEl) {
          gsap.to(panels, {
            xPercent: (i) => (i !== 0 ? -100 * i : 0),
            x: (i) => headingEl.offsetWidth * i,
            duration: (i) => i,
            ease: 'none',
            scrollTrigger: {
              trigger: recogSec,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      });
    }
  }

  // D. Word-Mask Text Highlight Scroll Transitions (#section-1, #section-who-i-am)
  const wordMaskHeadings = Array.from(
    rootEl.querySelectorAll<HTMLElement>(
      '.styles_introduce_mainP__cB2hR'
    )
  );
  wordMaskHeadings.forEach((container) => {
    const words = Array.from(container.querySelectorAll<HTMLElement>('.word-mask'));
    if (words.length > 0) {
      gsap.fromTo(
        words,
        { backgroundPositionX: '100%' },
        {
          backgroundPositionX: '0%',
          stagger: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            end: 'bottom 35%',
            scrub: true,
          },
        }
      );
    }
  });

  // E. Left Nav Rail Scroll Spy & Progress Bar (--p) (exact module 79980)
  const navItems = Array.from(
    rootEl.querySelectorAll<HTMLElement>('.styles_scrollToItem__cejn6')
  );
  const trackedSections = Array.from(
    rootEl.querySelectorAll<HTMLElement>('section[data-active]')
  );

  const activateNavItem = (activeId: string) => {
    navItems.forEach((item) => {
      const href = item.getAttribute('href') || '';
      const isMatch = href === `#${activeId}`;
      item.classList.toggle('styles_active__oVA_l', isMatch);
      const textWrap = item.querySelector<HTMLElement>(
        '.styles_scrollToItem_contentText__13Fjw'
      );
      const innerSpan = textWrap?.querySelector<HTMLElement>('span');
      if (isMatch) {
        item.style.height = '61px';
        if (textWrap && innerSpan) {
          textWrap.style.width = `${innerSpan.offsetWidth || 72}px`;
        }
      } else {
        item.style.height = 'auto';
        if (textWrap) {
          textWrap.style.width = '0px';
        }
      }
    });
  };

  if (navItems.length > 0 && trackedSections.length > 0) {
    trackedSections.forEach((sec) => {
      const activeId = sec.getAttribute('data-active') || '';
      const dir = sec.getAttribute('data-active-direction') || 'vertical';
      const progressEl = rootEl.querySelector<HTMLElement>(
        `.js-scrollToItemProgress[data-progress="${activeId}"]`
      );
      const isHorizDesktop =
        dir === 'horizontal' &&
        route === 'home' &&
        Boolean(homeHorizTl) &&
        window.innerWidth >= 1200;

      const stSpy = ScrollTrigger.create({
        trigger: sec,
        containerAnimation: isHorizDesktop ? homeHorizTl : undefined,
        start: isHorizDesktop ? 'left center' : 'top center',
        end: isHorizDesktop ? 'right center' : 'bottom center',
        scrub: true,
        onToggle: (self) => {
          if (self.isActive) {
            activateNavItem(activeId);
          }
        },
        onUpdate: (self) => {
          if (progressEl) {
            progressEl.style.setProperty('--p', `${(self.progress * 100).toFixed(2)}%`);
          }
        },
      });
      cleanups.push(() => stSpy.kill());
    });
  }

  // F. Reveal the contact words in a centred stack before arranging the final grid.
  const letConnectSec = rootEl.querySelector<HTMLElement>('.styles_letConnectSec__uxyJN');
  const contactOpeningClass = 'styles_initPosition__m4vlI';
  if (letConnectSec && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    letConnectSec.classList.remove(contactOpeningClass);
  } else if (letConnectSec && (route === 'home' || route === 'about')) {
    const words = letConnectSec.querySelectorAll<HTMLElement>('.styles_letConnectSec_char__h3aQ0');
    let settle: gsap.core.Timeline | undefined;
    const reveal = gsap.timeline({
      scrollTrigger: { trigger: letConnectSec, start: 'top 75%', once: true },
    });
    reveal.fromTo(words, { clipPath: 'inset(100% -5% 0)', yPercent: 28 }, {
      clipPath: 'inset(-5% -5% -5%)', yPercent: 0, stagger: 0.12, duration: 0.68, ease: 'power3.out',
    }).call(() => {
      const positions = Flip.getState(words);
      letConnectSec.classList.remove(contactOpeningClass);
      settle = Flip.from(positions, { duration: 0.95, stagger: 0.07, ease: 'power3.inOut' });
    }, [], '+=0.1');
    cleanups.push(() => {
      settle?.progress(1).kill();
      reveal.revert();
      letConnectSec.classList.add(contactOpeningClass);
    });
  } else if (letConnectSec) {
    const stConnect = ScrollTrigger.create({
      trigger: letConnectSec,
      start: 'top 65%',
      once: true,
      onEnter: () => {
        letConnectSec.classList.remove(contactOpeningClass);
      },
    });
    cleanups.push(() => stConnect.kill());
  }

  // G. Real-time Viewport Theme & Menu-Color Synchronizer on Scroll
  const syncScrollThemes = () => {
    const vh = window.innerHeight || 900;
    const probeY = vh * 0.5;
    const sections = Array.from(rootEl.querySelectorAll<HTMLElement>('section'));

    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom >= probeY) {
        const id = sec.id || '';
        const attrTheme = sec.getAttribute('data-theme') || '';
        const attrMenuTheme = sec.getAttribute('data-menu-theme') || '';

        if (route === 'home') {
          if (
            id === 'section-education' ||
            sec.classList.contains('styles_callMeSec__d0oPN') ||
            sec.classList.contains('styles_overviewSection__0q_5N') ||
            attrTheme === 'warm-sand'
          ) {
            applyArticleTheme('warm-sand');
            applyMenuTheme('warm-sand');
          } else {
            applyArticleTheme('almost-black');
            applyMenuTheme('almost-black');
          }
        } else if (route === 'about') {
          if (id === 'section-industries' || attrTheme === 'coral-red') {
            applyArticleTheme('coral-red');
            applyMenuTheme('coral-red');
          } else if (id === 'section-experience') {
            const carousel = sec.querySelector<HTMLElement>('.styles_imageCarousel__iER_J');
            const cRect = carousel?.getBoundingClientRect();
            if (!cRect || cRect.top <= vh * 0.5) {
              applyArticleTheme('warm-sand');
            } else {
              applyArticleTheme('almost-black');
            }
            applyMenuTheme('warm-sand');
          } else if (id === 'section-achievements' && rect.top > 0) {
            applyArticleTheme('warm-sand');
            applyMenuTheme('warm-sand');
          } else if (id === 'section-recognition') {
            applyArticleTheme('warm-sand');
            applyMenuTheme('warm-sand');
          } else {
            applyArticleTheme('almost-black');
            applyMenuTheme('almost-black');
          }
        } else if (route === 'services') {
          if (
            id === 'section-expertise' ||
            id === 'section-belief' ||
            id === 'section-coaching-approach'
          ) {
            applyMenuTheme('warm-sand');
          } else {
            applyMenuTheme('almost-black');
          }
        } else if (route === 'mentorship') {
          if (id === 'section-get-in-touch') {
            applyArticleTheme('almost-black');
            applyMenuTheme('almost-black');
          } else {
            applyArticleTheme('warm-sand');
            applyMenuTheme('warm-sand');
          }
        } else {
          if (attrTheme) applyArticleTheme(attrTheme);
          if (attrMenuTheme) applyMenuTheme(attrMenuTheme);
        }
        break;
      }
    }
  };

  window.addEventListener('scroll', syncScrollThemes, { passive: true });
  window.addEventListener('resize', syncScrollThemes, { passive: true });
  cleanups.push(() => {
    window.removeEventListener('scroll', syncScrollThemes);
    window.removeEventListener('resize', syncScrollThemes);
  });

  // Refresh ScrollTrigger after setup
  const timer = window.setTimeout(() => {
    ScrollTrigger.refresh();
    syncScrollThemes();
  }, 150);
  cleanups.push(() => window.clearTimeout(timer));

  return () => {
    cleanups.forEach((fn) => fn());
    mm.revert();
    ctx.revert();
  };
}
