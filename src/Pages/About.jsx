// import React, { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import {
//   Zap,
//   Mic,
//   ShieldCheck,
//   ChevronRight,
//   Gem,
//   Target,
//   Heart,
//   Lightbulb,
// } from "lucide-react";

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

// const VALUES = [
//   {
//     title: "Excellence",
//     desc: "We do not settle for traditional standards, but rather strive to provide the highest levels of sound purity in every project we oversee.",
//     icon: Gem,
//   },
//   {
//     title: "Accuracy",
//     desc: "We pay attention to the smallest details of sound, and we fine-tune our equipment to capture the true tone of the performance with perfect clarity.",
//     icon: Target,
//   },
//   {
//     title: "Passion",
//     desc: "We handle every project with the utmost responsibility to ensure the delivery of a complete work that meets the required specifications.",
//     icon: Heart,
//   },
//   {
//     title: "Innovation",
//     desc: "We follow modern methods in sound engineering that combine processing quality with the speed of digital production tools.",
//     icon: Lightbulb,
//   },
// ];

// const About = () => {
//   const heroRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: heroRef,
//     offset: ["start start", "end start"],
//   });
//   const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
//   const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.1]);
//   const heroY = useTransform(scrollYProgress, [0, 0.8], [0, 100]);

//   return (
//     <div className=" font-sans  overflow-x-hidden">
//       {/* ─── HERO SECTION ─── */}
//       <section
//         ref={heroRef}
//         className="relative  h-screen flex items-center pb-16 lg:pb-28 overflow-hidden"
//       >
//         <motion.div
//           style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
//           className="absolute inset-0 z-0"
//         >
//           <div
//             className="absolute inset-0 bg-cover bg-center"
//             style={{ backgroundImage: 'url("images/27.png")' }}
//           />
//           <div className="absolute inset-0 bg-black/30" />
//           <div className="absolute inset-0 bg-gradient-to-t from-[#413e3c] via-[#131211]/20 to-transparent" />
//           <div className="absolute inset-0 bg-gradient-to-r from-[#131211]70 to-transparent" />
//         </motion.div>

//         <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 top-32">
//           <motion.div
//             initial="hidden"
//             animate="show"
//             variants={STAGGER_CONTAINER}
//           >
//             <motion.div variants={FADE_UP} className="mb-6">
//               <span className="text-[11px] md:text-[13px] font-semibold uppercase tracking-[0.35em] text-[#DEB479]">
//                 Established 2026 - Damascus
//               </span>
//             </motion.div>

//             <motion.h1
//               variants={FADE_UP}
//               className="text-6xl sm:text-7xl lg:text-7xl font-bold xl:text-[7rem] tracking-widest font-Computerist leading-[0.95]  mb-8 max-w-4xl text-[#d8d6d6]"
//             >
//               Martini <br />
//               <span className=" text-[#C19A6B]">
//                 Vi
//                 <span className="font-sans text-[80px] font-semibold lg:text-[130px]">
//                   o
//                 </span>
//                 la
//               </span>
//             </motion.h1>

//             <motion.div
//               variants={FADE_UP}
//               className="max-w-lg sm:max-w-xl border-l-2 border-[#DEB479]/40 pl-5 sm:pl-6"
//             >
//               <p className="text-[16px] sm:text-[21px] text-[#d8d6d6] leading-[1.8] font-normal">
//                 Martini Viola is a premier audio engineering company
//                 specializing in high sound solutions. We blend classic audio
//                 heritage with modern digital innovations to deliver a pure,
//                 acoustic experience.
//               </p>
//             </motion.div>
//           </motion.div>
//         </div>

//         {/* Scroll Indicator */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.5, duration: 1 }}
//           className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
//         >
//           <span className="text-[9px] tracking-[0.4em] uppercase text-[#AAA]">
//             Scroll
//           </span>
//           <div className="w-[1px] h-8 bg-[#DDD] relative overflow-hidden">
//             <motion.div
//               animate={{ y: [0, 32, 0] }}
//               transition={{
//                 repeat: Infinity,
//                 duration: 2.5,
//                 ease: "easeInOut",
//               }}
//               className="w-full h-1/2 bg-[#DEB479] absolute top-0"
//             />
//           </div>
//         </motion.div>
//       </section>

