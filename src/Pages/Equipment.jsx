// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ChevronRight,
//   ChevronLeft,
//   Zap,
//   ListChecks,
//   Activity,
// } from "lucide-react";

// // المصفوفة المحدثة بجميع المجموعات والأجهزة المطلوبة
// const studioGear = [
//   // --- Studio Monitors ---
//   {
//     id: 1,
//     title: "NEUMANN Monitor",
//     brand: "Neumann",
//     category: "Studio Monitors",
//     image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
//     overview:
//       "Precision studio monitor offering neutral sound reproduction and excellent imaging.",
//     soundCharacter:
//       "Extremely flat, accurate, and detailed frequency response.",
//     specifications: {
//       type: "Active Studio Monitor",
//       driver: "Bi-amplified",
//       frequency: "34 Hz - 21 kHz",
//       cabinet: "Mathematically Modeled",
//     },
//     features: [
//       "High precision waveguide",
//       "Acoustical controls for room EQ",
//       "Low harmonic distortion",
//       "Professional reference grade",
//     ],
//   },
//   {
//     id: 2,
//     title: "ADAM A7",
//     brand: "ADAM Audio",
//     category: "Studio Monitors",
//     image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
//     overview:
//       "Industry-standard nearfield monitor known for its proprietary ribbon tweeter technology.",
//     soundCharacter: "Crisp highs, punchy mids, and tight low-end definition.",
//     specifications: {
//       tweeter: "X-ART Tweeter",
//       woofer: "7-inch Carbon/Rohacell",
//       amplification: "PWM amplifiers",
//     },
//     features: [
//       "Extended high-frequency response",
//       "Front-panel bass reflex ports",
//       "Room adaptation shelving filters",
//       "Broad sweet spot",
//     ],
//   },
//   {
//     id: 3,
//     title: "Tannoy Gold",
//     brand: "Tannoy",
//     category: "Studio Monitors",
//     image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
//     overview:
//       "Premium bi-amplified nearfield studio reference monitor with Dual Concentric driver.",
//     soundCharacter: "Phase-coherent, warm, and exceptionally musical imaging.",
//     specifications: {
//       driverType: "Dual Concentric",
//       amplification: "Class-AB",
//       inputs: "XLR, TRS",
//     },
//     features: [
//       "Point source phase alignment",
//       "Front-firing bass port",
//       "Titanium tweeter with Tulip Waveguide",
//       "Dedicated input trim",
//     ],
//   },
//   {
//     id: 4,
//     title: "M-Audio Monitor",
//     brand: "M-Audio",
//     category: "Studio Monitors",
//     image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
//     overview:
//       "Reliable desktop and studio monitor offering great value and solid acoustic performance.",
//     soundCharacter: "Balanced, punchy, and clear for everyday tracking.",
//     specifications: {
//       woofer: "Kevlar driver",
//       tweeter: "Silk dome",
//       cabinet: "Acoustically-inert MDF",
//     },
//     features: [
//       "Optimized rear port",
//       "High-temp voice coil",
//       "Acoustic Space Control",
//       "Excellent translation",
//     ],
//   },

//   // --- Microphones ---
//   {
//     id: 5,
//     title: "NEUMANN U87",
//     brand: "Neumann",
//     category: "Microphones",
//     image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
//     overview:
//       "The industry-standard large-diaphragm condenser microphone for professional studios.",
//     soundCharacter:
//       "Warm, rich, and naturally balanced with a slight midrange presence.",
//     specifications: {
//       type: "Condenser",
//       patterns: "Omni, Cardioid, Figure-8",
//       pad: "-10 dB switch",
//     },
//     features: [
//       "Dual-diaphragm capsule",
//       "Classic vocal microphone",
//       "Excellent signal-to-noise ratio",
//       "Switchable low-frequency roll-off",
//     ],
//   },
//   {
//     id: 6,
//     title: "NEUMANN TLM 103",
//     brand: "Neumann",
//     category: "Microphones",
//     image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
//     overview:
//       "Transformerless large-diaphragm condenser offering pristine clarity and extremely low noise.",
//     soundCharacter: "Modern, bright, transparent with deep bass response.",
//     specifications: {
//       type: "Condenser",
//       pattern: "Cardioid",
//       selfNoise: "7 dB-A",
//     },
//     features: [
//       "Transformerless circuitry",
//       "Based on U87 capsule design",
//       "High SPL handling",
//       "Perfect for voiceovers & broadcasting",
//     ],
//   },
//   {
//     id: 7,
//     title: "TUBE Microphone",
//     brand: "Custom / Classic",
//     category: "Microphones",
//     image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
//     overview:
//       "High-end tube condenser microphone delivering vintage character and smooth saturation.",
//     soundCharacter: "Silky highs, lush midrange, and vintage analog warmth.",
//     specifications: {
//       type: "Tube Condenser",
//       tube: "Selected 12AX7 / ECC83",
//       powerSupply: "External PSU",
//     },
//     features: [
//       "Hand-selected vacuum tube",
//       "Variable polar patterns",
//       "Custom-wound transformer",
//       "Harmonically rich capture",
//     ],
//   },
//   {
//     id: 8,
//     title: "AKG C214",
//     brand: "AKG",
//     category: "Microphones",
//     image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
//     overview:
//       "Professional large-diaphragm condenser mic designed as a cost-effective alternative to the C414.",
//     soundCharacter: "Detailed, upfront, with a slight high-frequency lift.",
//     specifications: {
//       type: "Condenser",
//       pattern: "Cardioid",
//       pad: "-20 dB",
//     },
//     features: [
//       "C414 family capsule",
//       "Integrated suspension",
//       "High dynamic range",
//       "Bass-cut filter",
//     ],
//   },
//   {
//     id: 9,
//     title: "Behringer C-1 (Strings)",
//     brand: "Behringer",
//     category: "Microphones",
//     image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
//     overview:
//       "Studio condenser microphone explicitly selected for tracking orchestral and acoustic strings.",
//     soundCharacter: "Flat, open, and responsive to acoustic nuances.",
//     specifications: {
//       type: "Condenser",
//       pattern: "Cardioid",
//       connector: "Gold-plated XLR",
//     },
//     features: [
//       "Ideal for acoustic instruments",
//       "Ultra-low noise transformerless FET",
//       "LED indicates phantom power",
//       "Rugged construction",
//     ],
//   },
//   {
//     id: 10,
//     title: "Shure BC",
//     brand: "Shure",
//     category: "Microphones",
//     image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
//     overview:
//       "Dynamic broadcast-style microphone tailored for vocal presence and noise rejection.",
//     soundCharacter: "Smooth, flat, wide-range, with classic broadcast depth.",
//     specifications: {
//       type: "Dynamic",
//       pattern: "Cardioid",
//       shielding: "Electromagnetic",
//     },
//     features: [
//       "Bass roll-off controls",
//       "Mid-range emphasis (presence boost)",
//       "Internal air suspension shock isolation",
//       "Highly effective pop filter",
//     ],
//   },

