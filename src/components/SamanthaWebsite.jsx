


import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

/* ─── Animation Variants ─── */
const FADE_UP = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.4, ease: "easeIn" },
  },
};

const SLIDE_IMAGE = {
  initial: { opacity: 0, scale: 1.08 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.4, ease: [0.43, 0.13, 0.23, 0.96] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.8, ease: "easeInOut" },
  },
};

/* ─── Component ─── */
const HeroSection = ({ heroRef, heroOpacity, heroScale, heroY }) => {
  const [current, setCurrent] = useState(0);
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");

  const slides = [
    {
      id: 1,
      image: "images/27.png",
      pretitle: t("hero.slide1.pretitle", "Established 2026 - Damascus"),
      title: (
        <>
          {t("hero.slide1.titlePart1", "Art")} <n />
          <span className="text-[#C9A96E]">
            {t("hero.slide1.titlePart2", "Studio")}
          </span>
        </>
      ),
      subtitle: t(
        "hero.slide1.subtitle",
        "Martini Viola delivers premier audio solutions, for a pure acoustic experience.",
      ),
      cta: t("hero.slide1.cta", "Book Your Session"),
      ctaLink: "/Contact",
      secondaryCta: t("hero.slide1.secondaryCta", "Our Services"),
      secondaryLink: "/Services",
    },
    {
      id: 2,
      image: "images/4.png",
      pretitle: t("hero.slide2.pretitle", "Music Production"),
      title: (
        <>
          {t("hero.slide2.titlePart1", "From Concept")} <n />
          <span className="text-[#C9A96E]">
            {t("hero.slide2.titlePart2", "To Stage")}
          </span>
        </>
      ),
      subtitle: t(
        "hero.slide2.subtitle",
        "We transform your artistic vision into reality with cutting-edge technology",
      ),
      cta: t("hero.slide2.cta", "Start Your Plan"),
      ctaLink: "/Contact",
      secondaryCta: t("hero.slide2.secondaryCta", "View Our Work"),
      secondaryLink: "/Equipment",
    },
    {
      id: 3,
      image: "images/8.png",
      pretitle: t("hero.slide3.pretitle", "Digital Marketing"),
      title: (
        <>
          {t("hero.slide3.titlePart1", "Let The World")} <n />
          <span className="text-[#C9A96E]">
            {t("hero.slide3.titlePart2", "Hear You")}
          </span>
        </>
      ),
      subtitle: t(
        "hero.slide3.subtitle",
        "Tailored campaigns, social media management, and talent scouting.",
      ),
      cta: t("hero.slide3.cta", "Get In Touch"),
      ctaLink: "/Contact",
      secondaryCta: t("hero.slide3.secondaryCta", "Learn More"),
      secondaryLink: "/About",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[current];

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[100dvh] flex items-center overflow-hidden bg-[#19152E]"
    >
      {/* ── Background Layer ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          variants={SLIDE_IMAGE}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute inset-0 z-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          {/* Multi-layer overlay for depth and readability */}
          <div className="absolute inset-0 bg-[#19152E]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#19152E] via-[#19152E]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#19152E]/85 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* ── Content Layer ── */}
      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pt-28 md:pt-36 pb-32 md:pb-40">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate="show"
            exit="exit"
            className="w-full max-w-3xl"
          >
            {/* Pretitle */}
            <motion.div variants={FADE_UP} className="mb-5 md:mb-7">
              <span
                className={`inline-block text-[0.65rem] sm:text-[0.75rem] md:text-[0.85rem] font-semibold uppercase tracking-[0.3em] text-[#C9A96E] ${
                  isRtl
                    ? "font-adobe_arabic text-[1.1rem] md:text-[1.25rem]"
                    : "font-Hind_Guntur"
                }`}
              >
                {slide.pretitle}
              </span>
              <div className="mt-3 h-[1px] w-12 bg-[#C9A96E]/60" />
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={FADE_UP}
              className={`text-[60px]  md:text-[70px] lg:text-[85px] xl:text-[96px] font-bold leading-[1.05] md:leading-[1.02] mb-6 md:mb-8 text-[#ECE5D5] ${
                isRtl
                  ? "font-Camel tracking-normal"
                  : "font-Hind_Guntur tracking-tight"
              }`}
            >
              {slide.title}
            </motion.h1>

            {/* Subtitle with accent border */}
            <motion.div
              variants={FADE_UP}
              className={`mb-10 md:mb-12 ${
                isRtl ? "border-r-2" : "border-l-2"
              } border-[#C9A96E]/40 px-5 sm:px-6`}
            >
              <p
                className={`text-[20px]  lg:text-[22px] text-[#ECE5D5]/75 leading-[1.7] font-normal max-w-3xl ${
                  isRtl
                    ? "font-adobe_arabic text-[1.25rem] md:text-[1.4rem]"
                    : "font-Imprima"
                }`}
              >
                {slide.subtitle}
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={FADE_UP}
              className="flex  gap-4 w-full sm:w-auto mb-6"
            >
              {/* Primary CTA */}
              <a
                href={slide.ctaLink}
                className={`group relative flex items-center rounded-md justify-center w-full sm:w-auto sm:min-w-[14rem] h-12 md:h-14 px-1 lg:px-8  bg-[#C9A96E] text-[#19152E] font-semibold uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_8px_40px_rgba(201,169,110,0.35)] hover:-translate-y-0.5 ${
                  isRtl
                    ? "tracking-normal font-adobe_arabic text-[20px] md:text-[23px]"
                    : "tracking-[0.2em] font-Imprima text-[12px] md:text-[15px]"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {slide.cta}
               
                </span>
                <span className="absolute inset-0 bg-[#ECE5D5] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              </a>

              {/* Secondary CTA */}
              <a
                href={slide.secondaryLink}
                className={`group flex items-center justify-center rounded-md w-full sm:w-auto sm:min-w-[13rem] h-12 md:h-14 px-7 border border-[#ECE5D5]/25 text-[#ECE5D5]/90 font-semibold uppercase transition-all duration-400 hover:bg-[#ECE5D5]/10 hover:border-[#ECE5D5]/50 hover:text-[#ECE5D5] ${
                  isRtl
                    ? "tracking-normal font-adobe_arabic text-[20px] md:text-[23px]"
                    : "tracking-[0.2em] font-Imprima text-[12px] md:text-[15px]"
                }`}
              >
                {slide.secondaryCta}
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Slide Navigation Dots ── */}
      <div className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 mb-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className="group relative flex items-center justify-center p-1"
            aria-label={`Go to slide ${index + 1}`}
          >
            <span
              className={`block h-[2px] rounded-full transition-all duration-700 ease-out ${
                index === current
                  ? "w-10 bg-[#C9A96E]"
                  : "w-4 bg-[#ECE5D5]/25 group-hover:bg-[#ECE5D5]/50"
              }`}
            />
          </button>
        ))}
      </div>

      {/* ── Scroll Indicator ── */}
       <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 "
          >
            <span
              className={`text-[9px] uppercase text-[#A09888]  ${isRtl ? "tracking-normal" : "tracking-[0.4em]"}`}
            >
              {t("studioServices.hero.scroll", "Scroll")}
            </span>
            <div className="w-[1px] h-8 bg-[#C4A882]/40 relative overflow-hidden">
              <motion.div
                animate={{ y: [0, 32, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="w-full h-1/2 bg-[#C4A882] absolute top-0"
              />
            </div>
          </motion.div>

      {/* ── Ambient Decorative Elements ── */}
      <div className="absolute top-1/4 right-0 w-[40vw] h-[40vw] bg-[#C9A96E]/3 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-[#19152E]/80 rounded-full blur-[100px] pointer-events-none z-0" />
    </section>
  );
};

export default HeroSection;