//       {/* ─── VISION & MISSION ─── */}
//       <section className="py-20 sm:py-24  px-5 sm:px-8 lg:px-16 bg-[#FAF9F7] relative">
//         <div className="max-w-[1300px] mx-auto">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 xl:gap-32">
//             {/* Vision */}
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-80px" }}
//               transition={{ duration: 1, ease: EASE_LUXURY }}
//             >
//               <div className="flex items-center gap-4 mb-6 lg:mb-8">
//                 <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#DEB479]">
//                   The Vision
//                 </span>
//                 <div className="h-[1px] flex-1 bg-[#E5E0DA]" />
//               </div>
//               <h2 className="text-4xl md:text-5xl lg:text-6xl font-light  tracking-tight mb-6 lg:mb-8 leading-relaxed">
//                 Innovating a
//                 <span className="text-[#C19A6B] "> performance standard</span>
//               </h2>
//               <p className="text-[#5f5953] text-[17px] sm:text-[19px] leading-[1.9] font-light max-w-md">
//                 To be the premier and inspiring destination for sound purity,
//                 and to create a future where every work is recorded to the
//                 highest standards of accuracy and technical professionalism.
//               </p>
//             </motion.div>

//             {/* Mission */}
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-80px" }}
//               transition={{ duration: 1, delay: 0.2, ease: EASE_LUXURY }}
//               className="lg:mt-20 xl:mt-28"
//             >
//               <div className="flex items-center gap-4 mb-6 lg:mb-8">
//                 <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#DEB479]">
//                   The Mission
//                 </span>
//                 <div className="h-[1px] flex-1 bg-[#E5E0DA]" />
//               </div>
//               <h2 className="text-4xl md:text-5xl lg:text-6xl font-light  tracking-tight mb-6 lg:mb-8 leading-relaxed">
//                 Enhancing
//                 <span className="text-[#C19A6B]"> vocal performance</span>
//               </h2>
//               <p className="text-[#5f5953] text-[17px] sm:text-[19px] leading-[1.9] font-light max-w-md">
//                 We are committed to providing artists with the best audio
//                 processing environment and the latest technologies, to ensure
//                 their work is produced with precision and professional quality.
//               </p>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* ─── VALUES SECTION (Replaces Services) ─── */}
//       <section className="py-20 sm:py-24 px-5 sm:px-8 lg:px-16 bg-white relative overflow-hidden">
//         {/* Subtle decorative background */}
//         <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#F5F0EB]/50 to-transparent pointer-events-none" />

//         <div className="max-w-[1300px] mx-auto relative z-10">
//           {/* Section Header */}
//           <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 sm:mb-20 lg:mb-28 gap-6 lg:gap-8">
//             <motion.div
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 1, ease: EASE_LUXURY }}
//             >
//               <div className="flex items-center gap-3 mb-4 lg:mb-6">
//                 <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#DEB479]">
//                   What We Stand For
//                 </span>
//               </div>
//               <h2 className="text-4xl  md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight leading-[1.05]">
//                 Our Core
//                 <span className="  text-[#C19A6B]"> Values</span>
//               </h2>
//             </motion.div>
//           </div>

//           {/* Values Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
//             {VALUES.map((value, i) => {
//               const Icon = value.icon;
//               return (
//                 <motion.div
//                   key={i}
//                   initial={{ opacity: 0, y: 40 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, margin: "-60px" }}
//                   transition={{
//                     duration: 0.8,
//                     delay: i * 0.1,
//                     ease: EASE_LUXURY,
//                   }}
//                   className="group relative p-6 sm:p-8 lg:p-10 bg-[#FAF9F7] rounded-r-full border border-[#EDE9E4] hover:border-[#DEB479]/30 transition-all duration-500"
//                 >
//                   {/* Icon */}
//                   <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-[#F5F0EB] text-[#C19A6B] mb-6 sm:mb-8 group-hover:bg-[#DEB479] group-hover:text-white transition-all duration-500">
//                     <Icon size={22} strokeWidth={1.5} />
//                   </div>

//                   {/* Content */}
//                   <div className="space-y-3 sm:space-y-4">
//                     <h2 className="text-lg sm:text-xl lg:text-2xl font-light uppercase tracking-wide text-[#2C2C2C] group-hover:text-[#C19A6B] transition-colors duration-500">
//                       {value.title}
//                     </h2>
//                     <p className="text-[#726e6a] text-[15px] sm:text-[17px] leading-[1.8] font-light">
//                       {value.desc}
//                     </p>
//                   </div>

//                   {/* Bottom accent line */}
//                   <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#DEB479] group-hover:w-full transition-all duration-700 ease-out" />

//                   {/* Corner number */}
//                   <span className="absolute top-4 right-4 sm:top-6 sm:right-2 text-6xl sm:text-7xl font-black text-[#E5E0DA]/50 group-hover:text-[#DEB479]/30 transition-colors duration-500 select-none">
//                     0{i + 1}
//                   </span>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ─── CTA ─── */}
//       <section className="py-12 px-5 sm:px-8 bg-[#FAF9F7] relative overflow-hidden">
//         {/* <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 sm:h-24 bg-gradient-to-b from-transparent to-[#DEB479]/30" /> */}

