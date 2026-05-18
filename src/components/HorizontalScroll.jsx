// import React, { useRef } from "react";
// import { motion, useScroll, useTransform, useSpring } from "framer-motion";
// import { ArrowUpRight, ArrowDownRight, ShieldCheck } from "lucide-react";

// const SERVICES = [
//   {
//     title: "Audio and Music Services",

//     desc: "High-quality recording, dubbing, and music production and distribution.",

//     details:
//       "Our services include audio recording for all meaningful and appropriate artistic and intellectual works, recording of artistic dialogues (dubbing) using the latest audio equipment, in addition to professional music and literary production and distribution.",

//     features: [
//       "Meaningful Audio Recording",

//       "Dubbing with the Latest Equipment",

//       "Musical Production and Distribution",
//     ],

//     image: "images/service/1.png",
//   },

//   {
//     title: "Artistic and Visual Production",

//     desc: "Production of artistic works and music videos using the latest equipment.",

//     details:
//       "We produce diverse artistic works in line with the company's plan through joint agreements, in addition to creating and producing music videos and artwork in collaboration with the best experts in this field.",

//     features: [
//       "Complete Artistic Production",

//       "Music Video Shooting",

//       "Latest Filming Equipment",
//     ],
//     image: "images/service/2.png",
//   },
//   {
//     title: "Digital Marketing and Advertising Management",

//     desc: "Innovative advertising campaigns and comprehensive management of social media platforms.",

//     details:
//       "We offer business promotion services across social media and advertising channels, creating and managing pages to meet various needs, in addition to launching innovative and artistic advertising campaigns for companies by specialized experts.",

//     features: [
//       "Digital Promotion and Support",

//       "Social Media Account Management",

//       "Innovative Advertising Campaigns",
//     ],

//     image: "images/service/3.png",
//   },

//   {
//     title: "Talent Support and Development",

//     desc: "Discovering and Nurturing Young Artistic Talents.",

//     details:
//       "We are committed to discovering, supporting, and developing new talents artistically through fair and well-considered contracts that ensure the interests and satisfaction of all parties and enable their professional growth.",

//     features: [
//       "Nurturing New Talents",

//       "Fair Contracts for All",

//       "Technical Guidance and Support",
//     ],

//     image: "images/service/4.png",
//   },
// ];

// const HorizontalScroll = () => {
//   const targetRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: targetRef,
//   });

//   const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
//   const springX = useSpring(x, {
//     stiffness: 100,
//     damping: 30,
//     restDelta: 0.001,
//   });

//   return (
//     <section ref={targetRef} className="relative h-[550vh] bg-[#FDFCFB] py-10">
//       <div className="sticky top-0 flex h-screen items-center overflow-hidden">
//         {/* Progress Bar */}
//         <div className="absolute top-0 left-0 w-full h-[1px] bg-[#EAE7E4] z-50">
//           <motion.div
//             style={{ scaleX: scrollYProgress }}
//             className="h-full bg-[#DEB479] origin-left"
//           />
//         </div>

//         <motion.div style={{ x: springX }} className="flex lg:pl-24">
//           {SERVICES.map((service, i) => (
//             <ServiceCard
//               key={i}
//               service={service}
//               index={i}
//               total={SERVICES.length}
//               scrollYProgress={scrollYProgress}
//             />
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// const ServiceCard = ({ service, index, total, scrollYProgress }) => {
//   const cardRef = useRef(null);

//   // Individual card parallax for image — subtle depth without motion sickness
//   const imageY = useTransform(
//     scrollYProgress,
//     [index / total, (index + 1) / total],
//     ["0%", "8%"],
//   );

//   const titleWords = service.title.split(" ");
//   const firstWord = titleWords[0];
//   const remainingWords = titleWords.slice(1).join(" ");

//   return (
//     <div
//       ref={cardRef}
//       className="relative h-screen w-[95vw] md:w-[90vw] lg:w-[85vw] flex-shrink-0 flex items-center justify-center px-6 md:px-16 lg:px-24 py-12"
//     >
//       {/* Background Index Number — Editorial luxury detail */}
//       <div className="absolute top-12 right-12 md:top-16 md:right-24 text-[120px] md:text-[180px] font-light text-[#EAE7E4] leading-none select-none pointer-events-none font-Poppins opacity-60">
//         {String(index + 1).padStart(2, "0")}
//       </div>

//       <div className="relative flex flex-col lg:flex-row items-center w-full max-w-[1400px] gap-10 lg:gap-20">
//         {/* Left Side: Image */}
//         <div className="relative w-full lg:w-[55%] overflow-hidden group">
//           <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-[#EAE7E4]">
//             <motion.img
//               style={{ y: imageY }}
//               src={service.image}
//               alt={service.title}
//               className="absolute inset-0 w-full h-[115%] object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
//             />
//             {/* Subtle overlay gradient for text contrast if needed */}
//             <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
//           </div>

