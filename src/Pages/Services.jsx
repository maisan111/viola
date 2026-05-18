// import React, { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { ShieldCheck } from "lucide-react";
// import HorizontalScroll from "../Components/HorizontalScroll";

// const EASE_LUXURY = [0.25, 0.1, 0.25, 1];

// const STAGGER_CONTAINER = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.15, delayChildren: 0.3 },
//   },
// };

// const FADE_UP = {
//   hidden: { opacity: 0, y: 60 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 1.2, ease: EASE_LUXURY },
//   },
// };

// const Hero = () => {
//   const heroRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: heroRef,
//     offset: ["start start", "end start"],
//   });
//   const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
//   const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.1]);
//   const heroY = useTransform(scrollYProgress, [0, 0.8], [0, 100]);

//   return (
//     <section
//       ref={heroRef}
//       className="relative h-screen flex items-center pb-16 lg:pb-28 overflow-hidden"
//     >
//       <motion.div
//         style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
//         className="absolute inset-0 z-0"
//       >
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{
//             backgroundImage: 'url("images/28.png")',
//           }}
//         />
//         <div className="absolute inset-0 bg-black/30" />
//         <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/20 to-transparent" />
//         <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/70 to-transparent" />
//       </motion.div>

//       <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 top-32">
//         <motion.div
//           initial="hidden"
//           animate="show"
//           variants={STAGGER_CONTAINER}
//         >
//           <motion.div variants={FADE_UP} className="mb-6">
//             <span className="text-[11px] md:text-[13px] font-semibold uppercase tracking-[0.35em] text-[#DEB479]">
//               Professional Audio Services
//             </span>
//           </motion.div>

//           <motion.h1
//             variants={FADE_UP}
//             className="text-6xl sm:text-7xl lg:text-7xl font-bold xl:text-[8rem] tracking-wide leading-[0.95] mb-8 max-w-4xl text-[#d8d6d6]  font-Poppins"
//           >
//             Sound
//             <br />
//             <span className="text-[#DEB479]">Reimagined</span>
//           </motion.h1>

//           <motion.div
//             variants={FADE_UP}
//             className="max-w-lg sm:max-w-xl border-l-2 border-[#DEB479]/40 pl-5 sm:pl-6"
//           >
//             <p className="text-[16px] sm:text-[21px] text-[#d8d6d6] leading-[1.8] font-normal font-proza">
//               A new dimension of audio production crafted for modern sound
//               engineering.
//             </p>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Scroll Indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1.5, duration: 1 }}
//         className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
//       >
//         <span className="text-[9px] tracking-[0.4em] uppercase text-[#AAA]">
//           Scroll
//         </span>
//         <div className="w-[1px] h-8 bg-[#DDD] relative overflow-hidden">
//           <motion.div
//             animate={{ y: [0, 32, 0] }}
//             transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
//             className="w-full h-1/2 bg-[#DEB479] absolute top-0"
//           />
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// const Services = () => {
//   return (
//     <div className="bg-[#FDFCFB] text-[#1A1A1A] selection:bg-[#DEB479] selection:text-white">
//       <Hero />
//       <HorizontalScroll />

//       {/* Call To Action - مطابق تماماً لصفحة About */}
//       <section
//         className="py-12 px-6 bg-[#565454] text-center relative"
//         style={{
//           backgroundImage: 'url("/images/section-contact.jpg")',
//           backgroundPosition: "center",
//           backgroundSize: "cover",
//           backgroundRepeat: "no-repeat",
//         }}
//       >
//         <div className="max-w-4xl mx-auto mt-8 flex flex-col items-center gap-6">
//           <h2 className="text-white text-5xl lg:text-6xl font-medium  tracking-wide font-Poppins mb-12">
//             Ready To Create?
//           </h2>
//           <motion.button
//             whileHover={{
//               scale: 1.05,
//               backgroundColor: "#fff",
//               color: "#1A1A1A",
//             }}
//             whileTap={{ scale: 0.95 }}
//             className="px-7 py-3 bg-[#DEB479] text-white text-[14px] font-bold  tracking-[0.2em] transition-all duration-300 shadow-[0_10px_40px_rgba(222,180,121,0.15)]"
//           >
//             Contact Us Now
//           </motion.button>
//         </div>
//       </section>
//     </div>
//   );
// };
// export default Services;





import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ShieldCheck } from "lucide-react";
import HorizontalScroll from "../Components/HorizontalScroll";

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

const Hero = () => {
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
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/70 to-transparent rtl:bg-gradient-to-l rtl:from-[#1A1A1A]/70 rtl:to-transparent" />
      </motion.div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 top-32">
        <motion.div
          initial="hidden"
          animate="show"
          variants={STAGGER_CONTAINER}
        >
          <motion.div variants={FADE_UP} className="mb-6">
            <span className="text-[11px] md:text-[13px] font-semibold uppercase tracking-[0.35em] text-[#DEB479]">
              {t("studioServices.hero.pretitle", "Professional Audio Services")}
            </span>
          </motion.div>

          <motion.h1
            variants={FADE_UP}
            className="text-6xl sm:text-7xl lg:text-7xl font-bold xl:text-[8rem] tracking-wide leading-[0.95] mb-8 max-w-4xl text-[#d8d6d6] font-Poppins"
          >
            {t("studioServices.hero.titlePart1", "Sound")}
            <br />
            <span className="text-[#DEB479]">{t("studioServices.hero.titlePart2", "Reimagined")}</span>
          </motion.h1>

          <motion.div
            variants={FADE_UP}
            className="max-w-lg sm:max-w-xl border-l-2 border-[#DEB479]/40 pl-5 sm:pl-6 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-5 sm:rtl:pr-6"
          >
            <p className="text-[16px] sm:text-[21px] text-[#d8d6d6] leading-[1.8] font-normal font-proza">
              {t("studioServices.hero.desc", "A new dimension of audio production crafted for modern sound engineering.")}
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-[#AAA]">
          {t("studioServices.hero.scroll", "Scroll")}
        </span>
        <div className="w-[1px] h-8 bg-[#DDD] relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 32, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="w-full h-1/2 bg-[#DEB479] absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-[#FDFCFB] text-[#1A1A1A] selection:bg-[#DEB479] selection:text-white">
      <Hero />
      <HorizontalScroll />

      {/* Call To Action */}
      <section
        className="py-12 px-6 bg-[#565454] text-center relative"
        style={{
          backgroundImage: 'url("/images/section-contact.jpg")',
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-4xl mx-auto mt-8 flex flex-col items-center gap-6">
          <h2 className="text-white text-5xl lg:text-6xl font-medium tracking-wide font-Poppins mb-12">
            {t("studioServices.cta.title", "Ready To Create?")}
          </h2>
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#fff",
              color: "#1A1A1A",
            }}
            whileTap={{ scale: 0.95 }}
            className="px-7 py-3 bg-[#DEB479] text-white text-[14px] font-bold tracking-[0.2em] transition-all duration-300 shadow-[0_10px_40px_rgba(222,180,121,0.15)]"
          >
            {t("studioServices.cta.btn", "Contact Us Now")}
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default Services;