//   // --- Headphones ---
//   {
//     id: 11,
//     title: "Beyerdynamic Pro",
//     brand: "Beyerdynamic",
//     category: "Headphones",
//     image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
//     overview:
//       "Reference-class studio headphones designed for critical listening, mixing, and mastering.",
//     soundCharacter: "Analytical, spacious, transparent, and accurate.",
//     specifications: {
//       type: "Open/Closed back",
//       impedance: "250 Ohms",
//       frequency: "5 Hz - 35 kHz",
//     },
//     features: [
//       "Exceptional spatial reproduction",
//       "Robust spring steel headband",
//       "Soft velour ear pads",
//       "Handcrafted in Germany",
//     ],
//   },
//   {
//     id: 12,
//     title: "AKG Studio",
//     brand: "AKG",
//     category: "Headphones",
//     image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
//     overview:
//       "Professional over-ear studio headphones delivering legendary AKG sound quality.",
//     soundCharacter: "Natural, uncolored, and highly detailed.",
//     specifications: {
//       type: "Semi-open",
//       driver: "XXL Transducers",
//       cable: "Detachable mini-XLR",
//     },
//     features: [
//       "Patented Varimotion diaphragms",
//       "Self-adjusting headband",
//       "Excellent wearing comfort",
//       "Accurate signal transfer",
//     ],
//   },

//   // --- Control and Mix ---
//   {
//     id: 13,
//     title: "SPL Control Room",
//     brand: "SPL",
//     category: "Control and Mix",
//     image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
//     overview:
//       "High-end monitor controller ensuring a pristine audio path between interface and monitors.",
//     soundCharacter: "Completely transparent, analog precision.",
//     specifications: {
//       type: "Monitor Controller",
//       inputs: "Multiple Stereo/Source",
//       outputs: "Multiple Speaker Pairs",
//     },
//     features: [
//       "Active analog volume control",
//       "Talkback functionality",
//       "Crossfeed control for headphones",
//       "Subwoofer management",
//     ],
//   },
//   {
//     id: 14,
//     title: "Wings 64 Channel",
//     brand: "Wings",
//     category: "Control and Mix",
//     image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
//     overview:
//       "Massive 64-channel professional mixing console for ultimate analog summing and routing control.",
//     soundCharacter: "Huge analog headroom, punchy, and incredibly musical.",
//     specifications: {
//       channels: "64 Analog Strips",
//       buses: "Comprehensive routing",
//       eq: "Fully parametric per channel",
//     },
//     features: [
//       "Premium analog summing",
//       "Motorized faders capability",
//       "Extensive metering bridge",
//       "Studio centerpiece design",
//     ],
//   },
//   {
//     id: 15,
//     title: "SPL GoldMike MK2",
//     brand: "SPL",
//     category: "Preamp",
//     image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
//     overview:
//       "High-end dual-channel tube microphone preamp combining clarity and analog warmth.",
//     soundCharacter: "Warm, open, detailed with subtle tube saturation.",
//     specifications: {
//       channels: 2,
//       gain: "Up to 67 dB",
//       tubes: "ECC83 (12AX7)",
//       phantomPower: "Yes",
//     },
//     features: [
//       "Class-A tube hybrid design",
//       "Flair enhancement circuit",
//       "Low noise floor",
//       "High headroom",
//     ],
//   },
//   {
//     id: 16,
//     title: "Universal Audio 610 Tube Preamp",
//     brand: "Universal Audio",
//     category: "Preamp",
//     image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
//     overview:
//       "Legendary all-tube preamp known for its rich vintage tone and musical saturation.",
//     soundCharacter: "Vintage, warm, thick with harmonic coloration.",
//     specifications: {
//       type: "All-tube",
//       inputs: "Mic, Line, Hi-Z",
//       controls: "Gain, Level",
//     },
//     features: [
//       "Classic 610 circuit",
//       "Smooth saturation control",
//       "Instrument DI input",
//       "Studio-grade analog tone",
//     ],
//   },
//   {
//     id: 17,
//     title: "T4 Optical Compressor",
//     brand: "Universal Audio",
//     category: "Preamp",
//     image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
//     overview:
//       "Optical compression module used in classic units like LA-2A and LA-610.",
//     soundCharacter: "Very smooth, slow, musical compression.",
//     specifications: {
//       type: "Optical",
//       response: "Program dependent",
//     },
//     features: [
//       "Light-based gain reduction",
//       "Smooth attack and release",
//       "Transparent dynamic control",
//       "Vintage compression behavior",
//     ],
//   },
//   {
//     id: 18,
//     title: "Universal Audio LA-610 MKII",
//     brand: "Universal Audio",
//     category: "Preamp",
//     image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
//     overview:
//       "Complete analog channel strip combining the 610 preamp and T4 optical compressor.",
//     soundCharacter: "Warm, rich, controlled with classic analog vibe.",
//     specifications: {
//       preamp: "610 tube preamp",
//       compressor: "T4 optical",
//       eq: "2-band EQ",
//     },
//     features: [
//       "Preamp + compressor in one unit",
//       "Vintage analog workflow",
//       "Gain staging control",
//       "Perfect for vocal chains",
//     ],
//   },
//   {
//     id: 19,
//     title: "MIDAS 502",
//     brand: "MIDAS",
//     category: "Preamp",
//     image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
//     overview:
//       "Clean and transparent microphone preamp with classic MIDAS console sound.",
//     soundCharacter: "Neutral, clean, very low coloration.",
//     specifications: {
//       channels: 1,
//       gain: "Up to 60 dB",
//       phantomPower: "Yes",
//     },
//     features: [
//       "Low noise design",
//       "High headroom",
//       "Reliable performance",
//       "Compact size",
//     ],
//   },
//   {
//     id: 20,
//     title: "Klark Teknik 2A-KT",
//     brand: "Klark Teknik",
//     category: "Preamp",
//     image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
//     overview:
//       "Classic tube optical compressor inspired by the legendary LA-2A design.",
//     soundCharacter: "Smooth, warm, and musical compression.",
//     specifications: {
//       type: "Optical tube compressor",
//       controls: "Peak Reduction, Gain",
//     },
//     features: [
//       "All-tube circuit",
//       "Simple 2-knob control",
//       "Vintage compression response",
//       "Ideal for vocals and bass",
//     ],
//   },
// ];