//           {/* Floating detail tag */}
//           <div className="absolute -bottom-1 -right-2 md:bottom-6 md:-right-3 bg-[#FDFCFB] border border-[#EAE7E4] px-4 py-2 md:px-6 md:py-3 shadow-sm">
//             <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A]">
//               {String(index + 1).padStart(2, "0")} /{" "}
//               {String(total).padStart(2, "0")}
//             </span>
//           </div>
//         </div>

//         {/* Right Side: Content */}
//         <div className="w-full lg:w-[45%] flex flex-col items-start relative z-10">
//           {/* Section Label */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//             className="flex items-center gap-4 mb-6 md:mb-8"
//           >
//             <span className="text-[#DEB479] text-[11px] font-bold uppercase tracking-[0.4em]">
//               Boutique Services
//             </span>
//             <div className="h-[1px] w-12 md:w-16 bg-[#DEB479]/60" />
//           </motion.div>

//           {/* Title with refined typography */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
//             className="mb-6 md:mb-8"
//           >
//             <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#1A1A1A] leading-[1.1] font-Poppins">
//               {firstWord}
//             </h2>
//             <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#DEB479] leading-[1.1] font-Poppins mt-1">
//               {remainingWords}
//             </h2>
//           </motion.div>

//           {/* Description */}
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="text-lg md:text-xl text-[#6B6661] font-light leading-relaxed mb-8 md:mb-10 max-w-md"
//           >
//             {service.desc}
//           </motion.p>

//           {/* Features — refined list with stagger */}
//           <div className="w-full mb-10 md:mb-12">
//             <div className="h-[1px] w-full bg-[#EAE7E4] mb-6" />
//             <div className="grid grid-cols-1 gap-4">
//               {service.features.map((feat, idx) => (
//                 <motion.div
//                   key={idx}
//                   initial={{ opacity: 0, x: -10 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.4, delay: 0.3 + idx * 0.08 }}
//                   className="flex items-center gap-4 group/feature cursor-default"
//                 >
//                   <div className="relative flex items-center justify-center w-6 h-6">
//                     <div className="absolute w-1.5 h-1.5 rounded-full bg-[#DEB479] transition-all duration-300 group-hover/feature:scale-0" />
//                     <ArrowUpRight className="w-3.5 h-3.5 text-[#DEB479] opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover/feature:opacity-100 group-hover/feature:translate-x-0 group-hover/feature:translate-y-0" />
//                   </div>
//                   <span className="text-[13px] uppercase tracking-[0.15em] text-[#1A1A1A] font-medium transition-colors duration-300 group-hover/feature:text-[#DEB479]">
//                     {feat}
//                   </span>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Decorative Vertical Line */}
//         <div className="hidden xl:block absolute -left-8 top-1/2 -translate-y-1/2 h-48 w-[1px] bg-gradient-to-b from-transparent via-[#DEB479]/20 to-transparent" />
//       </div>
//     </div>
//   );
// };

// export default HorizontalScroll;

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, ArrowDownRight, ShieldCheck } from "lucide-react";

