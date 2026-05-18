

// import React from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";

// const stats = [
//   { number: "12+", label: "Years Experience" },
//   { number: "500+", label: "Projects Done" },
//   { number: "48", label: "Industry Awards" },
//   { number: "100%", label: "Client Satisfaction" },
// ];

// export default function LuxuryAbout() {
//   const sectionRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start end", "end start"],
//   });

//   const bgTextX = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
//   const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

//   return (
//     <section ref={sectionRef} className="relative bg-[#FCFBFA] py-24 md:py-32 lg:py-24 overflow-hidden">
      
//       {/* Animated Floating Background Text */}
//       <motion.div 
//         style={{ x: bgTextX }}
//         className="absolute top-20 left-0 whitespace-nowrap select-none pointer-events-none z-0"
//       >
//         <span className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-black text-[#DEB479]/[0.07] tracking-tighter leading-none">
//           Martini Viola • Martini Viola • Martini Viola
//         </span>
//       </motion.div>

//       <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
//           {/* Left: Image Composition */}
//           <motion.div 
//             initial={{ opacity: 0, x: -60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
//             viewport={{ once: true, margin: "-100px" }}
//             className="relative"
//           >
//             {/* Main Image */}
//             <div className="relative overflow-hidden group">
//               <motion.div style={{ y: imageY }} className="relative">
//                 <img
//                   src="images/m.jpg"
//                   alt="Martini Viola Studio"
//                   className="w-full h-[500px] md:h-[600px] lg:h-[700px] object-cover object-center"
//                 />
//               </motion.div>
              
//               {/* Subtle overlay */}
//               <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
//             </div>

//             {/* Decorative Elements */}
//             <motion.div 
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//               viewport={{ once: true }}
//               className="absolute -bottom-8 -left-8 w-48 h-48 md:w-64 md:h-64 border border-[#DEB479]/40 -z-10"
//             />
            
//             <motion.div 
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               transition={{ duration: 1, delay: 0.6 }}
//               viewport={{ once: true }}
//               className="absolute -top-4 -right-4 w-24 h-24 md:w-32 md:h-32 bg-[#DEB479]/10 -z-10"
//             />

//           </motion.div>

//           {/* Right: Content */}
//           <div className="lg:pl-8">
//             <motion.div
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, ease: "easeOut" }}
//               viewport={{ once: true, margin: "-100px" }}
//             >
//               {/* Label */}
//               <div className="flex items-center gap-4 mb-8">
             
//                 <span className="text-[10px] tracking-[0.3em] uppercase text-[#DEB479] font-bold">
//                   Est. 2026 — Damascus
//                 </span>
//               </div>