// // استخراج التصنيفات الفريدة من المصفوفة
// const categories = [
//   "Preamp",
//   "Studio Monitors",
//   "Microphones",
//   "Headphones",
//   "Control and Mix",
// ];

// const ModernPreampShowcase = () => {
//   const [activeCategory, setActiveCategory] = useState("Preamp");
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   // تصفية المصفوفة بناءً على التصنيف المختار
//   const filteredGear = studioGear.filter(
//     (item) => item.category === activeCategory,
//   );

//   // في حال لم يكن هناك عناصر (حماية إضافية)، يتم أخذ أول عنصر
//   const currentItem = filteredGear[activeIndex] || filteredGear[0];

//   return (
//     <div className="bg-[#DEB479] min-h-screen w-full flex items-center justify-center overflow-auto font-sans text-white pt-[64px] lg:pt-0">
//       <div className="w-full h-full flex flex-col lg:pl-24">
//         <div className="w-full bg-white border-b border-gray-100 sticky top-0 z-20 font-sans">
//           {/* --- 1. التصميم للشاشات الكبيرة (lg فأكبر) --- */}
//           <div className="hidden lg:block">
//             <div className="max-w-full overflow-x-auto no-scrollbar">
//               <div className="flex items-center justify-center py-4 space-x-12">
//                 {categories.map((cat) => (
//                   <h2
//                     key={cat}
//                     onClick={() => {
//                       setActiveCategory(cat);
//                       setActiveIndex(0);
//                     }}
//                     className={`py-2 font-bold text-[17px] uppercase tracking-widest cursor-pointer whitespace-nowrap transition-all duration-300 relative ${
//                       activeCategory === cat
//                         ? "text-[#DEB479]"
//                         : "text-[#A1A1AA] hover:text-[#DEB479]/70"
//                     }`}
//                   >
//                     {cat}
//                     {activeCategory === cat && (
//                       <motion.div
//                         layoutId="activeTab"
//                         className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#DEB479]"
//                       />
//                     )}
//                   </h2>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Dropdown List --- */}
//           <div className="lg:hidden relative">
//             <div
//               className="flex items-center justify-between px-6 py-4 cursor-pointer bg-white"
//               onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//             >
//               <span className="text-[#A1A1AA] text-xs font-bold uppercase tracking-widest">
//                 Category
//               </span>
//               <div className="flex items-center gap-2">
//                 <span className="font-bold text-[16px] uppercase tracking-widest text-[#DEB479]">
//                   {activeCategory}
//                 </span>
//                 <motion.div animate={{ rotate: isDropdownOpen ? 180 : 0 }}>
//                   <ChevronRight className="w-5 h-5 text-[#DEB479] transform rotate-90" />
//                 </motion.div>
//               </div>
//             </div>

//             {/* القائمة المنسدلة */}
//             <AnimatePresence>
//               {isDropdownOpen && (
//                 <motion.div
//                   initial={{ opacity: 0, y: -10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-50 z-50"
//                 >
//                   <div className="flex flex-col py-2">
//                     {categories.map((cat) => (
//                       <div
//                         key={cat}
//                         onClick={() => {
//                           setActiveCategory(cat);
//                           setActiveIndex(0);
//                           setIsDropdownOpen(false);
//                         }}
//                         className={`px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors cursor-pointer ${
//                           activeCategory === cat
//                             ? "bg-[#DEB479]/10 text-[#DEB479]"
//                             : "text-zinc-500 active:bg-gray-50"
//                         }`}
//                       >
//                         {cat}
//                       </div>
//                     ))}
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         </div>

