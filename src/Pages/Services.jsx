

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import HorizontalScroll from "../components/HorizontalScroll";

const EASE_LUXURY = [0.25, 0.1, 0.25, 1];

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const FADE_UP = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: EASE_LUXURY },
  },
};

const Hero = ({ headingFont, bodyFont, isRtl }) => {
  const { t } = useTranslation();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 0.8], [0, 100]);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center pb-16 lg:pb-28 overflow-hidden"
    >
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("images/28.png")',
          }}
        />
        <div className="absolute inset-0 bg-[#19152E]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#19152E] via-[#19152E]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#19152E]/80 to-transparent rtl:bg-gradient-to-l rtl:from-[#19152E]/80 rtl:to-transparent" />
      </motion.div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 top-[90px]">
        <motion.div
          initial="hidden"
          animate="show"
          variants={STAGGER_CONTAINER}
        >
          <motion.div variants={FADE_UP} className="mb-6">
            <span
              className={`text-[13px] md:text-[14px] font-semibold uppercase text-[#C4A882] ${headingFont} ${isRtl ? "tracking-normal" : "tracking-[0.35em]"}`}
            >
              {t("studioServices.hero.pretitle", "Professional Audio Services")}
            </span>
          </motion.div>

          <motion.h1
            variants={FADE_UP}
            className={`text-6xl sm:text-7xl lg:text-7xl font-bold xl:text-[8rem] leading-[0.95] mb-8 max-w-4xl text-[#ECE5D5] ${headingFont} ${isRtl ? "tracking-normal" : "tracking-wide"}`}
          >
            {t("studioServices.hero.titlePart1", "Sound")}
            <br />
            <span className="text-[#C4A882]">
              {t("studioServices.hero.titlePart2", "Reimagined")}
            </span>
          </motion.h1>

          <motion.div
            variants={FADE_UP}
            className="max-w-lg sm:max-w-xl border-l-2 border-[#C4A882]/40 pl-5 sm:pl-6 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-5 sm:rtl:pr-6"
          >
            <p
              className={`text-[#D8D0C0] font-normal ${bodyFont} ${isRtl ? "text-[20px] sm:text-[23px] leading-[1.8]" : "text-[18px] sm:text-[22px] leading-[1.8]"}`}
            >
              {t(
                "studioServices.hero.desc",
                "A new dimension of audio production crafted for modern sound engineering.",
              )}
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span
          className={`text-[9px] uppercase text-[#A09888] ${headingFont} ${isRtl ? "tracking-normal" : "tracking-[0.4em]"}`}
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
    </section>
  );
};

const Services = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");

  const headingFont = isRtl ? "font-Camel" : "font-Hind_Guntur";
  const bodyFont = isRtl ? "font-adobe_arabic" : "font-Imprima";

  return (
    <div
      className={`bg-[#ECE5D5] text-[#19152E] selection:bg-[#19152E] selection:text-[#ECE5D5] ${bodyFont}`}
    >
      <Hero headingFont={headingFont} bodyFont={bodyFont} isRtl={isRtl} />
      <HorizontalScroll />

      {/* Call To Action */}
      <section
        className="py-12 px-6 bg-[#19152E] text-center relative overflow-hidden"
        style={{
          backgroundImage: 'url("/images/section-contact.jpg")',
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-[#19152E]/70" />
        <div className="relative z-10 max-w-4xl mx-auto mt-8 flex flex-col items-center gap-6">
          <h2
            className={`text-[#ECE5D5] text-5xl lg:text-6xl font-medium mb-7 ${headingFont} ${isRtl ? "tracking-normal leading-[1.3]" : "tracking-wide"}`}
          >
            {t("studioServices.cta.title", "Ready To Create?")}
          </h2>
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#ECE5D5",
              color: "#19152E",
            }}
            whileTap={{ scale: 0.95 }}
            className={`px-10 py-3 bg-[#C4A882] text-[#19152E] font-bold rounded-lg transition-all duration-300 shadow-[0_10px_40px_rgba(196,168,130,0.2)] ${bodyFont} ${isRtl ? "text-[18px] tracking-normal" : "text-[14px] tracking-[0.2em]"}`}
          >
            {t("studioServices.cta.btn", "Contact Us Now")}
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default Services;