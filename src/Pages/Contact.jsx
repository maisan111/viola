


import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, MessageCircle, Music2 } from "lucide-react";

/**
 * Small looping "equalizer" mark — a nod to the studio's world of
 * waveforms and levels. Used as the eyebrow's leading glyph instead
 * of a generic icon, so the decoration actually means something here.
 */
const EqualizerMark = ({ isRtl }) => {
  const heights = [10, 18, 7, 14];
  return (
    <span
      className={`inline-flex items-end gap-[3px] h-[18px] ${isRtl ? "ml-3" : "mr-3"}`}
      aria-hidden="true"
    >
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] bg-[#C6A15B] rounded-full"
          initial={{ height: 4 }}
          animate={{ height: [4, h, 4] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
            delay: i * 0.18,
          }}
        />
      ))}
    </span>
  );
};

const Contact = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  const whatsappLink = "https://wa.me/963950505058";

  const contactDetails = [
    {
      icon: <Phone size={19} strokeWidth={1.75} />,
      label: t("contactSection.details.phone.label", "Call Us"),
      value: "+963 950 505 058",
      subValue: t("contactSection.details.phone.subValue", "Sun-Thu from 11am to 6pm"),
    },
    {
      icon: <Mail size={19} strokeWidth={1.75} />,
      label: t("contactSection.details.email.label", "Email Us"),
      value: "info@martini-violla.com",
      subValue: t("contactSection.details.email.subValue", "We reply within 24 hours"),
    },
    {
      icon: <MapPin size={19} strokeWidth={1.75} />,
      label: t("contactSection.details.address.label", "Visit Us"),
      value: t("contactSection.details.address.value", "Damascus, Syria"),
      subValue: t("contactSection.details.address.subValue", "Damascus, Jaramana"),
    },
  ];

  return (
    <section className="relative bg-[#ECE5D5] min-h-screen overflow-hidden lg:pl-24 lg:rtl:pl-0 lg:rtl:pr-24">
      {/* Ambient background texture — faint dot grid + soft radial glow, kept quiet on purpose */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#19152E 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-[0.08]"
        style={{ background: "radial-gradient(circle, #19152E 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-6 py-28 lg:py-36 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20">

          {/* ───────────────────────── Left column ───────────────────────── */}
          <div className="lg:col-span-5 space-y-14">
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="text-left rtl:text-right"
            >
              <span
                className={`inline-flex items-center tracking-[0.5em] uppercase text-[#8A6B3A] font-bold mb-7 ${
                  isRtl ? "font-Camel text-[15px]" : "font-Hind_Guntur text-[10px]"
                }`}
              >
                <EqualizerMark isRtl={isRtl} />
                {t("contactSection.badge", "Connect With Us")}
              </span>

              <h2
                className={`text-[44px] sm:text-[52px] lg:text-[60px] font-semibold text-[#19152E] mb-7 leading-[1.08] ${
                  isRtl ? "font-Camel" : "font-Hind_Guntur"
                }`}
              >
                {t("contactSection.title.line1", "Record your next")}
                <br />
                <span className="relative inline-block text-[#C6A15B]">
                  {t("contactSection.title.line2", "Project")}
                  <svg
                    className="absolute left-0 -bottom-2 w-full"
                    height="10"
                    viewBox="0 0 200 10"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M2 6 Q 30 -2, 55 6 T 105 6 T 155 6 T 198 6"
                      stroke="#19152E"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.25"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1.1, delay: 0.3, ease: "easeInOut" }}
                      viewport={{ once: true }}
                    />
                  </svg>
                </span>
              </h2>

              <p
                className={`text-[#19152E]/60 font-light leading-relaxed max-w-xl ${
                  isRtl ? "font-adobe_arabic text-2xl" : "font-Imprima text-lg"
                }`}
              >
                {t(
                  "contactSection.description",
                  "Whether you need to record a single track or arrange a full album, we provides the space and expertise you need."
                )}
              </p>
            </motion.div>

            <div className="space-y-7 text-left rtl:text-right">
              {contactDetails.map((detail, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-full border border-[#19152E]/10 bg-white/40 flex items-center justify-center text-[#19152E] group-hover:bg-[#19152E] group-hover:border-[#19152E] group-hover:text-[#C6A15B] transition-all duration-500 ease-out flex-shrink-0 group-hover:scale-105">
                    {detail.icon}
                  </div>
                  <div>
                    <h4
                      className={`tracking-[0.3em] uppercase text-[#19152E]/40 font-bold mb-1 ${
                        isRtl ? "font-Camel text-[15px]" : "font-Hind_Guntur text-[10px]"
                      }`}
                    >
                      {detail.label}
                    </h4>
                    <p
                      className={`text-lg text-[#19152E] font-medium font-sans [direction:ltr] ${
                        isRtl ? "font-adobe_arabic" : "font-Imprima"
                      }`}
                    >
                      {detail.value}
                    </p>
                    <p
                      className={`text-[#19152E]/45 font-light ${
                        isRtl ? "font-adobe_arabic text-[17px]" : "font-Imprima text-sm"
                      }`}
                    >
                      {detail.subValue}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              viewport={{ once: true }}
              className="text-left rtl:text-right"
            >
              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className={`inline-flex items-center gap-4 bg-[#19152E] text-[#ECE5D5] px-9 py-4 rounded-lg tracking-[0.2em] font-bold shadow-[0_10px_30px_-10px_rgba(25,21,46,0.5)] hover:bg-[#C6A15B] hover:text-[#19152E] hover:shadow-[0_14px_34px_-10px_rgba(198,161,91,0.55)] transition-colors duration-500 ${
                  isRtl ? "font-adobe_arabic text-[17px] md:text-[20px]" : "font-Imprima text-[12px]"
                }`}
              >
                <MessageCircle size={18} />
                {t("contactSection.whatsappButton", "Quick Chat on WhatsApp")}
              </motion.a>
            </motion.div>
          </div>

          {/* ───────────────────────── Right column ───────────────────────── */}
          <div className="lg:col-span-7 relative min-h-[450px] sm:min-h-[520px] lg:min-h-full w-full">
            {/* Back layer — deep navy card, slightly rotated, gives the map depth */}
            <div
              className="absolute inset-0 bg-[#19152E] rounded-sm hidden sm:block"
              style={{ transform: "rotate(-1.4deg) scale(0.99)" }}
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="w-full h-full bg-[#FCFBFA] p-3 shadow-[0_40px_90px_-30px_rgba(25,21,46,0.25)] border border-[#19152E]/5 relative overflow-hidden flex rounded-sm"
            >
              <div className="absolute top-0 right-10 rtl:right-auto rtl:left-10 w-[1px] h-20 bg-[#C6A15B] z-20 pointer-events-none" />

              <iframe
                title="Martini Violla Location Map"
                src="https://maps.google.com/maps?q=Jaramana,%20Damascus,%20Syria&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[450px] lg:h-full border-0 rounded-sm grayscale-[35%] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700 ease-in-out"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating locator chip — reinforces "Visit Us" without adding new copy */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className={`absolute bottom-6 ${
                  isRtl ? "right-6" : "left-6"
                } bg-[#19152E] text-[#ECE5D5] px-5 py-3 rounded-lg flex items-center gap-3 shadow-[0_12px_28px_-8px_rgba(25,21,46,0.5)]`}
              >
                <MapPin size={16} className="text-[#C6A15B]" />
                <span
                  className={`tracking-[0.15em] uppercase ${
                    isRtl ? "font-Camel text-[13px]" : "font-Hind_Guntur text-[10px]"
                  }`}
                >
                  {t("contactSection.details.address.subValue", "Damascus, Jaramana")}
                </span>
              </motion.div>
            </motion.div>

            <div className="absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 w-32 h-32 border-r border-b rtl:border-r-0 rtl:border-l border-[#C6A15B] -z-10 hidden sm:block" />
            <Music2
              className="absolute -top-5 -right-5 rtl:-right-auto rtl:-left-5 text-[#19152E]/10 hidden sm:block"
              size={64}
              strokeWidth={1}
              aria-hidden="true"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;