//         <div className="flex-[4] flex border-b border-white/5 min-h-[58vh] lg:min-h-[62vh]">
//           {filteredGear.map((item, index) => (
//             <motion.div
//               key={item.id}
//               onClick={() => setActiveIndex(index)}
//               animate={{ width: activeIndex === index ? "85%" : "15%" }}
//               className="relative cursor-pointer overflow-hidden border-r border-white/5 transition-all duration-500 ease-in-out group"
//             >
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
//                   activeIndex === index
//                     ? "opacity-90 scale-105"
//                     : "blur-sm grayscale bg-black/20 opacity-30 group-hover:opacity-50"
//                 }`}
//               />
//               <div className="absolute inset-0 bg-black/30" />
//               <div className="absolute inset-0 flex flex-col justify-end p-3">
//                 {activeIndex === index ? (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="max-w-md"
//                   >
//                     <h2 className="text-3xl lg:text-4xl font-bold tracking-normal leading-none mb-7">
//                       {item.title}
//                     </h2>
//                   </motion.div>
//                 ) : (
//                   <div className="h-full flex items-center justify-center">
//                     <span
//                       className="font-bold text-lg tracking-[0.3em] vertical-text transform rotate-180 opacity-95 uppercase"
//                       style={{ writingMode: "vertical-rl" }}
//                     >
//                       {item.brand}
//                     </span>
//                   </div>
//                 )}
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* الجزء السفلي: عرض التفاصيل المعمقة للجهاز المختار */}
//         {currentItem && (
//           <div className="flex-1 bg-white py-16 px-6 md:py-16 md:px-16 relative">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentItem.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 0.4 }}
//                 className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1.5fr] gap-8 md:gap-12 h-full"
//               >
//                 {/* العمود الأول: الوصف العام */}
//                 <div className="space-y-6">
//                   <div>
//                     <h4 className="flex items-center gap-2 text-zinc-600 text-xs font-bold tracking-widest uppercase mb-4 -ml-3">
//                       <Activity className="w-6 h-6 text-gray-500" /> Overview &
//                       Character
//                     </h4>
//                     <p className="text-xl text-zinc-400 font-medium leading-relaxed">
//                       {currentItem.overview}
//                     </p>
//                     <p className="mt-4 text-zinc-400 ">
//                       " {currentItem.soundCharacter} "
//                     </p>
//                   </div>
//                 </div>

//                 {/* العمود الثاني: المواصفات الفنية */}
//                 <div className="space-y-6">
//                   <h4 className="flex items-center gap-2 text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4 -ml-3">
//                     <ListChecks className="w-6 h-6 text-gray-500" /> Key
//                     Features
//                   </h4>
//                   <ul className="grid grid-cols-1 gap-3">
//                     {currentItem.features.map((feature, i) => (
//                       <li
//                         key={i}
//                         className="flex items-center gap-3 text-sm text-zinc-700"
//                       >
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 {/* العمود الثالث: المميزات */}
//                 <div className="space-y-6">
//                   <h4 className="flex items-center gap-2 text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4 -ml-3">
//                     <Zap className="w-6 h-6 text-gray-500" /> Technical Specs
//                   </h4>
//                   <div className="space-y-1">
//                     {Object.entries(currentItem.specifications).map(
//                       ([key, value]) => (
//                         <div key={key} className="grid grid-cols-2 pb-2">
//                           <span className="text-zinc-500 text-sm capitalize">
//                             {key.replace(/([A-Z])/g, " $1")}
//                           </span>
//                           <span className="text-zinc-400 text-sm font-mono">
//                             {value.toString()}
//                           </span>
//                         </div>
//                       ),
//                     )}
//                   </div>
//                 </div>
//               </motion.div>
//             </AnimatePresence>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ModernPreampShowcase;





import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ChevronRight,
  ListChecks,
  Activity,
  Zap,
} from "lucide-react";

