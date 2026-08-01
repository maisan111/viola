
import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowUpRight,
  Music,
  Video,
  Share2,
  Award,
} from "lucide-react";

const SERVICES = [
  {
    id: "01",
    title: "Audio and Music Services",
    cat: "Audio & Music",
    size: "col-span-12 md:col-span-7", 
    img: "images/service/1.png",
    icon: Music,
    desc: "Our services include audio recording for all meaningful works, dubbing using the latest audio equipment, in addition to professional music and literary production.",
  },
  {
    id: "02",
    title: "Artistic and Visual Production",
    cat: "Production",
    size: "col-span-12 md:col-span-5", 
    img: "images/service/2.png",
    icon: Video,
    desc: "We produce diverse artistic works and music videos through joint agreements in collaboration with the best experts using the latest filming equipment.",
  },
  {
    id: "03",
    title: "Digital Marketing & Advertising",
    cat: "Marketing",
    size: "col-span-12 md:col-span-5", 
    img: "images/service/3.png",
    icon: Share2,
    desc: "We offer business promotion services across social media, account management, and launch innovative and artistic advertising campaigns by specialized experts.",
  },
  {
    id: "04",
    title: "Talent Support and Development",
    cat: "Talents",
    size: "col-span-12 md:col-span-7", 
    img: "images/service/4.png",
    icon: Award,
    desc: "We are committed to discovering, supporting, and nurturing new talents through fair, well-considered contracts that ensure professional growth.",
  },
];