//         <div className="max-w-3xl mx-auto text-center relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 1, ease: EASE_LUXURY }}
//           >
//             <ShieldCheck
//               className="w-7 h-7 sm:w-8 sm:h-8 text-[#DEB479]/60 mx-auto mb-8 sm:mb-10"
//               strokeWidth={2}
//             />
//             <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-4 sm:mb-6">
//               Ready To{" "}
//               <span className="font-semibold text-[#C19A6B]">Record</span> ?
//             </h2>
//             <p className="text-[#999] text-[15px] sm:text-[18px] mb-10 sm:mb-12 max-w-md mx-auto leading-relaxed">
//               Begin your journey toward sonic excellence.
//             </p>

//             <motion.a
//               href="/Contact"
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="inline-flex items-center gap-2 sm:gap-3  px-6 lg:px-8  py-3  bg-[#2C2C2C] text-white text-[13px] sm:text-[16px] font-semibold  tracking-wide hover:bg-[#DEB479] hover:text-[#2C2C2C] transition-all duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
//             >
//               Start Your Session
//               <ChevronRight size={14} strokeWidth={2.5} />
//             </motion.a>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default About;





import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Zap,
  Mic,
  ShieldCheck,
  ChevronRight,
  Gem,
  Target,
  Heart,
  Lightbulb,
} from "lucide-react";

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