const HorizontalScroll = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const SERVICES = [
    {
      title: t("studioServices.items.0.title", "Audio and Music Services"),
      desc: t(
        "studioServices.items.0.desc",
        "High-quality recording, dubbing, and music production and distribution.",
      ),
      features: [
        t("studioServices.items.0.features.0", "Meaningful Audio Recording"),
        t(
          "studioServices.items.0.features.1",
          "Dubbing with the Latest Equipment",
        ),
        t(
          "studioServices.items.0.features.2",
          "Musical Production and Distribution",
        ),
      ],
      image: "images/service/1.png",
    },
    {
      title: t(
        "studioServices.items.1.title",
        "Artistic and Visual Production",
      ),
      desc: t(
        "studioServices.items.1.desc",
        "Production of artistic works and music videos using the latest equipment.",
      ),
      features: [
        t("studioServices.items.1.features.0", "Complete Artistic Production"),
        t("studioServices.items.1.features.1", "Music Video Shooting"),
        t("studioServices.items.1.features.2", "Latest Filming Equipment"),
      ],
      image: "images/service/2.png",
    },
    {
      title: t(
        "studioServices.items.2.title",
        "Digital Marketing and Advertising Management",
      ),
      desc: t(
        "studioServices.items.2.desc",
        "Innovative advertising campaigns and comprehensive management of social media platforms.",
      ),
      features: [
        t("studioServices.items.2.features.0", "Digital Promotion and Support"),
        t(
          "studioServices.items.2.features.1",
          "Social Media Account Management",
        ),
        t(
          "studioServices.items.2.features.2",
          "Innovative Advertising Campaigns",
        ),
      ],
      image: "images/service/3.png",
    },
    {
      title: t(
        "studioServices.items.3.title",
        "Talent Support and Development",
      ),
      desc: t(
        "studioServices.items.3.desc",
        "Discovering and Nurturing Young Artistic Talents.",
      ),
      features: [
        t("studioServices.items.3.features.0", "Nurturing New Talents"),
        t("studioServices.items.3.features.1", "Fair Contracts for All"),
        t(
          "studioServices.items.3.features.2",
          "Technical Guidance and Support",
        ),
      ],
      image: "images/service/4.png",
    },
  ];

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    isRtl ? ["0%", "75%"] : ["0%", "-75%"],
  );
  const springX = useSpring(x, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section ref={targetRef} className="relative h-[550vh] bg-[#FDFCFB] py-10">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-[#EAE7E4] z-50">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className={`h-full bg-[#DEB479] ${isRtl ? "origin-right" : "origin-left"}`}
          />
        </div>

        <motion.div
          style={{ x: springX }}
          className={`flex ${isRtl ? "lg:pr-24" : "lg:pl-24"}`}
        >
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={i}
              service={service}
              index={i}
              total={SERVICES.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const ServiceCard = ({ service, index, total, scrollYProgress }) => {
  const { t } = useTranslation();
  const cardRef = useRef(null);

  const imageY = useTransform(
    scrollYProgress,
    [index / total, (index + 1) / total],
    ["0%", "8%"],
  );

  const titleWords = service.title.split(" ");
  const firstWord = titleWords[0];
  const remainingWords = titleWords.slice(1).join(" ");

  return (
    <div
      ref={cardRef}
      className="relative h-screen w-[95vw] md:w-[90vw] lg:w-[85vw] flex-shrink-0 flex items-center justify-center px-6 md:px-16 lg:px-24 py-12"
    >
      {/* Background Index Number */}
      <div className="absolute top-12 right-12 md:top-16 md:right-24 rtl:right-auto rtl:left-12 md:rtl:left-24 text-[120px] md:text-[180px] font-light text-[#EAE7E4] leading-none select-none pointer-events-none font-Poppins opacity-60">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="relative flex flex-col lg:flex-row items-center w-full max-w-[1400px] gap-10 lg:gap-20">
        {/* Left Side: Image */}
        <div className="relative w-full lg:w-[55%] overflow-hidden group">
          <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-[#EAE7E4]">
            <motion.img
              style={{ y: imageY }}
              src={service.image}
              alt={service.title}
              className="absolute inset-0 w-full h-[115%] object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>

          {/* Floating detail tag */}
          <div className="absolute -bottom-1 -right-2 md:bottom-6 md:-right-3 rtl:right-auto rtl:-left-2 md:rtl:left-6 bg-[#FDFCFB] border border-[#EAE7E4] px-4 py-2 md:px-6 md:py-3 shadow-sm">
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A]">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="w-full lg:w-[45%] flex flex-col items-start rtl:items-flex-start relative z-10">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center gap-4 mb-6 md:mb-8"
          >
            <span className="text-[#DEB479] text-[11px] font-bold uppercase tracking-[0.4em]">
              {t("studioServices.label", "Boutique Services")}
            </span>
            <div className="h-[1px] w-12 md:w-16 bg-[#DEB479]/60" />
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="mb-6 md:mb-8 text-left rtl:text-right w-full"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#1A1A1A] leading-[1.1] font-Poppins">
              {firstWord}
            </h2>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#DEB479] leading-[1.1] font-Poppins mt-1">
              {remainingWords}
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-[#6B6661] font-light leading-relaxed mb-8 md:mb-10 max-w-md text-left rtl:text-right"
          >
            {service.desc}
          </motion.p>

          {/* Features */}
          <div className="w-full mb-10 md:mb-12">
            <div className="h-[1px] w-full bg-[#EAE7E4] mb-6" />
            <div className="grid grid-cols-1 gap-4">
              {service.features.map((feat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + idx * 0.08 }}
                  className="flex items-center gap-4 group/feature cursor-default"
                >
                  <div className="relative flex items-center justify-center w-6 h-6 flex-shrink-0">
                    <div className="absolute w-1.5 h-1.5 rounded-full bg-[#DEB479] transition-all duration-300 group-hover/feature:scale-0" />
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#DEB479] opacity-0 -translate-x-1 translate-y-1 rtl:translate-x-1 transition-all duration-300 group-hover/feature:opacity-100 group-hover/feature:translate-x-0 group-hover/feature:translate-y-0 rtl:group-hover/feature:rotate-[-90deg]" />
                  </div>
                  <span className="text-[13px] uppercase tracking-[0.15em] text-[#1A1A1A] font-medium transition-colors duration-300 group-hover/feature:text-[#DEB479] text-left rtl:text-right">
                    {feat}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative Vertical Line */}
        <div className="hidden xl:block absolute -left-8 rtl:left-auto rtl:-right-8 top-1/2 -translate-y-1/2 h-48 w-[1px] bg-gradient-to-b from-transparent via-[#DEB479]/20 to-transparent" />
      </div>
    </div>
  );
};

export default HorizontalScroll;
