
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Gem,
  Target,
  Heart,
  Lightbulb,
  ChevronRight,
  ShieldCheck,
  ArrowDown,
  Sparkles,
} from "lucide-react";

const EASE_LUXURY = [0.25, 0.1, 0.25, 1];

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const FADE_UP = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: EASE_LUXURY },
  },
};

const About = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");
  const heroRef = useRef(null);

  const headingFont = isRtl ? "font-Camel" : "font-Hind_Guntur";
  const bodyFont = isRtl ? "font-adobe_arabic" : "font-Imprima";

  const VALUES = [
    {
      title: t("studioAbout.values.items.0.title", "Excellence"),
      desc: t(
        "studioAbout.values.items.0.desc",
        "We do not settle for traditional standards, but rather strive to provide the highest levels of sound purity in every project we oversee.",
      ),
      icon: Gem,
    },
    {
      title: t("studioAbout.values.items.1.title", "Accuracy"),
      desc: t(
        "studioAbout.values.items.1.desc",
        "We pay attention to the smallest details of sound, and we fine-tune our equipment to capture the true tone of the performance with perfect clarity.",
      ),
      icon: Target,
    },
    {
      title: t("studioAbout.values.items.2.title", "Passion"),
      desc: t(
        "studioAbout.values.items.2.desc",
        "We handle every project with the utmost responsibility to ensure the delivery of a complete work that meets the required specifications.",
      ),
      icon: Heart,
    },
    {
      title: t("studioAbout.values.items.3.title", "Innovation"),
      desc: t(
        "studioAbout.values.items.3.desc",
        "We follow modern methods in sound engineering that combine processing quality with the speed of digital production tools.",
      ),
      icon: Lightbulb,
    },
  ];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.08]);
  const heroY = useTransform(scrollYProgress, [0, 0.7], [0, 80]);

  return (
    <div className={`overflow-x-hidden ${bodyFont} bg-[#ECE5D5]`}>
      {/* ─── HERO SECTION ─── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center pb-20 lg:pb-32 overflow-hidden"
      >
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="absolute inset-0 z-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{ backgroundImage: 'url("images/27.png")' }}
          />
          {/* Layered gradient overlays for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#19152E]/60 via-[#19152E]/40 to-[#19152E]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#19152E] via-transparent to-[#19152E]/30" />
          <div className="absolute inset-0 bg-[#19152E]/20" />
        </motion.div>

        {/* Decorative ambient orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#ECE5D5]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-[#D4C4A8]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <motion.div
            initial="hidden"
            animate="show"
            variants={STAGGER_CONTAINER}
          >
            <motion.div variants={FADE_UP} className="mb-8">
              <div className="flex items-center gap-4">
                {/* <div className="h-[1px] w-12 bg-[#ECE5D5]/40" /> */}
                <span
                  className={`text-[11px] md:text-[13px] font-semibold uppercase text-[#ECE5D5]/80 ${headingFont} ${
                    isRtl ? "tracking-normal" : "tracking-[0.35em]"
                  }`}
                >
                  {t(
                    "studioAbout.hero.pretitle",
                    "Established 2026 - Damascus",
                  )}
                </span>
              </div>
            </motion.div>

            <motion.h1
              variants={FADE_UP}
              className="text-6xl sm:text-7xl lg:text-8xl xl:text-[8.5rem] font-bold tracking-widest font-Computerist leading-[0.9] mb-10 max-w-4xl text-[#ECE5D5]"
            >
              Martini <br />
              <span className="text-[#D4C4A8]">
                Vi
                <span className="font-sans text-[80px] font-semibold lg:text-[140px]">
                  o
                </span>
                la
              </span>
            </motion.h1>

            <motion.div
              variants={FADE_UP}
              className="max-w-xl sm:max-w-2xl border-l border-[#ECE5D5]/30 pl-6 sm:pl-8 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-6 sm:rtl:pr-8"
            >
              <p
                className={`text-[#ECE5D5]/85 font-light ${bodyFont} ${
                  isRtl
                    ? "text-[21px] sm:text-[27px] leading-[1.8]"
                    : "text-[16px] sm:text-[20px] leading-[1.8]"
                }`}
              >
                {t(
                  "studioAbout.hero.desc",
                  "Martini Viola is a premier audio engineering company specializing in high sound solutions. We blend classic audio heritage with modern digital innovations to deliver a pure, acoustic experience.",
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

      {/* ─── VISION & MISSION ─── */}
      <section className="relative py-28  px-6 sm:px-10 lg:px-16 bg-[#ECE5D5] overflow-hidden">
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_1px_1px,#19152E_1px,transparent_0)] bg-[length:40px_40px]" />
        </div>

        <div className="max-w-[1300px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-28 xl:gap-40">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: EASE_LUXURY }}
            >
              <div className="flex items-center gap-4 mb-8 lg:mb-10">
                <Sparkles
                  className="w-4 h-4 text-[#19152E]/30"
                  strokeWidth={2}
                />
                <span
                  className={`text-[11px] font-bold uppercase text-[#19152E]/50 ${headingFont} ${
                    isRtl ? "tracking-normal" : "tracking-[0.3em]"
                  }`}
                >
                  {t("studioAbout.vision.pretitle", "The Vision")}
                </span>
                <div className="h-[1px] flex-1 bg-[#19152E]/10" />
              </div>
              <h2
                className={`text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8 lg:mb-10 ${headingFont} ${
                  isRtl ? "leading-[1.3]" : "leading-[1.1]"
                } text-[#19152E]`}
              >
                {t("studioAbout.vision.titlePart1", "Innovating a")}{" "}
                <span className="text-[#6B6380] font-normal">
                  {t("studioAbout.vision.titlePart2", "performance standard")}
                </span>
              </h2>
              <p
                className={`text-[#19152E]/70 font-light max-w-lg ${bodyFont} ${
                  isRtl
                    ? "text-[21px] sm:text-[26px] leading-[1.9]"
                    : "text-[17px] sm:text-[19px] leading-[1.9]"
                }`}
              >
                {t(
                  "studioAbout.vision.desc",
                  "To be the premier and inspiring destination for sound purity, and to create a future where every work is recorded to the highest standards of accuracy and technical professionalism.",
                )}
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: 0.15, ease: EASE_LUXURY }}
              className="lg:mt-24 xl:mt-32"
            >
              <div className="flex items-center gap-4 mb-8 lg:mb-10">
                <Sparkles
                  className="w-4 h-4 text-[#19152E]/30"
                  strokeWidth={2}
                />
                <span
                  className={`text-[11px] font-bold uppercase text-[#19152E]/50 ${headingFont} ${
                    isRtl ? "tracking-normal" : "tracking-[0.3em]"
                  }`}
                >
                  {t("studioAbout.mission.pretitle", "The Mission")}
                </span>
                <div className="h-[1px] flex-1 bg-[#19152E]/10" />
              </div>
              <h2
                className={`text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8 lg:mb-10 ${headingFont} ${
                  isRtl ? "leading-[1.3]" : "leading-[1.1]"
                } text-[#19152E]`}
              >
                {t("studioAbout.mission.titlePart1", "Enhancing")}{" "}
                <span className="text-[#6B6380] font-normal">
                  {t("studioAbout.mission.titlePart2", "vocal performance")}
                </span>
              </h2>
              <p
                className={`text-[#19152E]/70 font-light max-w-lg ${bodyFont} ${
                  isRtl
                    ? "text-[21px] sm:text-[26px] leading-[1.9]"
                    : "text-[17px] sm:text-[19px] leading-[1.9]"
                }`}
              >
                {t(
                  "studioAbout.mission.desc",
                  "We are committed to providing artists with the best audio processing environment and the latest technologies, to ensure their work is produced with precision and professional quality.",
                )}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── VALUES SECTION ─── */}
      <section className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16 bg-[#19152E] overflow-hidden">
        <motion.div className="absolute inset-0 scale-110 will-change-transform">
          {/* Background image — replace with your own asset */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/11970796/pexels-photo-11970796.jpeg?auto=compress&cs=tinysrgb&w=2400')`,
            }}
          />
          {/* Cinematic darkening stack */}
          <div className="absolute inset-0 bg-[#19152E]/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#19152E]/70 via-transparent to-[#19152E]/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#19152E]/50 via-transparent to-[#19152E]/50" />
        </motion.div>

        {/* Ambient background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#ECE5D5]/[0.03] rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#6B6380]/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-[1300px] mx-auto relative z-10">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-20 sm:mb-24 lg:mb-32 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE_LUXURY }}
            >
              <div className="flex items-center gap-3 mb-5 lg:mb-7">
                <div className="h-[1px] w-8 bg-[#ECE5D5]/20" />
                <span
                  className={`text-[11px] font-bold uppercase text-[#ECE5D5]/40 ${headingFont} ${
                    isRtl ? "tracking-normal" : "tracking-[0.3em]"
                  }`}
                >
                  {t("studioAbout.values.pretitle", "What We Stand For")}
                </span>
              </div>
              <h2
                className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight ${headingFont} ${
                  isRtl ? "leading-[1.2]" : "leading-[1.05]"
                } text-[#ECE5D5]`}
              >
                {t("studioAbout.values.titlePart1", "Our Core")}{" "}
                <span className="text-[#D4C4A8]">
                  {t("studioAbout.values.titlePart2", "Values")}
                </span>
              </h2>
            </motion.div>

            {/* <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: EASE_LUXURY }}
              className={`text-[#ECE5D5]/40 max-w-md lg:text-right ${bodyFont} ${
                isRtl ? "text-[17px]" : "text-[15px] sm:text-[16px]"
              } leading-relaxed`}
            >
              {t(
                "studioAbout.values.subtitle",
                "The principles that guide every decision and every project we undertake.",
              )}
            </motion.p> */}
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {VALUES.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.9,
                    delay: i * 0.12,
                    ease: EASE_LUXURY,
                  }}
                  className="group relative"
                >
                  <div
                    className="relative h-full p-8 sm:p-10 rounded-2xl overflow-hidden
                    backdrop-blur-xl
                     bg-gradient-to-br from-[#19152E]/10 via-[#1F1A38]/10 to-[#19152E]/30
                     border border-[#ECE5D5]/[0.08]
                     shadow-[0_1px_0_0_rgba(236,229,213,0.04)_inset]
                     transition-all duration-700 ease-out
                     group-hover:-translate-y-1.5
                     group-hover:border-[#C9A876]/25
                     group-hover:shadow-[0_20px_45px_-15px_rgba(0,0,0,0.5)]"
                  >
                    {/* Top accent line */}
                    <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#C9A876]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* Ambient corner glow, appears on hover */}
                    <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#C9A876]/[0.06] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* Icon */}
                    <div
                      className="relative w-12 h-12 flex items-center justify-center rounded-xl mb-8
                       bg-[#ECE5D5]/[0.04] ring-1 ring-[#ECE5D5]/10 text-[#C9A876]
                       transition-all duration-500 ease-out
                       group-hover:bg-gradient-to-br group-hover:from-[#C9A876]/20 group-hover:to-[#C9A876]/5
                       group-hover:ring-[#C9A876]/30 group-hover:text-[#ECE5D5]
                       group-hover:scale-105"
                    >
                      <Icon size={20} strokeWidth={1.5} />
                    </div>

                    {/* Content */}
                    <div className="space-y-3.5">
                      <h3
                        className={`text-lg sm:text-xl font-light uppercase tracking-wide text-[#ECE5D5]/90 group-hover:text-[#ECE5D5] transition-colors duration-500 ${headingFont}`}
                      >
                        {value.title}
                      </h3>
                      <p
                        className={`text-[#ECE5D5]/55 font-light ${bodyFont} ${
                          isRtl
                            ? "text-[19px] sm:text-[22px] leading-[1.8]"
                            : "text-[14px] sm:text-[15px] leading-[1.75]"
                        }`}
                      >
                        {value.desc}
                      </p>
                    </div>

                    {/* Corner number */}
                    <span className="absolute top-7 right-7 rtl:right-auto rtl:left-7 text-xs font-medium tracking-widest text-[#ECE5D5]/25 group-hover:text-[#C9A876]/70 transition-colors duration-700 select-none">
                      0{i + 1}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative py-12 px-6 sm:px-10 bg-[#ECE5D5] overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#19152E]/[0.02] rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE_LUXURY }}
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#19152E]/5 mb-10 sm:mb-12">
              <ShieldCheck
                className="w-6 h-6 text-[#19152E]/40"
                strokeWidth={1.5}
              />
            </div>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6 sm:mb-8 ${headingFont} text-[#19152E]`}
            >
              {t("studioAbout.cta.titlePart1", "Ready To")}{" "}
              <span className="font-normal text-[#6B6380]">
                {t("studioAbout.cta.titlePart2", "Record")}
              </span>
            </h2>

            <p
              className={`text-[#19152E]/50 mb-8 max-w-md mx-auto leading-relaxed ${bodyFont} ${
                isRtl
                  ? "text-[17px] sm:text-[19px]"
                  : "text-[15px] sm:text-[17px]"
              }`}
            >
              {t(
                "studioAbout.cta.desc",
                "Begin your journey toward sonic excellence.",
              )}
            </p>

            <motion.a
              href="/Contact"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`inline-flex items-center gap-3 px-8 lg:px-10 py-4 bg-[#19152E] text-[#ECE5D5] font-medium transition-all duration-500 shadow-[0_8px_32px_rgba(25,21,46,0.15)] hover:bg-[#2A2440] hover:shadow-[0_12px_40px_rgba(25,21,46,0.25)] ${bodyFont} ${
                isRtl
                  ? "text-[18px] tracking-normal"
                  : "text-[14px] sm:text-[15px] tracking-wide"
              } rounded-xl`}
            >
              <span>{t("studioAbout.cta.btn", "Start Your Session")}</span>
              <ChevronRight
                size={16}
                strokeWidth={2.5}
                className="rtl:rotate-180 text-current opacity-70"
              />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