const About = () => {
  const { t } = useTranslation();
  const heroRef = useRef(null);

  const VALUES = [
    {
      title: t("studioAbout.values.items.0.title", "Excellence"),
      desc: t("studioAbout.values.items.0.desc", "We do not settle for traditional standards, but rather strive to provide the highest levels of sound purity in every project we oversee."),
      icon: Gem,
    },
    {
      title: t("studioAbout.values.items.1.title", "Accuracy"),
      desc: t("studioAbout.values.items.1.desc", "We pay attention to the smallest details of sound, and we fine-tune our equipment to capture the true tone of the performance with perfect clarity."),
      icon: Target,
    },
    {
      title: t("studioAbout.values.items.2.title", "Passion"),
      desc: t("studioAbout.values.items.2.desc", "We handle every project with the utmost responsibility to ensure the delivery of a complete work that meets the required specifications."),
      icon: Heart,
    },
    {
      title: t("studioAbout.values.items.3.title", "Innovation"),
      desc: t("studioAbout.values.items.3.desc", "We follow modern methods in sound engineering that combine processing quality with the speed of digital production tools."),
      icon: Lightbulb,
    },
  ];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 0.8], [0, 100]);

  return (
    <div className="font-sans overflow-x-hidden">
      {/* ─── HERO SECTION ─── */}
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
            style={{ backgroundImage: 'url("images/27.png")' }}
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#413e3c] via-[#131211]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#131211]70 to-transparent" />
        </motion.div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 top-32">
          <motion.div
            initial="hidden"
            animate="show"
            variants={STAGGER_CONTAINER}
          >
            <motion.div variants={FADE_UP} className="mb-6">
              <span className="text-[11px] md:text-[13px] font-semibold uppercase tracking-[0.35em] text-[#DEB479]">
                {t("studioAbout.hero.pretitle", "Established 2026 - Damascus")}
              </span>
            </motion.div>

            <motion.h1
              variants={FADE_UP}
              className="text-6xl sm:text-7xl lg:text-7xl font-bold xl:text-[7rem] tracking-widest font-Computerist leading-[0.95] mb-8 max-w-4xl text-[#d8d6d6]"
            >
              Martini <br />
              <span className="text-[#C19A6B]">
                Vi
                <span className="font-sans text-[80px] font-semibold lg:text-[130px]">
                  o
                </span>
                la
              </span>
            </motion.h1>

            <motion.div
              variants={FADE_UP}
              className="max-w-lg sm:max-w-xl border-l-2 border-[#DEB479]/40 pl-5 sm:pl-6 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-5 sm:rtl:pr-6"
            >
              <p className="text-[16px] sm:text-[21px] text-[#d8d6d6] leading-[1.8] font-normal">
                {t("studioAbout.hero.desc", "Martini Viola is a premier audio engineering company specializing in high sound solutions. We blend classic audio heritage with modern digital innovations to deliver a pure, acoustic experience.")}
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
            {t("studioAbout.hero.scroll", "Scroll")}
          </span>
          <div className="w-[1px] h-8 bg-[#DDD] relative overflow-hidden">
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

      {/* ─── VISION & MISSION ─── */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 lg:px-16 bg-[#FAF9F7] relative">
        <div className="max-w-[1300px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 xl:gap-32">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease: EASE_LUXURY }}
            >
              <div className="flex items-center gap-4 mb-6 lg:mb-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#DEB479]">
                  {t("studioAbout.vision.pretitle", "The Vision")}
                </span>
                <div className="h-[1px] flex-1 bg-[#E5E0DA]" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6 lg:mb-8 leading-relaxed">
                {t("studioAbout.vision.titlePart1", "Innovating a")}{" "}
                <span className="text-[#C19A6B]">{t("studioAbout.vision.titlePart2", "performance standard")}</span>
              </h2>
              <p className="text-[#5f5953] text-[17px] sm:text-[19px] leading-[1.9] font-light max-w-md">
                {t("studioAbout.vision.desc", "To be the premier and inspiring destination for sound purity, and to create a future where every work is recorded to the highest standards of accuracy and technical professionalism.")}
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, delay: 0.2, ease: EASE_LUXURY }}
              className="lg:mt-20 xl:mt-28"
            >
              <div className="flex items-center gap-4 mb-6 lg:mb-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#DEB479]">
                  {t("studioAbout.mission.pretitle", "The Mission")}
                </span>
                <div className="h-[1px] flex-1 bg-[#E5E0DA]" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6 lg:mb-8 leading-relaxed">
                {t("studioAbout.mission.titlePart1", "Enhancing")}{" "}
                <span className="text-[#C19A6B]">{t("studioAbout.mission.titlePart2", "vocal performance")}</span>
              </h2>
              <p className="text-[#5f5953] text-[17px] sm:text-[19px] leading-[1.9] font-light max-w-md">
                {t("studioAbout.mission.desc", "We are committed to providing artists with the best audio processing environment and the latest technologies, to ensure their work is produced with precision and professional quality.")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── VALUES SECTION ─── */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 lg:px-16 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#F5F0EB]/50 to-transparent pointer-events-none rtl:bg-gradient-to-r rtl:from-[#F5F0EB]/50 rtl:to-transparent rtl:left-0 rtl:right-auto" />

        <div className="max-w-[1300px] mx-auto relative z-10">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 sm:mb-20 lg:mb-28 gap-6 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE_LUXURY }}
            >
              <div className="flex items-center gap-3 mb-4 lg:mb-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#DEB479]">
                  {t("studioAbout.values.pretitle", "What We Stand For")}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight leading-[1.05]">
                {t("studioAbout.values.titlePart1", "Our Core")}{" "}
                <span className="text-[#C19A6B]">{t("studioAbout.values.titlePart2", "Values")}</span>
              </h2>
            </motion.div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {VALUES.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.1,
                    ease: EASE_LUXURY,
                  }}
                  className="group relative p-6 sm:p-8 lg:p-10 bg-[#FAF9F7] rounded-r-full border border-[#EDE9E4] hover:border-[#DEB479]/30 transition-all duration-500 rtl:rounded-r-none rtl:rounded-l-full"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-[#F5F0EB] text-[#C19A6B] mb-6 sm:mb-8 group-hover:bg-[#DEB479] group-hover:text-white transition-all duration-500">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <div className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg sm:text-xl lg:text-2xl font-light uppercase tracking-wide text-[#2C2C2C] group-hover:text-[#C19A6B] transition-colors duration-500">
                      {value.title}
                    </h2>
                    <p className="text-[#726e6a] text-[15px] sm:text-[17px] leading-[1.8] font-light">
                      {value.desc}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#DEB479] group-hover:w-full transition-all duration-700 ease-out rtl:left-auto rtl:right-0" />

                  {/* Corner number */}
                  <span className="absolute top-4 right-4 sm:top-6 sm:right-6 text-6xl sm:text-7xl font-black text-[#E5E0DA]/50 group-hover:text-[#DEB479]/30 transition-colors duration-500 select-none rtl:right-auto rtl:left-6">
                    0{i + 1}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-12 px-5 sm:px-8 bg-[#FAF9F7] relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE_LUXURY }}
          >
            <ShieldCheck
              className="w-7 h-7 sm:w-8 sm:h-8 text-[#DEB479]/60 mx-auto mb-8 sm:mb-10"
              strokeWidth={2}
            />
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-4 sm:mb-6">
              {t("studioAbout.cta.titlePart1", "Ready To")}{" "}
              <span className="font-semibold text-[#C19A6B]">{t("studioAbout.cta.titlePart2", "Record")}</span> ?
            </h2>
            <p className="text-[#999] text-[15px] sm:text-[18px] mb-10 sm:mb-12 max-w-md mx-auto leading-relaxed">
              {t("studioAbout.cta.desc", "Begin your journey toward sonic excellence.")}
            </p>

            <motion.a
              href="/Contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 sm:gap-3 px-6 lg:px-8 py-3 bg-[#2C2C2C] text-white text-[13px] sm:text-[16px] font-semibold tracking-wide hover:bg-[#DEB479] hover:text-[#2C2C2C] transition-all duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
            >
              {t("studioAbout.cta.btn", "Start Your Session")}
              <ChevronRight size={14} strokeWidth={2.5} className="rtl:rotate-180" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;