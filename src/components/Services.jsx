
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

export default function ProfessionalServices() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");

  return (
    <section className="bg-[#F7F7F7] py-16 md:py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1300px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 md:mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className={`font-bold uppercase text-[#DEB479] ${isRtl ? 'text-[17px] font-adobe_arabic tracking-normal' : 'tracking-[0.3em] text-[10px] font-Imprima '}`}>
                {t("services.pretitle", "Our Expertise")}
              </span>
            </div>
            <h2 className={` font-bold text-gray-900 tracking-normal ${isRtl ? 'font-Camel text-[50px] leading-[1.25]' : 'font-Hind_Guntur leading-[1.05] text-[44px] md:text-5xl lg:text-6xl xl:text-7xl'}`}>
              {t("services.titlePart1", "High-End")} <n />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DEB479] to-[#C9A96E]">
                  {t("services.titlePart2", "Solutions")}
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-5">
          {SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                className={`${item.size} group relative overflow-hidden bg-white cursor-pointer`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={item.img}
                    alt={t(`services.items.${item.id}.title`, item.title)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-95 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-end h-full min-h-[340px] md:min-h-[400px] p-6 md:p-8 lg:p-10">
                  
                  {/* Top Row: Category + Icon */}
                  <div className="flex justify-between items-start mb-auto pt-2">
                    <span className={`inline-block px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full  font-bold uppercase text-white/90 ${isRtl ? 'font-adobe_arabic tracking-normal text-[15px]' : 'tracking-widest font-Imprima text-[10px]'}`}>
                      {t(`services.items.${item.id}.cat`, item.cat)}
                    </span>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white group-hover:bg-[#DEB479] group-hover:border-[#DEB479] transition-all duration-300">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Bottom Row: Text */}
                  <div className="space-y-3">
                    <div className="flex items-baseline gap-3">
                      <h3 className={` font-semibold text-white ${isRtl ? 'font-adobe_arabic leading-snug text-[22px] md:text-[25px] lg:text-[32px]' : 'leading-tight font-Imprima text-xl md:text-2xl lg:text-3xl'}`}>
                        {t(`services.items.${item.id}.title`, item.title)}
                      </h3>
                    </div>

                    {/* Link - Appears on hover */}
                    <div className="flex items-center gap-2 pt-2 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                      <a
                      href="/Services"
                      className={`text-xs font-bold uppercase text-[#DEB479] ${isRtl ? 'font-sans tracking-normal' : 'tracking-widest'}`}>
                        {t("services.explore", "Explore Service")}
                      </a>
                      <ArrowUpRight size={14} className={`text-[#DEB479] transform transition-transform ${isRtl ? 'rotate-[-90deg]' : ''}`} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 md:mt-28 pt-16 border-t border-gray-200/80"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="">
              <h3 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-3 ${isRtl ? 'font-Camel leading-snug' : 'font-Hind_Guntur'}`}>
                {t("services.ctaTitle", "Ready to elevate your sound?")}
              </h3>
              <p className={`text-gray-500  max-w-lg ${isRtl ? 'font-adobe_arabic font-normal text-[18px] md:text-[20px] lg:text-[22px]' : 'font-light font-Imprima text-sm md:text-base'}`}>
                {t("services.ctaDesc", "Let's discuss your project and create something extraordinary together.")}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <motion.a
                href="/Contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white  font-bold uppercase transition-colors duration-300 shadow-lg ${isRtl ? 'font-adobe_arabic tracking-normal text-[17px] lg:text-[18px]' : 'tracking-[0.2em] text-xs'}`}
              >
                <span>{t("services.btnStart", "Start Your Project")}</span>
                <ArrowUpRight size={14} className={`transform ${isRtl ? 'rotate-[-90deg]' : ''}`} />
              </motion.a>
              
              <motion.a
                href="/Services"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-gray-200 text-gray-900  font-bold uppercase transition-all duration-300 ${isRtl ? 'font-adobe_arabic tracking-normal text-[17px] lg:text-[18px]' : 'tracking-[0.2em] text-xs'}`}
              >
                {t("services.btnDetails", "View Details")}
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}