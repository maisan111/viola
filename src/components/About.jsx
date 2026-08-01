
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function LuxuryAbout() {
  const sectionRef = useRef(null);
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgTextX = useTransform(
    scrollYProgress,
    [0, 1],
    isRtl ? ["0%", "20%"] : ["0%", "-20%"]
  );

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.02]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["8%", "-4%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0]);

  const features = [
    t("about.features.premium", "Premium Acoustics"),
    t("about.features.analog", "Analog & Digital"),
    t("about.features.mastering", "Mastering Suite"),
    t("about.features.distribution", "Global Distribution"),
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const threadBars = [
    0.35, 0.62, 0.45, 0.8, 0.5, 0.9, 0.4, 0.7, 0.55, 0.85, 0.42, 0.65,
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#ECE5D5] overflow-hidden"
      style={{
        paddingTop: "clamp(5.5rem, 11vw, 4rem)",
        paddingBottom: "clamp(5.5rem, 11vw, 4rem)",
      }}
    >
      {/* ── Ambient wash ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 12% 10%, rgba(222,180,121,0.30), transparent 60%), radial-gradient(50% 45% at 92% 95%, rgba(25,21,46,0.2), transparent 65%)",
        }}
      />

      {/* ── Scrolling background watermark ── */}
      <motion.div
        style={{ x: bgTextX }}
        className="absolute top-[10%] md:top-[13%] start-0 whitespace-nowrap select-none pointer-events-none z-0"
      >
        <span
          className="font-black text-[#19152E]/[0.04] tracking-tighter leading-none font-sans block"
          style={{ fontSize: "clamp(7rem, 14vw, 16rem)" }}
        >
          Martini Viola &nbsp;•&nbsp; Martini Viola &nbsp;•&nbsp; Martini Viola
        </span>
      </motion.div>

      {/* subtle hairline top/bottom rules for editorial precision */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#19152E]/10 to-transparent z-0" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#19152E]/10 to-transparent z-0" />

      {/* ── Main content ── */}
      <div
        className="relative z-10 mx-auto px-6 sm:px-8 md:px-12 lg:px-20 "
        style={{ maxWidth: "min(88rem, 95vw)" }}
      >
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-14 lg:gap-0 items-center">
          {/* ── Left: Image Composition ── */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-80px" }}
            className="relative lg:pe-10 xl:pe-14"
          >
            {/* Image frame with depth */}
            <div className="relative overflow-hidden rounded-[2px] shadow-[0_40px_90px_-20px_rgba(25,21,46,0.35)] ring-1 ring-[#19152E]/[0.06] group">
              {/* Parallax image container */}
              <motion.div
                style={{ y: imageY, scale: imageScale }}
                className="relative will-change-transform"
              >
                <img
                  src="images/m.jpg"
                  alt="Martini Viola Studio"
                  className="w-full object-cover object-center transition-[filter] duration-700 group-hover:brightness-[1.03]"
                  style={{
                    height: "clamp(24rem, 45vw, 44rem)",
                    minHeight: "24rem",
                  }}
                />
              </motion.div>

              {/* Cinematic gradient overlay — grounds the image into the palette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#19152E]/55 via-[#19152E]/0 to-[#19152E]/10 pointer-events-none" />
              <motion.div
                style={{ opacity: overlayOpacity }}
                className="absolute inset-0 bg-[#DEB479]/20 pointer-events-none"
              />

              {/* Gold corner marks — a quiet framing device, echoed by the CTA hover color */}
              <span className="absolute top-5 start-5 w-6 h-6 border-t-2 border-s-2 border-[#DEB479]/80 pointer-events-none" />
              <span className="absolute bottom-5 end-5 w-6 h-6 border-b-2 border-e-2 border-[#DEB479]/80 pointer-events-none" />
            </div>

            {/* Caption strip beneath the image */}
            <div className="mt-5 flex items-center gap-3 px-1">
              <span className="w-8 h-px bg-[#19152E]/25" />
              <span
                className={`uppercase text-[#19152E]/50 font-medium ${isRtl ? "font-adobe_arabic tracking-normal text-[13px]" : "font-Imprima tracking-[0.2em] text-[10px]"}`}
              >
                {t("about.pretitle", "Est. 2026 — Damascus")}
              </span>
            </div>
          </motion.div>

          {/* ── Center: signature sound-thread divider (desktop only) ── */}
          <div
            className="hidden lg:flex flex-col items-center justify-center self-stretch w-px relative"
            aria-hidden="true"
          >
            <div className="absolute inset-y-8 w-px bg-gradient-to-b from-transparent via-[#19152E]/12 to-transparent" />
       
          </div>

          {/* ── Right: Content ── */}
          <motion.div
            style={{ y: contentY }}
            className="lg:ps-10 xl:ps-14 will-change-transform"
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              {/* Label */}
              <motion.div variants={itemVariants} className="flex items-center gap-3 mb-7 md:mb-8">
                <span
                  className="flex items-end gap-[3px] h-4.5 shrink-0"
                  aria-hidden="true"
                >
                  <motion.span
                    animate={{ scaleY: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0 }}
                    className="w-[2px] h-2 bg-[#DEB479]/50 rounded-full origin-bottom"
                  />
                  <motion.span
                    animate={{ scaleY: [1, 0.6, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                    className="w-[3px] h-[16px] bg-[#DEB479] rounded-full origin-bottom"
                  />
                  <motion.span
                    animate={{ scaleY: [1, 0.4, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                    className="w-[3px] h-2.5 bg-[#DEB479]/70 rounded-full origin-bottom"
                  />
                       <motion.span
                    animate={{ scaleY: [1, 0.6, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                    className="w-[3px] h-[16px] bg-[#DEB479] rounded-full origin-bottom"
                  />
                </span>
                <span
                  className={`uppercase text-[#B8895F] font-bold ${isRtl ? "tracking-normal font-adobe_arabic text-[15px] md:text-[17px]" : "tracking-[0.25em] font-Imprima text-[10px] md:text-[11px]"}`}
                >
                  {t("about.pretitle", "Est. 2026 — Damascus")}
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h2
                variants={itemVariants}
                className={`font-bold text-[#19152E] mb-7 md:mb-9 leading-[1.12] ${isRtl ? "font-Camel tracking-normal" : "tracking-tight font-Hind_Guntur"}`}
                style={{ fontSize: "clamp(2.1rem, 4vw, 4.5rem)" }}
              >
                {t("about.titlePart1", "The Art of")}{" "}
                <span className="text-[#DEB479] relative inline-block">
                  {t("about.titlePart2", "Pure Sound")}
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    height="4"
                    viewBox="0 0 200 4"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M0 2 Q50 0, 100 2 T200 2"
                      stroke="#DEB479"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 0.4 }}
                      transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                      viewport={{ once: true }}
                    />
                  </svg>
                </span>
              </motion.h2>

              {/* Body Text */}
              <motion.div variants={itemVariants} className="space-y-5 md:space-y-6 max-w-xl mb-10 md:mb-12">
                <p
                  className={`text-[#19152E]/70 leading-[1.75] ${isRtl ? "font-adobe_arabic font-normal" : "font-light font-Imprima"}`}
                  style={{ fontSize: "clamp(0.9375rem, 1.1vw, 1.125rem)" }}
                >
                  {t(
                    "about.desc1",
                    "Where heritage meets modern engineering. We don't just record audio we capture the soul of every performance in its most authentic form."
                  )}
                </p>
                <p
                  className={`text-[#19152E]/70 leading-[1.75] ${isRtl ? "font-adobe_arabic font-normal" : "font-light font-Imprima"}`}
                  style={{ fontSize: "clamp(0.9375rem, 1.1vw, 1.125rem)" }}
                >
                  {t(
                    "about.desc2",
                    "From high-fidelity recording to global distribution, our studio provides a complete ecosystem for artists who refuse to compromise on quality."
                  )}
                </p>
              </motion.div>


              {/* Features List */}
              <motion.div
                variants={containerVariants}
                className="grid grid-cols-2 gap-x-6 gap-y-0 mb-12 md:mb-14 rounded-sm overflow-hidden ring-1 ring-[#19152E]/[0.07] bg-[#19152E]/[0.02]"
              >
                {features.map((item, i) => (
                  <motion.div
                    key={item}
                    variants={itemVariants}
                    className={`flex items-center gap-3 group/item px-4 py-4 md:py-5 transition-colors duration-300 hover:bg-[#19152E]/[0.04] ${
                      i % 2 === 0 && !isRtl ? "border-e border-[#19152E]/[0.07]" : ""
                    } ${i % 2 === 1 && isRtl ? "border-e border-[#19152E]/[0.07]" : ""} ${
                      i < 2 ? "border-b border-[#19152E]/[0.07]" : ""
                    }`}
                  >
                    <span
                      className="flex items-end gap-[2px] h-3 shrink-0"
                      aria-hidden="true"
                    >
                      <motion.span
                        animate={{ scaleY: [1, 0.5, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                        className="w-[3px] h-2 bg-[#DEB479] rounded-full origin-bottom"
                      />
                      <motion.span
                        animate={{ scaleY: [1, 0.6, 1] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 + 0.2 }}
                        className="w-[4px] h-[14px] bg-[#DEB479]/50 rounded-full origin-bottom"
                      />
                       <motion.span
                        animate={{ scaleY: [1, 0.5, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                        className="w-[3px] h-2 bg-[#DEB479] rounded-full origin-bottom"
                      />
                    </span>
                    <span
                      className={`uppercase text-[#19152E]/80 font-medium transition-colors duration-300 group-hover/item:text-[#19152E] ${isRtl ? "font-adobe_arabic tracking-normal text-[18px]" : "tracking-wider font-Imprima text-[13px]"}`}
                    >
                      {item}
                    </span>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Button */}
              <motion.div variants={itemVariants}>
                <motion.a
                  href="/About"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group inline-flex items-center gap-4 px-10 py-4 bg-[#19152E] text-[#ECE5D5] uppercase font-bold rounded-lg shadow-[0_14px_36px_-10px_rgba(25,21,46,0.45)] hover:bg-gradient-to-r hover:from-[#DEB479] hover:to-[#B8895F] hover:text-[#19152E] hover:shadow-[0_20px_60px_-8px_rgba(222,180,121,0.45)] transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19152E] ${isRtl ? "font-adobe_arabic tracking-normal text-[16px]" : "font-Imprima tracking-[0.2em] text-[13px]"}`}
                >
                  <span>{t("about.cta", "Read More")}</span>
                  <span className="relative w-4 h-4 overflow-hidden">
                    <svg
                      className={`w-4 h-4 absolute transition-transform duration-300 ${isRtl ? "group-hover:-translate-x-5 rotate-180" : "group-hover:translate-x-5"}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                    <svg
                      className={`w-4 h-4 absolute transition-transform duration-300 ${isRtl ? "-translate-x-5 group-hover:translate-x-0 rotate-180" : "translate-x-5 group-hover:translate-x-0"}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </motion.a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}