//               {/* Heading */}
//               <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-8 leading-[1.05] tracking-normal">
//                 The Art of <br />
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DEB479] to-[#C9A96E]">
//                   Pure Sound
//                 </span>
//               </h2>

//               {/* Body Text */}
//               <div className="space-y-6 max-w-lg mb-10">
//                 <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
//                   Where heritage meets modern engineering. We don't just record audio  
//                   we capture the soul of every performance in its most authentic form.
//                 </p>
//                 <p className="text-gray-500 text-sm md:text-base leading-relaxed">
//                   From high-fidelity recording to global distribution, our studio provides 
//                   a complete ecosystem for artists who refuse to compromise on quality.
//                 </p>
//               </div>

//               {/* Features List */}
//               <div className="grid grid-cols-2 gap-4 mb-12">
//                 {[
//                   "Premium Acoustics",
//                   "Analog & Digital",
//                   "Mastering Suite",
//                   "Global Distribution"
//                 ].map((item, i) => (
//                   <motion.div
//                     key={item}
//                     initial={{ opacity: 0, x: 20 }}
//                     whileInView={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: 0.1 * i }}
//                     viewport={{ once: true }}
//                     className="flex items-center gap-3"
//                   >
//                     <div className="w-1.5 h-1.5 rounded-full bg-[#DEB479]" />
//                     <span className="text-xs tracking-wide uppercase text-gray-700 font-semibold">
//                       {item}
//                     </span>
//                   </motion.div>
//                 ))}
//               </div>

//               {/* CTA Button - Matches Hero Style */}
//               <motion.a
//                 href="/About"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="group inline-flex items-center gap-4 px-10 py-4 bg-black text-white text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#DEB479] hover:text-black transition-all duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.15)]"
//               >
//                 <span>Read More</span>
//                 <svg 
//                   className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
//                   fill="none" 
//                   stroke="currentColor" 
//                   viewBox="0 0 24 24"
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </motion.a>
//             </motion.div>
//           </div>
//         </div>

      
//       </div>
//     </section>
//   );
// }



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

  // التحكم باتجاه حركة النص الخلفي ديناميكياً ليبقى متناسقاً بوجدان التصميم
  const bgTextX = useTransform(
    scrollYProgress, 
    [0, 1], 
    isRtl ? ["0%", "20%"] : ["0%", "-20%"]
  );
  
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section ref={sectionRef} className="relative bg-[#FCFBFA] py-24 md:py-32 lg:py-24 overflow-hidden">
      
      {/* Animated Floating Background Text - تم استبدال left بـ start */}
      <motion.div 
        style={{ x: bgTextX }}
        className="absolute top-20 start-0 whitespace-nowrap select-none pointer-events-none z-0"
      >
        <span className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-black text-[#DEB479]/[0.07] tracking-tighter leading-none">
          Martini Viola • Martini Viola • Martini Viola
        </span>
      </motion.div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left: Image Composition */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative overflow-hidden group">
              <motion.div style={{ y: imageY }} className="relative">
                <img
                  src="images/m.jpg"
                  alt="Martini Viola Studio"
                  className="w-full h-[500px] md:h-[600px] lg:h-[700px] object-cover object-center"
                />
              </motion.div>
              
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>

            {/* Decorative Elements - تم استبدال الحواف الثابتة بالمنطقية start و end للمحافظة على الأبعاد التناظرية */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-8 -start-8 w-48 h-48 md:w-64 md:h-64 border border-[#DEB479]/40 -z-10"
            />
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute -top-4 -end-4 w-24 h-24 md:w-32 md:h-32 bg-[#DEB479]/10 -z-10"
            />
          </motion.div>

          {/* Right: Content */}
          <div className="lg:pe-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Label */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#DEB479] font-bold">
                  {t("about.pretitle", "Est. 2026 — Damascus")}
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-8 leading-[1.05] tracking-normal">
                {t("about.titlePart1", "The Art of")} <br />
                <span className="text-[#DEB479]">
                  {t("about.titlePart2", "Pure Sound")}
                </span>
              </h2>

              {/* Body Text */}
              <div className="space-y-6 max-w-lg mb-10">
                <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
                  {t("about.desc1", "Where heritage meets modern engineering. We don't just record audio we capture the soul of every performance in its most authentic form.")}
                </p>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                  {t("about.desc2", "From high-fidelity recording to global distribution, our studio provides a complete ecosystem for artists who refuse to compromise on quality.")}
                </p>
              </div>

              {/* Features List */}
              <div className="grid grid-cols-2 gap-4 mb-12">
                {[
                  t("about.features.premium", "Premium Acoustics"),
                  t("about.features.analog", "Analog & Digital"),
                  t("about.features.mastering", "Mastering Suite"),
                  t("about.features.distribution", "Global Distribution")
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * i }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#DEB479]" />
                    <span className="text-xs tracking-wide uppercase text-gray-700 font-semibold">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.a
                href="/About"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-4 px-10 py-4 bg-black text-white text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#DEB479] hover:text-black transition-all duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.15)]"
              >
                <span>{t("about.cta", "Read More")}</span>
                <svg 
                  className={`w-4 h-4 transform transition-transform ${isRtl ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}