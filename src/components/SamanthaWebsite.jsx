
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion"; // تعتمد على الحزمة المثبتة لديك framer-motion
import { useTranslation } from "react-i18next";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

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
          <span className="text-[#C19A6B]">{t("hero.slide1.titlePart2", "Studio")}</span>
        </>
      ),
      subtitle: t("hero.slide1.subtitle", "Martini Viola delivers premier audio solutions, for a pure acoustic experience."),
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
          <span className="text-[#C19A6B]">{t("hero.slide2.titlePart2", "To Stage")}</span>
        </>
      ),
      subtitle: t("hero.slide2.subtitle", "We transform your artistic vision into reality with cutting-edge technology"),
      cta: t("hero.slide2.cta", "Start Your Project"),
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
          <span className="text-[#C19A6B]">{t("hero.slide3.titlePart2", "Hear You")}</span>
        </>
      ),
      subtitle: t("hero.slide3.subtitle", "Tailored campaigns, social media management, and talent scouting."),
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
      className="relative w-full h-screen flex items-center pb-16 lg:pb-28 overflow-hidden bg-black"
      
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131211] via-[#131211]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-e from-[#131211]/80 via-[#131211]/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 mt-28 md:mt-36">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full"
          >
            {/* Pretitle */}
            <motion.div variants={FADE_UP} className="mb-4 md:mb-6">
              <span className={`text-[11px] md:text-[13px] font-semibold uppercase tracking-[0.35em] text-[#DEB479] ${isRtl ? 'font-adobe_arabic text-[18px] md:text-[21px] lg:text-[20px]' : 'font-Hind_Guntur'}`}>
                {slide.pretitle}
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={FADE_UP}
              className={`text-[62px] sm:text-[73px] lg:text-7xl font-bold xl:text-[7rem] leading-[1.2] md:leading-[1.1] mb-6 md:mb-8 max-w-4xl text-[#d8d6d6] ${
                isRtl ? "font-Camel tracking-normal" : "font-Hind_Guntur tracking-wides"
              }`}
            >
              {slide.title}
            </motion.h1>

            <motion.div
              variants={FADE_UP}
              className="max-w-lg sm:max-w-2xl border-s-2 border-[#DEB479]/40 ps-5 sm:ps-6 mb-8 md:mb-10"
            >
              <p className={`text-[16px] sm:text-[21px] text-[#b5b3b3] leading-[1.7] font-normal ${
                isRtl ? "font-adobe_arabic text-[24px] md:text-[25px] lg:text-[27px]" : "font-Imprima"
              }`}>
                {slide.subtitle}
              </p>
            </motion.div>

            <motion.div
              variants={FADE_UP}
              className="flex flex-row gap-4 w-full sm:w-auto"
            >
              <a
                href={slide.ctaLink}
                className={`group relative flex items-center justify-center w-full lg:w-56 h-12 px-3 bg-[#DEB479] text-black text-sm font-semibold uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(222,180,121,0.5)] ${isRtl ? 'tracking-normal font-adobe_arabic text-[24px]' : 'tracking-widest font-Imprima'}`}
              >
                <div className={`absolute inset-0 bg-[#C19A6B] transform ${isRtl ? 'translate-x-full' : '-translate-x-full'} group-hover:translate-x-0 transition-transform duration-500 ease-out`} />
                <span className="relative z-10">{slide.cta}</span>
              </a>

              <a
                href={slide.secondaryLink}
                className={`flex items-center justify-center w-full lg:w-56 h-12 border border-white/20 text-[#d8d6d6] text-sm font-semibold uppercase hover:bg-white hover:text-black transition-all duration-300 ${isRtl ? 'tracking-normal font-adobe_arabic text-[24px]' : 'tracking-widest font-Imprima'}`}
              >
                {slide.secondaryCta}
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-[3px] transition-all duration-500 rounded-full ${
              index === current
                ? "w-8 bg-[#DEB479]"
                : "w-3 bg-white/20 hover:bg-white/50"
            }`}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className={` uppercase text-[#AAA] ${isRtl ? 'tracking-normal font-adobe_arabic text-[14px]' : 'tracking-[0.4em] font-Imprima text-[9px]'}`}>
          {t("hero.scroll", "Scroll")}
        </span>
        <div className="w-[1px] h-8 bg-[#DDD]/30 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 32, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2.5,
              ease: "easeInOut",
            }}
            className="w-full h-1/2 bg-[#DEB479] absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;