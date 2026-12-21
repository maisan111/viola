
import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LuxuryAbout() {
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage || i18n.language || "en";
  const isRtl = language.startsWith("ar");

  // ─────────────────────────────────────────────
  // Content
  // ─────────────────────────────────────────────

  const headlineLead = t("about.titlePart1", "The Art of");

  const headlineHighlight = t(
    "about.titlePart2",
    "Pure Sound"
  );

  const features = [
    t("about.features.premium", "Premium Acoustics"),
    t("about.features.analog", "Analog & Digital"),
    t("about.features.mastering", "Mastering Suite"),
    t("about.features.distribution", "Global Distribution"),
  ];

  // ─────────────────────────────────────────────
  // References
  // ─────────────────────────────────────────────

  const sectionRef = useRef(null);
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);

  const labelRef = useRef(null);
  const headlineRef = useRef(null);
  const bodyRef = useRef(null);

  const featuresRef = useRef(null);
  const lineRef = useRef(null);
  const ctaRef = useRef(null);

  const letterboxTopRef = useRef(null);
  const letterboxBottomRef = useRef(null);

  // ─────────────────────────────────────────────
  // GSAP — Cinematic Reveal
  // ─────────────────────────────────────────────

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "bottom 60%",
              toggleActions: "play none none none",
            },
          });

          // 01 — Cinematic letterbox opening

          tl.fromTo(
            letterboxTopRef.current,
            {
              scaleY: 1,
            },
            {
              scaleY: 0,
              duration: 0.9,
              ease: "power4.inOut",
              transformOrigin: "top",
            }
          ).fromTo(
            letterboxBottomRef.current,
            {
              scaleY: 1,
            },
            {
              scaleY: 0,
              duration: 0.9,
              ease: "power4.inOut",
              transformOrigin: "bottom",
            },
            "<"
          );

          // 02 — Section label reveal

          tl.from(
            labelRef.current,
            {
              y: 20,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.5"
          );

          // 03 — Image mask reveal

          tl.fromTo(
            imageContainerRef.current,
            {
              clipPath: "inset(100% 0% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.2,
              ease: "power4.inOut",
            },
            "-=0.4"
          );

          // 04 — Image parallax

          gsap.fromTo(
            imageRef.current,
            {
              yPercent: 0,
            },
            {
              yPercent: -15,
              ease: "none",
              scrollTrigger: {
                trigger: imageContainerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );

          // 05 — Headline word-by-word reveal

          const words =
            headlineRef.current?.querySelectorAll(".about-word");

          if (words?.length) {
            tl.from(
              words,
              {
                y: 60,
                opacity: 0,
                rotateX: -40,
                transformOrigin: "50% 100%",
                duration: 1,
                stagger: 0.05,
                ease: "power3.out",
              },
              "-=0.8"
            );
          }

          // 06 — Body paragraphs reveal

          const paragraphs =
            bodyRef.current?.querySelectorAll(".about-body-line");

          if (paragraphs?.length) {
            tl.from(
              paragraphs,
              {
                y: 30,
                opacity: 0,
                duration: 0.9,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.6"
            );
          }

          // 07 — Animated divider

          tl.fromTo(
            lineRef.current,
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              duration: 1,
              ease: "power3.inOut",
              transformOrigin: isRtl
                ? "right center"
                : "left center",
            },
            "-=0.6"
          );

          // 08 — Features reveal

          const cells =
            featuresRef.current?.querySelectorAll(
              ".about-feature-cell"
            );

          if (cells?.length) {
            tl.from(
              cells,
              {
                y: 20,
                opacity: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: "power3.out",
              },
              "-=0.4"
            );
          }

          // 09 — CTA reveal

          tl.from(
            ctaRef.current,
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
            },
            "-=0.3"
          );
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    // Accessibility — Reduced motion

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(
        [
          letterboxTopRef.current,
          letterboxBottomRef.current,
        ],
        {
          scaleY: 0,
        }
      );
    });

    return () => mm.revert();
  }, [language, isRtl]);

  // ─────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────

  return (
    <section
      id="about"
      ref={sectionRef}
      dir={isRtl ? "rtl" : "ltr"}
      className="
        relative
        overflow-hidden
        bg-[#ECE5D5]
        px-6
        py-24
        text-[#19152E]
        md:px-12
        lg:py-28
      "
    >
      {/* ── Cinematic Letterbox — Top ── */}

      <div
        ref={letterboxTopRef}
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-x-0 top-0
          z-20 h-10
          origin-top scale-y-0
          bg-[#19152E]
          md:h-16
        "
      />

      {/* ── Cinematic Letterbox — Bottom ── */}

      <div
        ref={letterboxBottomRef}
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-x-0 bottom-0
          z-20 h-10
          origin-bottom scale-y-0
          bg-[#19152E]
          md:h-16
        "
      />

      {/* ── Subtle Background Grid ── */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          opacity-[0.03]
        "
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              #19152E 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              #19152E 1px,
              transparent 1px
            )
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* ── Main Container ── */}

      <div className="relative mx-auto max-w-7xl">
        <div
          className="
            grid grid-cols-1
            items-start
            gap-12
            md:gap-16
            lg:grid-cols-12
            lg:gap-12
          "
        >
          {/* ══════════════════════════════════
              IMAGE COLUMN
          ══════════════════════════════════ */}

          <div className="lg:col-span-5">
            <div
              ref={imageContainerRef}
              className="
                relative
                aspect-[3/4]
                overflow-hidden
                bg-[#19152E]/5
                md:aspect-[4/5]
              "
            >
              {/* Parallax Image Wrapper */}

              <div
                ref={imageRef}
                className="
                  absolute
                  inset-x-0 top-0
                  h-[120%] w-full
                  will-change-transform
                "
              >
                <img
                  src="/images/m.jpg"
                  alt="Martini Viola Studio"
                  loading="lazy"
                  decoding="async"
                  className="
                    block
                    h-full w-full
                    object-cover
                    object-center
                  "
                />
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════
              CONTENT COLUMN
          ══════════════════════════════════ */}

          <div
            className="
              flex flex-col
              justify-center
              lg:col-span-7
              lg:ps-8
            "
          >
            {/* ── Section Label ── */}

            <div
              ref={labelRef}
              className="mb-6 flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#B8895F]"
              />

              <span
                className={`
                  font-medium
                  text-[#B8895F]
                  ${
                    isRtl
                      ? "font-adobe_arabic text-[17px]"
                      : "font-Imprima text-[11px] uppercase tracking-[0.2em]"
                  }
                `}
              >
                {t(
                  "about.pretitle",
                  "Est. 2026 — Damascus"
                )}
              </span>
            </div>

            {/* ── Headline ── */}

            <h2
              ref={headlineRef}
              aria-label={`${headlineLead} ${headlineHighlight}`}
              className="text-[#19152E]"
              style={{
                perspective: "1000px",
              }}
            >
              {/* Headline — First Line */}

              <span
                aria-hidden="true"
                className={`
                  block
                  overflow-hidden
                  font-light
                  leading-snug
                  text-[#19152E]/60
                  text-[clamp(1.15rem,2.2vw,1.5rem)]
                  ${
                    isRtl
                      ? "font-adobe_arabic tracking-normal"
                      : "font-Imprima tracking-tight"
                  }
                `}
              >
                {headlineLead
                  .split(/\s+/)
                  .map((word, index) => (
                    <span
                      key={index}
                      className="about-word me-[0.25em] inline-block"
                    >
                      {word}
                    </span>
                  ))}
              </span>

              {/* Headline — Highlight */}

              <span
                aria-hidden="true"
                className={`
                  mt-4 block
                  font-medium
                  leading-[1.2]
                  text-[#DEB479]
                  text-[clamp(2rem,4.4vw,3.75rem)]
                  ${
                    isRtl
                      ? "font-Camel tracking-normal"
                      : "font-Hind_Guntur tracking-tight"
                  }
                `}
              >
                <span className="about-word inline-block">
                  {headlineHighlight}
                </span>
              </span>
            </h2>

            {/* ── Body Content ── */}

            <div
              ref={bodyRef}
              className="
                mb-8 mt-10
                max-w-2xl
                space-y-6
              "
            >
              <p
                className={`
                  about-body-line
                  text-lg
                  leading-relaxed
                  text-[#19152E]/60
                  md:text-xl
                  ${
                    isRtl
                      ? "font-adobe_arabic font-normal"
                      : "font-Imprima font-light"
                  }
                `}
              >
                {t(
                  "about.desc1",
                  "Where heritage meets modern engineering. We don't just record audio we capture the soul of every performance in its most authentic form."
                )}
              </p>

              <p
                className={`
                  about-body-line
                  text-lg
                  leading-relaxed
                  text-[#19152E]/60
                  md:text-xl
                  ${
                    isRtl
                      ? "font-adobe_arabic font-normal"
                      : "font-Imprima font-light"
                  }
                `}
              >
                {t(
                  "about.desc2",
                  "From high-fidelity recording to global distribution, our studio provides a complete ecosystem for artists who refuse to compromise on quality."
                )}
              </p>
            </div>

            {/* ── Animated Divider ── */}

            <div
              ref={lineRef}
              aria-hidden="true"
              className="
                h-px w-full
                bg-[#19152E]/15
              "
            />

            {/* ── Features Strip ── */}

            <div
              ref={featuresRef}
              className="
                grid grid-cols-2
                gap-x-6 gap-y-8
                pt-8
                sm:grid-cols-4
                sm:gap-x-0
              "
            >
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`
                    about-feature-cell
                    min-w-0
                    ${
                      index !== 0
                        ? "sm:border-s sm:border-[#19152E]/15 sm:ps-4"
                        : ""
                    }
                    ${
                      index !== features.length - 1
                        ? "sm:pe-4"
                        : ""
                    }
                  `}
                >
                  {/* Feature Index */}

                  <span
                    aria-hidden="true"
                    className="
                      block
                      font-mono
                      text-[10px]
                      tracking-[0.2em]
                      text-[#B8895F]
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Feature Name */}

                  <span
                    className={`
                      mt-2 block
                      text-lg
                      leading-snug
                      text-[#19152E]
                      ${
                        isRtl
                          ? "font-adobe_arabic"
                          : "font-Hind_Guntur"
                      }
                    `}
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* ── CTA ── */}

            <div ref={ctaRef} className="mt-12">
              <a
                href="/About"
                className={`
                  group
                  relative
                  inline-flex
                  items-center
                  gap-6
                  overflow-hidden
                  border-b
                  border-[#19152E]/30
                  pb-3
                  text-[#19152E]
                  transition-colors
                  duration-300
                  hover:text-[#B8895F]
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#B8895F]
                  ${
                    isRtl
                      ? "font-adobe_arabic text-[18px]"
                      : "font-Imprima text-[13px] uppercase tracking-[0.2em]"
                  }
                `}
              >
                <span>
                  {t("about.cta", "Read More")}
                </span>

                <svg
                  aria-hidden="true"
                  className={`
                    h-5 w-5
                    transition-transform
                    duration-500
                    ${
                      isRtl
                        ? "rotate-180 group-hover:-translate-x-1"
                        : "group-hover:translate-x-1"
                    }
                  `}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 12h17m-7-7 7 7-7 7"
                  />
                </svg>

                {/* Animated Underline */}

                <span
                  aria-hidden="true"
                  className="
                    absolute
                    inset-x-0 bottom-0
                    h-px
                    origin-left
                    scale-x-0
                    bg-[#B8895F]
                    transition-transform
                    duration-500
                    group-hover:scale-x-100
                    rtl:origin-right
                  "
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