// Animation variants — visible is a function that receives the `custom` prop
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export default function ProfessionalServices() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");

  return (
    <section 
      className="relative bg-[#ECE5D5] py-[clamp(4rem,8vw,3rem)] px-[clamp(3rem,4vw,3.5rem)]  overflow-hidden "
      dir={isRtl ? "rtl" : "ltr"}
      
    >
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #19152E 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-[1300px] mx-auto">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-[clamp(3rem,6vw,5rem)] gap-8"
        >
          <motion.div custom={0} variants={fadeInUp} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-[1px] bg-[#19152E]/30" />
              <span 
                className={`font-semibold uppercase text-[#19152E]/60 ${
                  isRtl 
                    ? 'text-[0.95rem] tracking-normal' 
                    : 'tracking-[0.25em] text-[0.65rem]'
                }`}
              >
                {t("services.pretitle", "Our Expertise")}
              </span>
            </div>

            <h2 
              className={`font-bold text-[#19152E] tracking-tight leading-[1.1] ${
                isRtl 
                  ? 'text-[clamp(2rem,4.5vw,3.5rem)]' 
                  : 'text-[clamp(2.2rem,5vw,4.5rem)]'
              }`}
            >
              {t("services.titlePart1", "High-End")}{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#DEB479]">
                  {t("services.titlePart2", "Solutions")}
                </span>
                {/* <span 
                  className="absolute bottom-[0.15em] left-0 right-0 h-[0.3em] bg-[#19152E]/10 -z-0"
                  style={{ borderRadius: '1px' }}
                /> */}
              </span>
            </h2>
          </motion.div>

          <motion.p 
            custom={0.15}
            variants={fadeInUp}
            className={`text-[#19152E]/55 max-w-md leading-relaxed ${
              isRtl 
                ? 'text-[1rem] md:text-[1.1rem] text-right' 
                : 'text-[0.9rem] md:text-[0.95rem]'
            }`}
          >
            {t("services.headerDesc", "Comprehensive creative services tailored to elevate your artistic vision and amplify your brand presence.")}
          </motion.p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid grid-cols-12 gap-[clamp(0.75rem,1.5vw,1.25rem)]"
        >
          {SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                custom={idx * 0.1}
                variants={fadeInUp}
                className={`${item.size} group relative overflow-hidden rounded-2xl cursor-pointer`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={item.img}
                    alt={t(`services.items.${item.id}.title`, item.title)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Multi-layer Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#19152E] via-[#19152E]/70 to-[#19152E]/20 opacity-90 group-hover:opacity-95 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#19152E]/30 to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-end h-full min-h-[clamp(280px,35vw,420px)] p-[clamp(1.25rem,2.5vw,2.5rem)]">

                  {/* Top Row: Category + Icon */}
                  <div className="flex justify-between items-start mb-auto pt-1">
                    <span 
                      className={`inline-flex items-center px-4 py-1.5 bg-white/8 backdrop-blur-md border border-white/15 rounded-full font-medium uppercase text-white/85 transition-all duration-300 group-hover:bg-white/15 group-hover:border-white/25 ${
                        isRtl 
                          ? 'text-[0.85rem] tracking-normal' 
                          : 'tracking-[0.15em] text-[0.6rem]'
                      }`}
                    >
                      {t(`services.items.${item.id}.cat`, item.cat)}
                    </span>
                    <div className="w-11 h-11 flex items-center justify-center rounded-full bg-white/8 backdrop-blur-md border border-white/15 text-white/90 transition-all duration-400 ease-out group-hover:bg-[#ECE5D5] group-hover:border-[#ECE5D5] group-hover:text-[#19152E] group-hover:scale-110">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Bottom Row: Text */}
                  <div className="space-y-4 mt-auto">
                    {/* Service Number */}
                    <span 
                      className={`block text-white/30 font-light ${
                        isRtl ? 'text-[0.8rem]' : 'text-[0.7rem] tracking-widest'
                      }`}
                    >
                      {item.id}
                    </span>

                    <h3 
                      className={`font-semibold text-white leading-[1.2] ${
                        isRtl 
                          ? 'text-[clamp(1.1rem,2vw,1.6rem)]' 
                          : 'text-[clamp(1.1rem,2vw,1.5rem)]'
                      }`}
                    >
                      {t(`services.items.${item.id}.title`, item.title)}
                    </h3>

                    {/* <p 
                      className={`text-white/60 leading-relaxed max-w-[90%] transition-all duration-500 group-hover:text-white/75 ${
                        isRtl 
                          ? 'text-[0.9rem] md:text-[0.95rem]' 
                          : 'text-[0.8rem] md:text-[0.85rem]'
                      }`}
                    >
                      {item.desc}
                    </p> */}

                    {/* Link - Appears on hover */}
                    <div className="flex items-center gap-2 pt-2 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <a
                        href="/Services"
                        className={`font-semibold uppercase text-[#ECE5D5] hover:text-white transition-colors duration-300 ${
                          isRtl 
                            ? 'text-[0.85rem] tracking-normal' 
                            : 'tracking-[0.15em] text-[0.65rem]'
                        }`}
                      >
                        {t("services.explore", "Explore Service")}
                      </a>
                      <ArrowUpRight 
                        size={14} 
                        className={`text-[#ECE5D5] transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isRtl ? 'rotate-[-90deg]' : ''}`} 
                      />
                    </div>
                  </div>
                </div>

                {/* Hover border glow */}
                <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/10 transition-all duration-500 pointer-events-none" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="mt-[clamp(3rem,6vw,5rem)] pt-[clamp(2.5rem,5vw,4rem)] border-t border-[#19152E]/10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
            <motion.div custom={0} variants={fadeInUp} className="max-w-xl">
              <h3 
                className={`font-bold text-[#19152E] tracking-tight leading-[1.15] mb-4 ${
                  isRtl 
                    ? 'text-[clamp(1.5rem,3.5vw,2.5rem)]' 
                    : 'text-[clamp(1.6rem,3.5vw,2.8rem)]'
                }`}
              >
                {t("services.ctaTitle", "Ready to elevate your sound?")}
              </h3>
              <p 
                className={`text-[#19152E]/50 leading-relaxed ${
                  isRtl 
                    ? 'text-[1rem] md:text-[1.1rem]' 
                    : 'text-[0.9rem] md:text-[1rem]'
                }`}
              >
                {t("services.ctaDesc", "Let's discuss your project and create something extraordinary together.")}
              </p>
            </motion.div>

            <motion.div 
              custom={0.15}
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-3 shrink-0"
            >
              <motion.a
                href="/Contact"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#19152E] text-[#ECE5D5] font-semibold uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(25,21,46,0.2)] hover:shadow-[0_8px_30px_rgba(25,21,46,0.35)] hover:bg-[#2a2345] rounded-xl ${
                  isRtl 
                    ? 'text-[0.9rem] tracking-normal' 
                    : 'tracking-[0.15em] text-[0.7rem]'
                }`}
              >
                <span>{t("services.btnStart", "Start Your Project")}</span>
                <ArrowUpRight 
                  size={15} 
                  className={`transform transition-transform ${isRtl ? 'rotate-[-90deg]' : ''}`} 
                />
              </motion.a>

              <motion.a
                href="/Services"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-[#19152E]/20 text-[#19152E] font-semibold uppercase transition-all duration-300 hover:bg-[#19152E]/5 hover:border-[#19152E]/40 rounded-xl ${
                  isRtl 
                    ? 'text-[0.9rem] tracking-normal' 
                    : 'tracking-[0.15em] text-[0.7rem]'
                }`}
              >
                {t("services.btnDetails", "View Details")}
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}