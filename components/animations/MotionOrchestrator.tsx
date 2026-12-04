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

    // Reset scroll to top on route change without hash (e.g. navigating to /contact)
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    ensureGsapRegistered();

    // Initialize Lenis smooth scrolling synced with GSAP ticker
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.1,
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
      // 1. HERO ENTRANCE CHOREOGRAPHY (Immediate above-the-fold)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .from('[data-hero-line]', {
          yPercent: 110,
          duration: 0.75,
          stagger: 0.12,
        })
        .from(
          '[data-hero-stagger]',
          {
            y: 22,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          '-=0.4'
        )
        .from(
          '[data-hero-block]',
          {
            scaleY: 0,
            transformOrigin: 'bottom center',
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.55'
        )
        .from(
          '[data-hero-photo]',
          {
            y: 40,
            opacity: 0,
            duration: 0.75,
          },
          '-=0.55'
        );

      // 2. MASKED HEADING REVEALS (Per-section)
      gsap.utils.toArray<HTMLElement>('[data-mask-reveal]').forEach((el) => {
        gsap.from(el, {
          yPercent: 105,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 3. STANDARD REVEAL UP ELEMENTS
      gsap.utils.toArray<HTMLElement>('[data-reveal-up]').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // 4. ABOUT ME — WORD-BY-WORD EDITORIAL REVEAL
      const wordContainer = document.querySelector<HTMLElement>('[data-word-reveal]');
      if (wordContainer) {
        const words = wordContainer.querySelectorAll<HTMLElement>('.reveal-word');
        gsap.from(words, {
          opacity: 0.18,
          y: 10,
          duration: 0.4,
          stagger: 0.025,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wordContainer,
            start: 'top 82%',
            once: true,
          },
        });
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
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );

        const rows = timeline.querySelectorAll<HTMLElement>('[data-timeline-card]');
        gsap.from(rows, {
          x: 32,
          opacity: 0,
          duration: 0.6,
          stagger: 0.16,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 82%',
            once: true,
          },
        });
      }

      // 6. SKILLS BENTO GRID STAGGER & BADGE POP
      const bentoGrid = document.querySelector<HTMLElement>('[data-bento-grid]');
      if (bentoGrid) {
        const cards = bentoGrid.querySelectorAll<HTMLElement>('[data-bento-card]');
        gsap.from(cards, {
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bentoGrid,
            start: 'top 84%',
            once: true,
          },
        });
      }

      // 7. STAGGERED CARD STACKS (Achievements & Contact)
      gsap.utils.toArray<HTMLElement>('[data-stagger-cards]').forEach((stack) => {
        const cards = stack.querySelectorAll<HTMLElement>('[data-stagger-card]');
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.11,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stack,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 8. THANKS SECTION — ARCH & PORTRAIT ENTRANCE
      const thanksSection = document.getElementById('thanks');
      if (thanksSection) {
        gsap.from('[data-thanks-arch]', {
          scaleY: 0,
          transformOrigin: 'bottom center',
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: thanksSection,
            start: 'top 78%',
            once: true,
          },
        });
        gsap.from('[data-thanks-photo]', {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: thanksSection,
            start: 'top 78%',
            once: true,
          },
        });
      }

      // 9. SUBTLE FLOATING ILLUSTRATIONS
      gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -8 : 8,
          duration: 2.6 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // 11. ROTATING ASTERISKS ON SCROLL
      gsap.utils.toArray<HTMLElement>('[data-asterisk]').forEach((el, i) => {
        gsap.to(el, {
          rotation: i % 2 === 0 ? 120 : -120,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section, footer') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });

      // 11. DESKTOP-ONLY: PINNED HORIZONTAL PROJECTS
      mm.add('(min-width: 1024px) and (min-height: 640px)', () => {
        const pinStage = document.querySelector<HTMLElement>('[data-projects-pin]');
        const viewport = document.querySelector<HTMLElement>(
          '[data-projects-viewport]'
        );
        const track = document.querySelector<HTMLElement>('[data-projects-track]');

        if (pinStage && viewport && track) {
          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

          if (getScrollDistance() > 20) {
            gsap.to(track, {
              x: () => -getScrollDistance(),
              ease: 'none',
              scrollTrigger: {
                trigger: pinStage,
                start: 'top 84px',
                end: () => `+=${getScrollDistance()}`,
                pin: true,
                scrub: 0.85,
                invalidateOnRefresh: true,
                anticipatePin: 1,
              },
            });
          }
        }
      });

      // Mobile, Tablet & Short Viewports: clean vertical stagger for project cards
      mm.add('(max-width: 1023px), (max-height: 639px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]');
        cards.forEach((card) => {
          gsap.from(card, {
            y: 28,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          });
        });
      });

      // Pointer parallax ONLY on fine-pointer desktop devices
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
            const speed = Number(item.dataset.parallax || 0.25) * 35;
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

    // Refresh ScrollTrigger once fonts and images settle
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
