'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/gsap';

export function MotionOrchestrator() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    ensureGsapRegistered();

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.05,
      smoothWheel: true,
    });

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let removePointerListener: (() => void) | undefined;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // 1. HERO ENTRANCE CHOREOGRAPHY (Only when #home is mounted)
      const heroSection = document.getElementById('home');
      if (heroSection) {
        const heroLines = heroSection.querySelectorAll<HTMLElement>('[data-hero-line]');
        const heroStaggers = heroSection.querySelectorAll<HTMLElement>('[data-hero-stagger]');
        const heroBlock = heroSection.querySelector<HTMLElement>('[data-hero-block]');
        const heroPhoto = heroSection.querySelector<HTMLElement>('[data-hero-photo]');

        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (heroLines.length > 0) {
          heroTl.from(heroLines, {
            yPercent: 110,
            duration: 0.72,
            stagger: 0.12,
          });
        }
        if (heroStaggers.length > 0) {
          heroTl.from(
            heroStaggers,
            {
              y: 20,
              opacity: 0,
              duration: 0.5,
              stagger: 0.08,
            },
            '-=0.38'
          );
        }
        if (heroBlock) {
          heroTl.from(
            heroBlock,
            {
              scaleY: 0,
              transformOrigin: 'bottom center',
              duration: 0.65,
              ease: 'power2.out',
            },
            '-=0.5'
          );
        }
        if (heroPhoto) {
          heroTl.from(
            heroPhoto,
            {
              y: 36,
              opacity: 0,
              duration: 0.7,
            },
            '-=0.5'
          );
        }
      }

      // 2. MASKED HEADING REVEALS
      const maskEls = gsap.utils.toArray<HTMLElement>('[data-mask-reveal]');
      maskEls.forEach((el) => {
        gsap.from(el, {
          yPercent: 105,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // 3. STANDARD REVEAL UP ELEMENTS
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal-up]');
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // 4. ABOUT ME — WORD-BY-WORD EDITORIAL REVEAL
      const wordContainer = document.querySelector<HTMLElement>('[data-word-reveal]');
      if (wordContainer) {
        const words = wordContainer.querySelectorAll<HTMLElement>('.reveal-word');
        if (words.length > 0) {
          gsap.from(words, {
            opacity: 0.18,
            y: 10,
            duration: 0.4,
            stagger: 0.022,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: wordContainer,
              start: 'top 84%',
              once: true,
            },
          });
        }
      }

      // 5. EDUCATION — SCROLL-DRIVEN TIMELINE LINE & STAGGERED CARDS
      const timeline = document.querySelector<HTMLElement>('[data-timeline]');
      const timelineLine = document.querySelector<HTMLElement>('[data-timeline-line]');
      if (timeline && timelineLine) {
        gsap.fromTo(
          timelineLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 76%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );

        const rows = timeline.querySelectorAll<HTMLElement>('[data-timeline-card]');
        if (rows.length > 0) {
          gsap.from(rows, {
            x: 28,
            opacity: 0,
            duration: 0.55,
            stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 84%',
              once: true,
            },
          });
        }
      }

      // 6. SKILLS BENTO GRID STAGGER
      const bentoGrid = document.querySelector<HTMLElement>('[data-bento-grid]');
      if (bentoGrid) {
        const cards = bentoGrid.querySelectorAll<HTMLElement>('[data-bento-card]');
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 26,
            opacity: 0,
            duration: 0.55,
            stagger: 0.09,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bentoGrid,
              start: 'top 85%',
              once: true,
            },
          });
        }
      }

      // 7. STAGGERED CARD STACKS (Achievements & Contact)
      const cardStacks = gsap.utils.toArray<HTMLElement>('[data-stagger-cards]');
      cardStacks.forEach((stack) => {
        const cards = stack.querySelectorAll<HTMLElement>('[data-stagger-card]');
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 22,
            opacity: 0,
            duration: 0.5,
            stagger: 0.09,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stack,
              start: 'top 88%',
              once: true,
            },
          });
        }
      });

      // 8. THANKS SECTION — ARCH & PORTRAIT ENTRANCE
      const thanksSection = document.getElementById('thanks');
      if (thanksSection) {
        const arch = thanksSection.querySelector<HTMLElement>('[data-thanks-arch]');
        const photo = thanksSection.querySelector<HTMLElement>('[data-thanks-photo]');
        if (arch) {
          gsap.from(arch, {
            scaleY: 0,
            transformOrigin: 'bottom center',
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: thanksSection,
              start: 'top 80%',
              once: true,
            },
          });
        }
        if (photo) {
          gsap.from(photo, {
            y: 32,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: thanksSection,
              start: 'top 80%',
              once: true,
            },
          });
        }
      }

      // 9. SUBTLE FLOATING ILLUSTRATIONS
      const floatEls = gsap.utils.toArray<HTMLElement>('[data-float]');
      floatEls.forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -7 : 7,
          duration: 2.6 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // 10. ROTATING ASTERISKS ON SCROLL
      const asterisks = gsap.utils.toArray<HTMLElement>('[data-asterisk]');
      asterisks.forEach((el, i) => {
        gsap.to(el, {
          rotation: i % 2 === 0 ? 110 : -110,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });

      // 11. DESKTOP-ONLY: PINNED HORIZONTAL PROJECTS (only when cards + shadows fit vertically)
      mm.add('(min-width: 1024px)', () => {
        const pinStage = document.querySelector<HTMLElement>('[data-projects-pin]');
        const viewport = document.querySelector<HTMLElement>('[data-projects-viewport]');
        const track = document.querySelector<HTMLElement>('[data-projects-track]');

        if (!pinStage || !viewport || !track) return;

        const navH =
          document.querySelector<HTMLElement>('.site-nav')?.getBoundingClientRect().height || 68;
        const startOffset = Math.round(navH + 10);

        // Temporarily enable horizontal layout to measure real card + shadow height
        pinStage.dataset.projectsPin = 'horizontal';
        const fitsVertically = pinStage.offsetHeight + startOffset <= window.innerHeight - 10;

        if (!fitsVertically) {
          delete pinStage.dataset.projectsPin;
          const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]');
          cards.forEach((card) => {
            gsap.from(card, {
              y: 24,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                once: true,
              },
            });
          });
          return;
        }

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        if (getScrollDistance() > 20) {
          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: pinStage,
              start: () => `top ${startOffset}px`,
              end: () => `+=${getScrollDistance()}`,
              pin: true,
              scrub: 0.85,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        }

        return () => {
          delete pinStage.dataset.projectsPin;
        };
      });

      // Mobile & Tablet (< 1024px): vertical stagger for project cards
      mm.add('(max-width: 1023px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]');
        cards.forEach((card) => {
          gsap.from(card, {
            y: 24,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          });
        });
      });

      // Pointer parallax ONLY on fine-pointer desktop devices when #home exists
      mm.add('(hover: hover) and (pointer: fine) and (min-width: 1024px)', () => {
        const hero = document.getElementById('home');
        if (!hero) return;

        const parallaxItems = hero.querySelectorAll<HTMLElement>('[data-parallax]');
        if (parallaxItems.length === 0) return;

        const onPointerMove = (e: PointerEvent) => {
          const rect = hero.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          parallaxItems.forEach((item) => {
            const speed = Number(item.dataset.parallax || 0.25) * 28;
            gsap.to(item, {
              x: nx * speed,
              y: ny * speed,
              duration: 0.5,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          });
        };

        hero.addEventListener('pointermove', onPointerMove, { passive: true });
        removePointerListener = () =>
          hero.removeEventListener('pointermove', onPointerMove);
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener('load', refresh, { once: true });

    return () => {
      removePointerListener?.();
      window.removeEventListener('load', refresh);
      mm.revert();
      ctx.revert();
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
