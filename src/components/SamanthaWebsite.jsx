
import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(Observer, useGSAP);

/* ─────────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────────── */

const HeroSection = ({
  heroRef,
  heroOpacity,
  heroScale,
  heroY,
}) => {
  const { t, i18n } = useTranslation();

  const isRtl = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).startsWith("ar");

  const containerRef = useRef(null);
  const slidesRef = useRef([]);
  const observerRef = useRef(null);
  const timelineRef = useRef(null);

  const currentRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const lockedRef = useRef(true);
  const lastActionTimeRef = useRef(0);

  const [current, setCurrent] = useState(0);
  const [locked, setLocked] = useState(true);

  const COOLDOWN_MS = 650;

  /* ─── Slides ─── */

  const slides = [
    {
      id: 1,
      image: "images/27.png",
      pretitle: t(
        "hero.slide1.pretitle",
        "Established 2026 - Damascus"
      ),
      heading: t("hero.slide1.titlePart1", "Art"),
      highlight: t("hero.slide1.titlePart2", "Studio"),
      paragraph: t(
        "hero.slide1.subtitle",
        "Martini Viola delivers premier audio solutions, for a pure acoustic experience."
      ),
      cta: t("hero.slide1.cta", "Book Your Session"),
      ctaLink: "/Contact",
      secondaryCta: t(
        "hero.slide1.secondaryCta",
        "Our Services"
      ),
      secondaryLink: "/Services",
    },
    {
      id: 2,
      image: "images/4.png",
      pretitle: t(
        "hero.slide2.pretitle",
        "Music Production"
      ),
      heading: t(
        "hero.slide2.titlePart1",
        "From Concept"
      ),
      highlight: t(
        "hero.slide2.titlePart2",
        "To Stage"
      ),
      paragraph: t(
        "hero.slide2.subtitle",
        "We transform your artistic vision into reality with cutting-edge technology"
      ),
      cta: t("hero.slide2.cta", "Start Your Plan"),
      ctaLink: "/Contact",
      secondaryCta: t(
        "hero.slide2.secondaryCta",
        "View Our Work"
      ),
      secondaryLink: "/Equipment",
    },
    {
      id: 3,
      image: "images/8.png",
      pretitle: t(
        "hero.slide3.pretitle",
        "Digital Marketing"
      ),
      heading: t(
        "hero.slide3.titlePart1",
        "Let The World"
      ),
      highlight: t(
        "hero.slide3.titlePart2",
        "Hear You"
      ),
      paragraph: t(
        "hero.slide3.subtitle",
        "Tailored campaigns, social media management, and talent scouting."
      ),
      cta: t("hero.slide3.cta", "Get In Touch"),
      ctaLink: "/Contact",
      secondaryCta: t(
        "hero.slide3.secondaryCta",
        "Learn More"
      ),
      secondaryLink: "/About",
    },
  ];

  const totalSlides = slides.length;

  /* ─── Animate Slide In ─── */

  const animateIn = useCallback((index, direction = 1, isIntro = false) => {
    const slide = slidesRef.current[index];

    if (!slide) return null;

    const tl = gsap.timeline({
      paused: true,
      defaults: {
        ease: "power3.out",
      },
    });

    tl.set(
      slide,
      {
        visibility: "visible",
        zIndex: 20,
        pointerEvents: "auto",
      },
      0
    );

    // Keep the background already revealed by the Header intro.
    if (!isIntro) {
      // Cinematic background zoom

      tl.fromTo(
        slide.querySelector(".slide-image-inner"),
        {
          scale: 1.25,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
        },
        0
      );

    }

    // Pretitle

    tl.fromTo(
      slide.querySelector(".slide-scene"),
      {
        y: 16 * direction,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
      },
      0.15
    );

    // Main heading

    tl.fromTo(
      slide.querySelector(".slide-heading"),
      {
        y: 50 * direction,
        opacity: 0,
        rotateX: direction * 8,
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1,
        ease: "power3.out",
      },
      0.3
    );

    // Highlight heading

    tl.fromTo(
      slide.querySelector(".slide-highlight"),
      {
        y: 35 * direction,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
      },
      0.45
    );

    // Description

    tl.fromTo(
      slide.querySelector(".slide-paragraph"),
      {
        y: 25 * direction,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
      },
      0.6
    );

    // Buttons

    tl.fromTo(
      slide.querySelector(".slide-cta"),
      {
        y: 20,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
      },
      0.8
    );

    return tl;
  }, []);

  /* ─── Animate Slide Out ─── */

  const animateOut = useCallback((index, direction) => {
    const slide = slidesRef.current[index];

    if (!slide) return null;

    const tl = gsap.timeline({
      paused: true,
      defaults: {
        ease: "power2.in",
      },
    });

    tl.set(slide, {
      zIndex: 10,
      pointerEvents: "none",
    });

    tl.to(
      slide.querySelector(".slide-image-inner"),
      {
        scale: 1.08,
        opacity: 0,
        duration: 0.9,
      },
      0
    );

    tl.to(
      slide.querySelectorAll(
        ".slide-scene, .slide-heading, .slide-highlight, .slide-paragraph, .slide-cta"
      ),
      {
        y: -35 * direction,
        opacity: 0,
        duration: 0.35,
        stagger: 0.03,
      },
      0
    );

    tl.set(slide, {
      visibility: "hidden",
      zIndex: 0,
    });

    return tl;
  }, []);

  /* ─── Slide Navigation ─── */

  const goTo = useCallback(
    (targetIndex) => {
      const now = Date.now();

      if (
        now - lastActionTimeRef.current < COOLDOWN_MS ||
        isAnimatingRef.current ||
        targetIndex === currentRef.current ||
        targetIndex < 0 ||
        targetIndex >= totalSlides
      ) {
        return;
      }

      lastActionTimeRef.current = now;

      const previousIndex = currentRef.current;

      const direction =
        targetIndex > previousIndex ? 1 : -1;

      isAnimatingRef.current = true;

      currentRef.current = targetIndex;

      setCurrent(targetIndex);

      timelineRef.current?.kill();

      const masterTl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });

      const outTl = animateOut(
        previousIndex,
        direction
      );

      const inTl = animateIn(
        targetIndex,
        direction
      );

      if (outTl) {
        masterTl.add(outTl.paused(false), 0);
      }

      if (inTl) {
        masterTl.add(inTl.paused(false), 0.5);
      }

      timelineRef.current = masterTl;
    },
    [totalSlides, animateIn, animateOut]
  );

  const next = useCallback(() => {
    goTo(currentRef.current + 1);
  }, [goTo]);

  const prev = useCallback(() => {
    goTo(currentRef.current - 1);
  }, [goTo]);

  /* ─── Reset Slides ─── */

  const resetToFirstSlide = useCallback((isIntro = false) => {
    timelineRef.current?.kill();

    slidesRef.current.forEach((slide, index) => {
      if (!slide) return;

      gsap.killTweensOf(
        slide.querySelectorAll("*")
      );

      gsap.set(slide, {
        visibility: index === 0 ? "visible" : "hidden",
        zIndex: index === 0 ? 20 : 0,
        pointerEvents: index === 0 ? "auto" : "none",
      });
    });

    currentRef.current = 0;

    setCurrent(0);

    isAnimatingRef.current = true;

    const tl = animateIn(0, 1, isIntro);

    if (tl) {
      tl.eventCallback("onComplete", () => {
        isAnimatingRef.current = false;
      });

      timelineRef.current = tl;

      tl.play();
    } else {
      isAnimatingRef.current = false;
    }
  }, [animateIn]);

  /* ─── Leave Hero Section ─── */

  const leaveSection = useCallback(() => {
    if (isAnimatingRef.current) return;

    lastActionTimeRef.current = Date.now();

    lockedRef.current = false;

    observerRef.current?.disable();

    setLocked(false);

    requestAnimationFrame(() => {
      window.scrollBy({
        top: window.innerHeight * 0.25,
        behavior: "smooth",
      });
    });
  }, []);

  /* ─── Return To Hero ─── */

  useEffect(() => {
    const handleScroll = () => {
      if (
        !lockedRef.current &&
        window.scrollY < 80
      ) {
        lockedRef.current = true;

        setLocked(true);

        if (currentRef.current !== 0) {
          resetToFirstSlide();
        }

        observerRef.current?.enable();
      }
    };

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, [resetToFirstSlide]);

  /* ─── Wheel & Touch Navigation ─── */

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const isTouchDevice = window.matchMedia(
      "(pointer: coarse)"
    ).matches;

    const handleNavigation = (direction) => {
      if (
        !lockedRef.current ||
        isAnimatingRef.current
      ) {
        return;
      }

      if (
        Date.now() - lastActionTimeRef.current <
        COOLDOWN_MS
      ) {
        return;
      }

      if (direction === "forward") {
        if (
          currentRef.current <
          totalSlides - 1
        ) {
          next();
        } else {
          leaveSection();
        }
      } else {
        prev();
      }
    };

    const observer = Observer.create({
      target: element,

      type: isTouchDevice ? "touch" : "wheel",

      tolerance: 12,

      preventDefault: true,

      wheelSpeed: 0.8,

      lockAxis: true,

      ignore: "a, button, input, textarea, select",

      onChangeY: (self) => {
        if (isTouchDevice) {
          if (self.deltaY < 0) {
            handleNavigation("forward");
          } else if (self.deltaY > 0) {
            handleNavigation("backward");
          }
        } else {
          if (self.deltaY > 0) {
            handleNavigation("forward");
          } else if (self.deltaY < 0) {
            handleNavigation("backward");
          }
        }
      },
    });

    observerRef.current = observer;

    return () => {
      observer.kill();

      observerRef.current = null;
    };
  }, [totalSlides, next, prev, leaveSection]);

  /* ─── Keyboard Navigation ─── */

  useEffect(() => {
    const handleKey = (event) => {
      if (
        !lockedRef.current ||
        event.repeat ||
        event.target?.closest?.(
          "a, button, input, textarea, select, [contenteditable]"
        )
      ) {
        return;
      }

      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowRight" ||
        event.key === " "
      ) {
        event.preventDefault();

        if (isAnimatingRef.current) return;

        if (
          currentRef.current <
          totalSlides - 1
        ) {
          next();
        } else {
          leaveSection();
        }
      }

      if (
        event.key === "ArrowUp" ||
        event.key === "ArrowLeft"
      ) {
        event.preventDefault();

        prev();
      }
    };

    window.addEventListener(
      "keydown",
      handleKey
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [totalSlides, next, prev, leaveSection]);

  /* ─── Focus & Defocus Intro ─── */

  useGSAP(
    () => {
      const container = containerRef.current;
      const hero = container?.closest("[data-viola-hero]");
      if (!hero) return;

      const content = container.querySelectorAll(
        ".slide-scene, .slide-heading, .slide-highlight, .slide-paragraph, .slide-cta"
      );
      const chrome = container.querySelectorAll("[data-viola-hero-chrome]");

      isAnimatingRef.current = true;
      gsap.set(content, { opacity: 0, visibility: "hidden" });
      gsap.set(chrome, { autoAlpha: 0 });

      let started = false;
      let frame = 0;
      let chromeTween;

      const start = () => {
        if (started || hero.dataset.introStatus === "running") return;
        started = true;

        gsap.set(content, { clearProps: "visibility" });

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          gsap.set(content, { clearProps: "opacity,transform" });
          gsap.set(chrome, { clearProps: "opacity,visibility" });
          isAnimatingRef.current = false;
          return;
        }

        resetToFirstSlide(true);
        chromeTween = gsap.to(chrome, {
          autoAlpha: 1,
          duration: 0.6,
          delay: 0.65,
          clearProps: "opacity,visibility",
        });
      };

      const schedule = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(start);
      };

      hero.addEventListener("viola:intro", schedule);
      // Wait for Header layout effects; also works without the intro Header.
      schedule();

      return () => {
        cancelAnimationFrame(frame);
        hero.removeEventListener("viola:intro", schedule);
        chromeTween?.kill();
        timelineRef.current?.kill();
      };
    },
    { scope: containerRef }
  );

  /* ─── Render ─── */

  return (
    <section
      id="top"
      data-viola-hero
      ref={heroRef}
      dir={isRtl ? "rtl" : "ltr"}
      className="relative w-full h-[100dvh] overflow-hidden bg-[#19152E]"
    >
      <div
        ref={containerRef}
        className="relative w-full h-full overflow-hidden"
      >
        {/* ─── Top Progress Bar ─── */}

        <div data-viola-hero-chrome className="absolute top-0 left-0 right-0 z-50 h-[2px] bg-[#ECE5D5]/5">
          <div
            className="h-full bg-[#C9A96E] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${
                ((current + 1) / totalSlides) * 100
              }%`,
            }}
          />
        </div>

        {/* ─── Slides ─── */}

        {slides.map((slide, index) => (
          <div
            key={slide.id}
            ref={(element) => {
              slidesRef.current[index] = element;
            }}
            aria-hidden={current !== index}
            className="absolute inset-0 w-full h-full"
            style={{
              visibility:
                index === 0 ? "visible" : "hidden",
            }}
          >
            {/* ─── Background Image ─── */}

            <motion.div
              style={{
                opacity: heroOpacity,
                scale: heroScale,
                y: heroY,
              }}
              className="absolute inset-0 overflow-hidden"
            >
              <div
                data-viola-background={index === 0 ? "" : undefined}
                className="absolute inset-0"
              >
              <div className="slide-image-inner absolute inset-0 will-change-transform">
                <img
                  src={slide.image}
                  alt=""
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Cinematic Overlay */}

                <div className="absolute inset-0 bg-gradient-to-tl from-[#19152E] via-[#19152E]/90 to-transparent" />
              </div>
              </div>
            </motion.div>

            {/* ─── Content ─── */}

            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-5 sm:px-8 md:px-12 lg:px-16 pt-20 sm:pt-24 pb-24 sm:pb-28 gap-y-2 sm:gap-y-4">
              
              {/* Pretitle */}

              <p
                className={`slide-scene text-[#C9A96E] uppercase shrink-0 ${
                  isRtl
                    ? "font-adobe_arabic text-[18px] sm:text-[22px]"
                    : "font-Hind_Guntur text-[10px] sm:text-[12px] tracking-[0.2em]"
                }`}
              >
                {slide.pretitle}
              </p>

              {/* Heading */}

              <h1
                className={`w-full max-w-[90vw] sm:max-w-[85vw] md:max-w-[75vw] lg:max-w-[70vw] font-bold ${
                  isRtl
                    ? "font-Camel"
                    : "font-Hind_Guntur"
                }`}
              >
                <span
                  className="slide-heading block text-[#ECE5D5] leading-[1.2] pt-3 pb-2"
                  style={{
                    fontSize:
                      "clamp(2.8rem, 8vw, 6rem)",
                  }}
                >
                  {slide.heading}
                </span>

                <span
                  className="slide-highlight block text-[#C9A96E] leading-[1.1] mt-1 sm:mt-2"
                  style={{
                    fontSize:
                      "clamp(2rem, 7vw, 5.8rem)",
                  }}
                >
                  {slide.highlight}
                </span>
              </h1>

              {/* Description */}

              <p
                className={`slide-paragraph w-full max-w-[900px] text-[#ECE5D5]/70 leading-[1.8] text-center py-4 sm:py-6 ${
                  isRtl
                    ? "font-adobe_arabic text-[20px] sm:text-[24px]"
                    : "font-Imprima text-[16px] sm:text-[18px]"
                }`}
              >
                {slide.paragraph}
              </p>

              {/* ─── CTA Buttons ─── */}

              <div className="slide-cta flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                
                {/* Primary Button */}

                <a
                  href={slide.ctaLink}
                  tabIndex={current === index ? 0 : -1}
                  className={`group inline-flex items-center justify-center gap-3 bg-[#C9A96E] text-[#19152E] px-6 sm:px-8 py-3 sm:py-4 font-semibold uppercase transition-all duration-300 hover:bg-[#ECE5D5] hover:scale-[1.02] active:scale-[0.98] ${
                    isRtl
                      ? "font-adobe_arabic text-[19px] sm:text-[22px]"
                      : "font-Imprima text-[12px] tracking-[0.15em]"
                  }`}
                >
                  {slide.cta}

                  <span
                    className={`transition-transform duration-300 ${
                      isRtl
                        ? "group-hover:-translate-x-1"
                        : "group-hover:translate-x-1"
                    }`}
                  >
                    {isRtl ? "←" : "→"}
                  </span>
                </a>

                {/* Secondary Button */}

                <a
                  href={slide.secondaryLink}
                  tabIndex={current === index ? 0 : -1}
                  className={`inline-flex items-center justify-center gap-3 border border-[#ECE5D5]/15 bg-[#ECE5D5]/5 backdrop-blur-md text-[#ECE5D5] px-6 sm:px-8 py-3 sm:py-4 font-semibold uppercase transition-all duration-300 hover:bg-[#ECE5D5]/10 hover:border-[#ECE5D5]/30 ${
                    isRtl
                      ? "font-adobe_arabic text-[19px] sm:text-[22px]"
                      : "font-Imprima text-[12px] tracking-[0.15em]"
                  }`}
                >
                  {slide.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* ─── Bottom Navigation Bar ─── */}

        <div data-viola-hero-chrome className="absolute bottom-0 left-0 right-0 z-30 flex h-[10dvh] sm:h-[11dvh] md:h-[12dvh] items-center justify-between px-5 sm:px-8 md:px-12 lg:px-16 pointer-events-none">
          
          {/* Slide Indicators */}

          <div className="flex items-center gap-3 sm:gap-4 pointer-events-auto">
            <div className="flex items-center gap-2 sm:gap-2.5">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    if (locked) goTo(index);
                  }}
                  aria-label={
                    isRtl
                      ? `انتقل إلى الشريحة ${index + 1}`
                      : `Go to slide ${index + 1}`
                  }
                  aria-current={current === index}
                  className="flex items-center justify-center py-3"
                >
                  <span
                    className={`block h-1.5 sm:h-2 rounded-full transition-all duration-500 ${
                      current === index
                        ? "w-6 sm:w-8 bg-[#C9A96E]"
                        : "w-1.5 sm:w-2 bg-[#ECE5D5]/20 hover:bg-[#ECE5D5]/40"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Slide Counter */}

            <span
              dir="ltr"
              className="hidden md:inline font-mono text-[10px] tracking-[0.15em] text-[#A09888]"
            >
              {String(current + 1).padStart(2, "0")}
              {" / "}
              {String(totalSlides).padStart(2, "0")}
            </span>
          </div>

          {/* Scroll Hint */}

          <span
            className={`text-[#A09888] ${
              isRtl
                ? "font-adobe_arabic text-[15px] sm:text-[17px]"
                : "font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.15em]"
            }`}
          >
            {current === totalSlides - 1
              ? t(
                  "hero.scrollToExplore",
                  isRtl
                    ? "مرر للاستكشاف"
                    : "Scroll to explore"
                )
              : t(
                  "hero.scrollToNavigate",
                  isRtl
                    ? "مرر للتنقل"
                    : "Scroll to navigate"
                )}
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