const ModernPreampShowcase = () => {
  const { t } = useTranslation();

  // مصفوفة الأجهزة مع ربط المفاتيح بـ i18next والاحتفاظ بأسماء الأجهزة بالإنجليزية فطرية وثابتة
  const studioGear = [
    // --- Studio Monitors ---
    {
      id: 1,
      title: "NEUMANN Monitor",
      brand: "Neumann",
      category: "Studio Monitors",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      overview: t("studioGear.items.0.overview", "Precision studio monitor offering neutral sound reproduction and excellent imaging."),
      soundCharacter: t("studioGear.items.0.soundCharacter", "Extremely flat, accurate, and detailed frequency response."),
      specifications: {
        type: t("studioGear.specs.type.active", "Active Studio Monitor"),
        driver: t("studioGear.specs.driver.biAmp", "Bi-amplified"),
        frequency: "34 Hz - 21 kHz",
        cabinet: t("studioGear.specs.cabinet.math", "Mathematically Modeled"),
      },
      features: [
        t("studioGear.items.0.features.0", "High precision waveguide"),
        t("studioGear.items.0.features.1", "Acoustical controls for room EQ"),
        t("studioGear.items.0.features.2", "Low harmonic distortion"),
        t("studioGear.items.0.features.3", "Professional reference grade"),
      ],
    },
    {
      id: 2,
      title: "ADAM A7",
      brand: "ADAM Audio",
      category: "Studio Monitors",
      image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
      overview: t("studioGear.items.1.overview", "Industry-standard nearfield monitor known for its proprietary ribbon tweeter technology."),
      soundCharacter: t("studioGear.items.1.soundCharacter", "Crisp highs, punchy mids, and tight low-end definition."),
      specifications: {
        tweeter: "X-ART Tweeter",
        woofer: "7-inch Carbon/Rohacell",
        amplification: "PWM amplifiers",
      },
      features: [
        t("studioGear.items.1.features.0", "Extended high-frequency response"),
        t("studioGear.items.1.features.1", "Front-panel bass reflex ports"),
        t("studioGear.items.1.features.2", "Room adaptation shelving filters"),
        t("studioGear.items.1.features.3", "Broad sweet spot"),
      ],
    },
    {
      id: 3,
      title: "Tannoy Gold",
      brand: "Tannoy",
      category: "Studio Monitors",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      overview: t("studioGear.items.2.overview", "Premium bi-amplified nearfield studio reference monitor with Dual Concentric driver."),
      soundCharacter: t("studioGear.items.2.soundCharacter", "Phase-coherent, warm, and exceptionally musical imaging."),
      specifications: {
        driverType: "Dual Concentric",
        amplification: "Class-AB",
        inputs: "XLR, TRS",
      },
      features: [
        t("studioGear.items.2.features.0", "Point source phase alignment"),
        t("studioGear.items.2.features.1", "Front-firing bass port"),
        t("studioGear.items.2.features.2", "Titanium tweeter with Tulip Waveguide"),
        t("studioGear.items.2.features.3", "Dedicated input trim"),
      ],
    },
    {
      id: 4,
      title: "M-Audio Monitor",
      brand: "M-Audio",
      category: "Studio Monitors",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
      overview: t("studioGear.items.3.overview", "Reliable desktop and studio monitor offering great value and solid acoustic performance."),
      soundCharacter: t("studioGear.items.3.soundCharacter", "Balanced, punchy, and clear for everyday tracking."),
      specifications: {
        woofer: "Kevlar driver",
        tweeter: "Silk dome",
        cabinet: "Acoustically-inert MDF",
      },
      features: [
        t("studioGear.items.3.features.0", "Optimized rear port"),
        t("studioGear.items.3.features.1", "High-temp voice coil"),
        t("studioGear.items.3.features.2", "Acoustic Space Control"),
        t("studioGear.items.3.features.3", "Excellent translation"),
      ],
    },
    // --- Microphones ---
    {
      id: 5,
      title: "NEUMANN U87",
      brand: "Neumann",
      category: "Microphones",
      image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
      overview: t("studioGear.items.4.overview", "The industry-standard large-diaphragm condenser microphone for professional studios."),
      soundCharacter: t("studioGear.items.4.soundCharacter", "Warm, rich, and naturally balanced with a slight midrange presence."),
      specifications: {
        type: t("studioGear.specs.type.condenser", "Condenser"),
        patterns: "Omni, Cardioid, Figure-8",
        pad: "-10 dB switch",
      },
      features: [
        t("studioGear.items.4.features.0", "Dual-diaphragm capsule"),
        t("studioGear.items.4.features.1", "Classic vocal microphone"),
        t("studioGear.items.4.features.2", "Excellent signal-to-noise ratio"),
        t("studioGear.items.4.features.3", "Switchable low-frequency roll-off"),
      ],
    },
    {
      id: 6,
      title: "NEUMANN TLM 103",
      brand: "Neumann",
      category: "Microphones",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      overview: t("studioGear.items.5.overview", "Transformerless large-diaphragm condenser offering pristine clarity and extremely low noise."),
      soundCharacter: t("studioGear.items.5.soundCharacter", "Modern, bright, transparent with deep bass response."),
      specifications: {
        type: t("studioGear.specs.type.condenser", "Condenser"),
        pattern: "Cardioid",
        selfNoise: "7 dB-A",
      },
      features: [
        t("studioGear.items.5.features.0", "Transformerless circuitry"),
        t("studioGear.items.5.features.1", "Based on U87 capsule design"),
        t("studioGear.items.5.features.2", "High SPL handling"),
        t("studioGear.items.5.features.3", "Perfect for voiceovers & broadcasting"),
      ],
    },
    {
      id: 7,
      title: "TUBE Microphone",
      brand: "Custom / Classic",
      category: "Microphones",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
      overview: t("studioGear.items.6.overview", "High-end tube condenser microphone delivering vintage character and smooth saturation."),
      soundCharacter: t("studioGear.items.6.soundCharacter", "Silky highs, lush midrange, and vintage analog warmth."),
      specifications: {
        type: t("studioGear.specs.type.tubeCondenser", "Tube Condenser"),
        tube: "Selected 12AX7 / ECC83",
        powerSupply: "External PSU",
      },
      features: [
        t("studioGear.items.6.features.0", "Hand-selected vacuum tube"),
        t("studioGear.items.6.features.1", "Variable polar patterns"),
        t("studioGear.items.6.features.2", "Custom-wound transformer"),
        t("studioGear.items.6.features.3", "Harmonically rich capture"),
      ],
    },
    {
      id: 8,
      title: "AKG C214",
      brand: "AKG",
      category: "Microphones",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      overview: t("studioGear.items.7.overview", "Professional large-diaphragm condenser mic designed as a cost-effective alternative to the C414."),
      soundCharacter: t("studioGear.items.7.soundCharacter", "Detailed, upfront, with a slight high-frequency lift."),
      specifications: {
        type: t("studioGear.specs.type.condenser", "Condenser"),
        pattern: "Cardioid",
        pad: "-20 dB",
      },
      features: [
        t("studioGear.items.7.features.0", "C414 family capsule"),
        t("studioGear.items.7.features.1", "Integrated suspension"),
        t("studioGear.items.7.features.2", "High dynamic range"),
        t("studioGear.items.7.features.3", "Bass-cut filter"),
      ],
    },
    {
      id: 9,
      title: "Behringer C-1 (Strings)",
      brand: "Behringer",
      category: "Microphones",
      image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
      overview: t("studioGear.items.8.overview", "Studio condenser microphone explicitly selected for tracking orchestral and acoustic strings."),
      soundCharacter: t("studioGear.items.8.soundCharacter", "Flat, open, and responsive to acoustic nuances."),
      specifications: {
        type: t("studioGear.specs.type.condenser", "Condenser"),
        pattern: "Cardioid",
        connector: "Gold-plated XLR",
      },
      features: [
        t("studioGear.items.8.features.0", "Ideal for acoustic instruments"),
        t("studioGear.items.8.features.1", "Ultra-low noise transformerless FET"),
        t("studioGear.items.8.features.2", "LED indicates phantom power"),
        t("studioGear.items.8.features.3", "Rugged construction"),
      ],
    },
    {
      id: 10,
      title: "Shure BC",
      brand: "Shure",
      category: "Microphones",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      overview: t("studioGear.items.9.overview", "Dynamic broadcast-style microphone tailored for vocal presence and noise rejection."),
      soundCharacter: t("studioGear.items.9.soundCharacter", "Smooth, flat, wide-range, with classic broadcast depth."),
      specifications: {
        type: t("studioGear.specs.type.dynamic", "Dynamic"),
        pattern: "Cardioid",
        shielding: t("studioGear.specs.shielding.electro", "Electromagnetic"),
      },
      features: [
        t("studioGear.items.9.features.0", "Bass roll-off controls"),
        t("studioGear.items.9.features.1", "Mid-range emphasis (presence boost)"),
        t("studioGear.items.9.features.2", "Internal air suspension shock isolation"),
        t("studioGear.items.9.features.3", "Highly effective pop filter"),
      ],
    },
    // --- Headphones ---
    {
      id: 11,
      title: "Beyerdynamic Pro",
      brand: "Beyerdynamic",
      category: "Headphones",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
      overview: t("studioGear.items.10.overview", "Reference-class studio headphones designed for critical listening, mixing, and mastering."),
      soundCharacter: t("studioGear.items.10.soundCharacter", "Analytical, spacious, transparent, and accurate."),
      specifications: {
        type: t("studioGear.specs.type.openClosed", "Open/Closed back"),
        impedance: "250 Ohms",
        frequency: "5 Hz - 35 kHz",
      },
      features: [
        t("studioGear.items.10.features.0", "Exceptional spatial reproduction"),
        t("studioGear.items.10.features.1", "Robust spring steel headband"),
        t("studioGear.items.10.features.2", "Soft velour ear pads"),
        t("studioGear.items.10.features.3", "Handcrafted in Germany"),
      ],
    },
    {
      id: 12,
      title: "AKG Studio",
      brand: "AKG",
      category: "Headphones",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      overview: t("studioGear.items.11.overview", "Professional over-ear studio headphones delivering legendary AKG sound quality."),
      soundCharacter: t("studioGear.items.11.soundCharacter", "Natural, uncolored, and highly detailed."),
      specifications: {
        type: t("studioGear.specs.type.semiOpen", "Semi-open"),
        driver: "XXL Transducers",
        cable: "Detachable mini-XLR",
      },
      features: [
        t("studioGear.items.11.features.0", "Patented Varimotion diaphragms"),
        t("studioGear.items.11.features.1", "Self-adjusting headband"),
        t("studioGear.items.11.features.2", "Excellent wearing comfort"),
        t("studioGear.items.11.features.3", "Accurate signal transfer"),
      ],
    },
    // --- Control and Mix ---
    {
      id: 13,
      title: "SPL Control Room",
      brand: "SPL",
      category: "Control and Mix",
      image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
      overview: t("studioGear.items.12.overview", "High-end monitor controller ensuring a pristine audio path between interface and monitors."),
      soundCharacter: t("studioGear.items.12.soundCharacter", "Completely transparent, analog precision."),
      specifications: {
        type: t("studioGear.specs.type.monitorController", "Monitor Controller"),
        inputs: t("studioGear.specs.inputs.multipleStereo", "Multiple Stereo/Source"),
        outputs: t("studioGear.specs.outputs.multipleSpeakers", "Multiple Speaker Pairs"),
      },
      features: [
        t("studioGear.items.12.features.0", "Active analog volume control"),
        t("studioGear.items.12.features.1", "Talkback functionality"),
        t("studioGear.items.12.features.2", "Crossfeed control for headphones"),
        t("studioGear.items.12.features.3", "Subwoofer management"),
      ],
    },
    {
      id: 14,
      title: "Wings 64 Channel",
      brand: "Wings",
      category: "Control and Mix",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      overview: t("studioGear.items.13.overview", "Massive 64-channel professional mixing console for ultimate analog summing and routing control."),
      soundCharacter: t("studioGear.items.13.soundCharacter", "Huge analog headroom, punchy, and incredibly musical."),
      specifications: {
        channels: t("studioGear.specs.channels.64strips", "64 Analog Strips"),
        buses: t("studioGear.specs.buses.comprehensive", "Comprehensive routing"),
        eq: t("studioGear.specs.eq.parametric", "Fully parametric per channel"),
      },
      features: [
        t("studioGear.items.13.features.0", "Premium analog summing"),
        t("studioGear.items.13.features.1", "Motorized faders capability"),
        t("studioGear.items.13.features.2", "Extensive metering bridge"),
        t("studioGear.items.13.features.3", "Studio centerpiece design"),
      ],
    },
    // --- Preamp ---
    {
      id: 15,
      title: "SPL GoldMike MK2",
      brand: "SPL",
      category: "Preamp",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
      overview: t("studioGear.items.14.overview", "High-end dual-channel tube microphone preamp combining clarity and analog warmth."),
      soundCharacter: t("studioGear.items.14.soundCharacter", "Warm, open, detailed with subtle tube saturation."),
      specifications: {
        channels: "2",
        gain: "Up to 67 dB",
        tubes: "ECC83 (12AX7)",
        phantomPower: t("studioGear.specs.phantom.yes", "Yes"),
      },
      features: [
        t("studioGear.items.14.features.0", "Class-A tube hybrid design"),
        t("studioGear.items.14.features.1", "Flair enhancement circuit"),
        t("studioGear.items.14.features.2", "Low noise floor"),
        t("studioGear.items.14.features.3", "High headroom"),
      ],
    },
    {
      id: 16,
      title: "Universal Audio 610 Tube Preamp",
      brand: "Universal Audio",
      category: "Preamp",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      overview: t("studioGear.items.15.overview", "Legendary all-tube preamp known for its rich vintage tone and musical saturation."),
      soundCharacter: t("studioGear.items.15.soundCharacter", "Vintage, warm, thick with harmonic coloration."),
      specifications: {
        type: t("studioGear.specs.type.allTube", "All-tube"),
        inputs: "Mic, Line, Hi-Z",
        controls: "Gain, Level",
      },
      features: [
        t("studioGear.items.15.features.0", "Classic 610 circuit"),
        t("studioGear.items.15.features.1", "Smooth saturation control"),
        t("studioGear.items.15.features.2", "Instrument DI input"),
        t("studioGear.items.15.features.3", "Studio-grade analog tone"),
      ],
    },
    {
      id: 17,
      title: "T4 Optical Compressor",
      brand: "Universal Audio",
      category: "Preamp",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
      overview: t("studioGear.items.16.overview", "Optical compression module used in classic units like LA-2A and LA-610."),
      soundCharacter: t("studioGear.items.16.soundCharacter", "Very smooth, slow, musical compression."),
      specifications: {
        type: t("studioGear.specs.type.optical", "Optical"),
        response: t("studioGear.specs.response.program", "Program dependent"),
      },
      features: [
        t("studioGear.items.16.features.0", "Light-based gain reduction"),
        t("studioGear.items.16.features.1", "Smooth attack and release"),
        t("studioGear.items.16.features.2", "Transparent dynamic control"),
        t("studioGear.items.16.features.3", "Vintage compression behavior"),
      ],
    },
    {
      id: 18,
      title: "Universal Audio LA-610 MKII",
      brand: "Universal Audio",
      category: "Preamp",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04",
      overview: t("studioGear.items.17.overview", "Complete analog channel strip combining the 610 preamp and T4 optical compressor."),
      soundCharacter: t("studioGear.items.17.soundCharacter", "Warm, rich, controlled with classic analog vibe."),
      specifications: {
        preamp: "610 tube preamp",
        compressor: "T4 optical",
        eq: "2-band EQ",
      },
      features: [
        t("studioGear.items.17.features.0", "Preamp + compressor in one unit"),
        t("studioGear.items.17.features.1", "Vintage analog workflow"),
        t("studioGear.items.17.features.2", "Gain staging control"),
        t("studioGear.items.17.features.3", "Perfect for vocal chains"),
      ],
    },
    {
      id: 19,
      title: "MIDAS 502",
      brand: "MIDAS",
      category: "Preamp",
      image: "https://images.unsplash.com/photo-1590608897129-79da98d15969",
      overview: t("studioGear.items.18.overview", "Clean and transparent microphone preamp with classic MIDAS console sound."),
      soundCharacter: t("studioGear.items.18.soundCharacter", "Neutral, clean, very low coloration."),
      specifications: {
        channels: "1",
        gain: "Up to 60 dB",
        phantomPower: t("studioGear.specs.phantom.yes", "Yes"),
      },
      features: [
        t("studioGear.items.18.features.0", "Low noise design"),
        t("studioGear.items.18.features.1", "High headroom"),
        t("studioGear.items.18.features.2", "Reliable performance"),
        t("studioGear.items.18.features.3", "Compact size"),
      ],
    },
    {
      id: 20,
      title: "Klark Teknik 2A-KT",
      brand: "Klark Teknik",
      category: "Preamp",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      overview: t("studioGear.items.19.overview", "Classic tube optical compressor inspired by the legendary LA-2A design."),
      soundCharacter: t("studioGear.items.19.soundCharacter", "Smooth, warm, and musical compression."),
      specifications: {
        type: t("studioGear.specs.type.opticalTube", "Optical tube compressor"),
        controls: "Peak Reduction, Gain",
      },
      features: [
        t("studioGear.items.19.features.0", "All-tube circuit"),
        t("studioGear.items.19.features.1", "Simple 2-knob control"),
        t("studioGear.items.19.features.2", "Vintage compression response"),
        t("studioGear.items.19.features.3", "Ideal for vocals and bass"),
      ],
    },
  ];

  // التصنيفات الفريدة مع ربط ترجماتها الديناميكية
  const categories = [
    { id: "Preamp", label: t("studioGear.categories.preamp", "Preamp") },
    { id: "Studio Monitors", label: t("studioGear.categories.monitors", "Studio Monitors") },
    { id: "Microphones", label: t("studioGear.categories.microphones", "Microphones") },
    { id: "Headphones", label: t("studioGear.categories.headphones", "Headphones") },
    { id: "Control and Mix", label: t("studioGear.categories.controlMix", "Control and Mix") },
  ];

  const [activeCategory, setActiveCategory] = useState("Preamp");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredGear = studioGear.filter((item) => item.category === activeCategory);
  const currentItem = filteredGear[activeIndex] || filteredGear[0];
  const activeCategoryLabel = categories.find((c) => c.id === activeCategory)?.label || activeCategory;

  return (
    <div className="bg-[#DEB479] min-h-screen w-full flex items-center justify-center overflow-auto font-sans text-white pt-[64px] lg:pt-0">
      <div className="w-full h-full flex flex-col lg:pl-24 lg:rtl:pl-0 lg:rtl:pr-24">
        <div className="w-full bg-white border-b border-gray-100 sticky top-0 z-20 font-sans">
          {/* --- 1. الشاشات الكبيرة (lg فأكبر) --- */}
          <div className="hidden lg:block">
            <div className="max-w-full overflow-x-auto no-scrollbar">
              <div className="flex items-center justify-center py-4 space-x-12 rtl:space-x-reverse">
                {categories.map((cat) => (
                  <h2
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setActiveIndex(0);
                    }}
                    className={`py-2 font-bold text-[17px] uppercase tracking-widest cursor-pointer whitespace-nowrap transition-all duration-300 relative ${
                      activeCategory === cat.id
                        ? "text-[#DEB479]"
                        : "text-[#A1A1AA] hover:text-[#DEB479]/70"
                    }`}
                  >
                    {cat.label}
                    {activeCategory === cat.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#DEB479]"
                      />
                    )}
                  </h2>
                ))}
              </div>
            </div>
          </div>

          {/* --- 2. الشاشات الصغيرة والكاشف المتغير --- */}
          <div className="lg:hidden relative">
            <div
              className="flex items-center justify-between px-6 py-4 cursor-pointer bg-white"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span className="text-[#A1A1AA] text-xs font-bold uppercase tracking-widest">
                {t("studioGear.ui.categoryLabel", "Category")}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[16px] uppercase tracking-widest text-[#DEB479]">
                  {activeCategoryLabel}
                </span>
                <motion.div animate={{ rotate: isDropdownOpen ? 180 : 0 }}>
                  <ChevronRight className="w-5 h-5 text-[#DEB479] transform rotate-90" />
                </motion.div>
              </div>
            </div>

            {/* القائمة المنسدلة */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-50 z-50"
                >
                  <div className="flex flex-col py-2">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setActiveIndex(0);
                          setIsDropdownOpen(false);
                        }}
                        className={`px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors cursor-pointer text-left rtl:text-right ${
                          activeCategory === cat.id
                            ? "bg-[#DEB479]/10 text-[#DEB479]"
                            : "text-zinc-500 active:bg-gray-50"
                        }`}
                      >
                        {cat.label}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* عرض البطاقات القابلة للتمدد الأكورديون */}
        <div className="flex-[4] flex border-b border-white/5 min-h-[58vh] lg:min-h-[62vh]">
          {filteredGear.map((item, index) => (
            <motion.div
              key={item.id}
              onClick={() => setActiveIndex(index)}
              animate={{ width: activeIndex === index ? "85%" : "15%" }}
              className="relative cursor-pointer overflow-hidden border-r border-white/5 transition-all duration-500 ease-in-out group"
            >
              <img
                src={item.image}
                alt={item.title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                  activeIndex === index
                    ? "opacity-90 scale-105"
                    : "blur-sm grayscale bg-black/20 opacity-30 group-hover:opacity-50"
                }`}
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute inset-0 flex flex-col justify-end p-3">
                {activeIndex === index ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md text-left rtl:text-right"
                  >
                    <h2 className="text-3xl lg:text-4xl font-bold tracking-normal leading-none mb-7">
                      {item.title}
                    </h2>
                  </motion.div>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <span
                      className="font-bold text-lg tracking-[0.3em] vertical-text transform rotate-180 opacity-95 uppercase"
                      style={{ writingMode: "vertical-rl" }}
                    >
                      {item.brand}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* الجزء السفلي: تفاصيل عتاد الاستوديو المختار */}
        {currentItem && (
          <div className="flex-1 bg-white py-16 px-6 md:py-16 md:px-16 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1.5fr] gap-8 md:gap-12 h-full text-left rtl:text-right"
              >
                {/* العمود الأول: الوصف العام وطبيعة الصوت */}
                <div className="space-y-6">
                  <div>
                    <h4 className="flex items-center gap-2 text-zinc-600 text-xs font-bold tracking-widest uppercase mb-4 lg:-ml-3 lg:rtl:-ml-0 lg:rtl:-mr-3">
                      <Activity className="w-6 h-6 text-gray-500" />
                      {t("studioGear.ui.sectionOverview", "Overview & Character")}
                    </h4>
                    <p className="text-xl text-zinc-400 font-medium leading-relaxed">
                      {currentItem.overview}
                    </p>
                    <p className="mt-4 text-zinc-400 italic">
                      "{currentItem.soundCharacter}"
                    </p>
                  </div>
                </div>

                {/* العمود الثاني: المميزات الرئيسية */}
                <div className="space-y-6">
                  <h4 className="flex items-center gap-2 text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4 lg:-ml-3 lg:rtl:-ml-0 lg:rtl:-mr-3">
                    <ListChecks className="w-6 h-6 text-gray-500" />
                    {t("studioGear.ui.sectionFeatures", "Key Features")}
                  </h4>
                  <ul className="grid grid-cols-1 gap-3">
                    {currentItem.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-sm text-zinc-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DEB479] flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* العمود الثالث: المواصفات التقنية الفنية */}
                <div className="space-y-6">
                  <h4 className="flex items-center gap-2 text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4 lg:-ml-3 lg:rtl:-ml-0 lg:rtl:-mr-3">
                    <Zap className="w-6 h-6 text-gray-500" />
                    {t("studioGear.ui.sectionSpecs", "Technical Specs")}
                  </h4>
                  <div className="space-y-1">
                    {Object.entries(currentItem.specifications).map(([key, value]) => (
                      <div key={key} className="grid grid-cols-2 pb-2 border-b border-gray-50">
                        <span className="text-zinc-500 text-sm capitalize">
                          {t(`studioGear.specKeys.${key}`, key.replace(/([A-Z])/g, " $1"))}
                        </span>
                        <span className="text-zinc-400 text-sm font-mono text-left rtl:text-right">
                          {value.toString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModernPreampShowcase;