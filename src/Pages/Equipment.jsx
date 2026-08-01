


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
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");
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
   
    <div className=" min-h-screen w-full flex items-center justify-center overflow-auto font-sans text-[#ECE5D5] pt-[64px] lg:pt-0">
      <div className="w-full h-full flex flex-col lg:pl-24 lg:rtl:pl-0 lg:rtl:pr-24">
        {/* ---------- Category Navigation ---------- */}
        <div className="w-full bg-[#19152E] backdrop-blur-md  sticky top-0 z-20 font-sans">
          <div className="hidden lg:block">
            <div className="max-w-full overflow-x-auto no-scrollbar">
              <div className="flex items-center justify-center py-5 space-x-14 rtl:space-x-reverse">
                {categories.map((cat) => (
                  <motion.h2
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setActiveIndex(0);
                    }}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className={`py-2 font-semibold text-[17px] uppercase tracking-[0.25em] cursor-pointer whitespace-nowrap transition-colors duration-300 relative ${isRtl ? 'text-[18px] font-Camel' : 'text-[11px] font-Hind_Guntur'} ${
                      activeCategory === cat.id
                        ? "text-[#E3C08D]"
                        : "text-[#ECE5D5]/45 hover:text-[#ECE5D5]/80"
                    }`}
                  >
                    {cat.label}
         
                  </motion.h2>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:hidden relative">
            <div
              className="flex items-center justify-between px-6 pb-4 pt-7 cursor-pointer bg-[#19152E]"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span className="text-[#ECE5D5]/45 text-[11px] font-semibold uppercase tracking-[0.25em]">
                {t("studioGear.ui.categoryLabel", "Category")}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[15px] uppercase tracking-[0.2em] text-[#E3C08D]">
                  {activeCategoryLabel}
                </span>
                <motion.div animate={{ rotate: isDropdownOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                  <ChevronRight className="w-4 h-4 text-[#E3C08D] transform rotate-90" />
                </motion.div>
              </div>
            </div>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-full left-0 w-full bg-[#19152E] shadow-2xl border-t border-[#ECE5D5]/10 z-50"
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
                        className={`px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer text-left rtl:text-right ${
                          activeCategory === cat.id
                            ? "bg-[#E3C08D]/10 text-[#E3C08D]"
                            : "text-[#ECE5D5]/50 active:bg-[#ECE5D5]/5"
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

        {/* ---------- Channel-Strip Gallery ---------- */}
        <div className="flex-[4] flex border-b border-[#ECE5D5]/5 min-h-[58vh] lg:min-h-[62vh] bg-[#120E22]">
          {filteredGear.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.div
                key={item.id}
                onClick={() => setActiveIndex(index)}
                animate={{ width: isActive ? "85%" : "15%" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative cursor-pointer overflow-hidden border-r border-[#ECE5D5]/20 group "
              >
       
                <motion.img
                  src={item.image}
                  alt={item.title}
                  animate={{
                    scale: isActive ? 1.04 : 1,
                    opacity: isActive ? 1 : 0.35,
                    filter: isActive ? "blur(0px) grayscale(0)" : "blur(2px) grayscale(0.7)",
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: isActive
                      ? "linear-gradient(to top, rgba(18,14,34,0.92) 0%, rgba(18,14,34,0.25) 55%, rgba(18,14,34,0.15) 100%)"
                      : "rgba(18,14,34,0.8)",
                  }}
                />
                <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-5">
                  {isActive ? (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.1 }}
                      className="max-w-md text-left"
                    >
                      <span className="block text-[12px] font-semibold uppercase tracking-[0.3em] text-[#E3C08D] mb-3">
                        {item.brand}
                      </span>
                      <h2 className="font-serif text-3xl lg:text-[2.6rem] font-semibold mb-10 tracking-tight leading-[1.05] text-[#ECE5D5]">
                        {item.title}
                      </h2>
                    </motion.div>
                  ) : (
                    <div className="h-full flex items-center justify-center">
                      <span
                        className="font-semibold text-[12px] tracking-[0.35em] transform rotate-180 text-[#ECE5D5]/85 group-hover:text-[#E3C08D] transition-colors duration-300 uppercase"
                        style={{ writingMode: "vertical-rl" }}
                      >
                        {item.brand}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ---------- Spec Panel ---------- */}
        {currentItem && (
          <div className="flex-1 bg-[#ECE5D5] py-14 px-6 md:py-16 md:px-16 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-[2fr_1.2fr_1.5fr] gap-10 md:gap-14 h-full text-left rtl:text-right"
              >
                {/* Overview */}
                <div className="space-y-5">
                  <div>
                    <h4 className={`flex items-center gap-2.5 text-[#19152E]/70 font-semibold tracking-[0.2em] uppercase mb-5 ${isRtl ? 'text-[18px] font-Camel' : 'text-[11px] font-Hind_Guntur'}`}>
                      <Activity className="w-4 h-4 text-[#C9A876]" strokeWidth={2.25} />
                      {t("studioGear.ui.sectionOverview", "Overview & Character")}
                    </h4>
                    <p className={`text-[#19152E]/80 leading-relaxed ${isRtl ? 'text-[25px] font-adobe_arabic' : 'text-[15px] lg:text-[16.5px] font-Imprima'}`}>
                      {currentItem.overview}
                    </p>
                    <p className={`mt-5 pl-4 border-l-2 border-[#C9A876] text-[#19152E]/60  ${isRtl ? 'text-[22px] font-adobe_arabic border-l-0 border-r-2 pl-0 pr-4' : 'text-[14px] lg:text-[15px] font-Imprima'}`}>
                      "{currentItem.soundCharacter}"
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4">
                  <h4 className={`flex items-center gap-2.5 text-[#19152E]/70 font-semibold tracking-[0.2em] uppercase mb-5 ${isRtl ? 'text-[18px] font-Camel' : 'text-[11px] font-Hind_Guntur'}`}>
                    <ListChecks className="w-4 h-4 text-[#C9A876]" strokeWidth={2.25} />
                    {t("studioGear.ui.sectionFeatures", "Key Features")}
                  </h4>
                  <ul className="grid grid-cols-1 gap-3">
                    {currentItem.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: isRtl ? 8 : -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.08 * i }}
                        className={`flex items-center gap-3 text-[#19152E]/85 ${isRtl ? 'text-[22px] font-adobe_arabic' : 'text-[14px] font-Imprima'}`}
                      >
                        <span className="w-3 h-[2px] bg-[#C9A876] flex-shrink-0" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Technical Specs */}
                <div className="space-y-5">
                  <h4 className={`flex items-center gap-2.5 text-[#19152E]/70 font-semibold tracking-[0.2em] uppercase mb-5 ${isRtl ? 'text-[18px] font-Camel' : 'text-[11px] font-Hind_Guntur'}`}>
                    <Zap className="w-4 h-4 text-[#C9A876]" strokeWidth={2.25} />
                    {t("studioGear.ui.sectionSpecs", "Technical Specs")}
                  </h4>
                  <div className="space-y-0">
                    {Object.entries(currentItem.specifications).map(([key, value]) => (
                      <div key={key} className="grid grid-cols-2 py-2.5 border-b border-[#19152E]/10">
                        <span className={`text-[#19152E]/55 font-medium capitalize ${isRtl ? 'text-[22px] font-adobe_arabic' : 'text-[13px] font-Imprima'}`}>
                          {t(`studioGear.specKeys.${key}`, key.replace(/([A-Z])/g, " $1"))}
                        </span>
                        <span className={`text-[#19152E]/90 font-medium text-left rtl:text-right ${isRtl ? 'text-[22px] font-adobe_arabic' : 'text-[13px] font-Imprima'}`}>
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