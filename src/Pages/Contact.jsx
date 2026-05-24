
import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  const { t ,i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  const whatsappLink = "https://wa.me/963950505058";

  const contactDetails = [
    {
      icon: <Phone size={20} />,
      label: t("contactSection.details.phone.label", "Call Us"),
      value: "+963 950 505 058",
      subValue: t("contactSection.details.phone.subValue", "Sun-Thu from 11am to 6pm"),
    },
    {
      icon: <Mail size={20} />,
      label: t("contactSection.details.email.label", "Email Us"),
      value: "info@martini-violla.com",
      subValue: t("contactSection.details.email.subValue", "We reply within 24 hours"),
    },
    {
      icon: <MapPin size={20} />,
      label: t("contactSection.details.address.label", "Visit Us"),
      value: t("contactSection.details.address.value", "Damascus, Syria"),
      subValue: t("contactSection.details.address.subValue", "Damascus, Jaramana"),
    },
  ];

  return (
    <section className="relative bg-[#FCFBFA] min-h-screen overflow-hidden lg:pl-24 lg:rtl:pl-0 lg:rtl:pr-24">
      <div className="max-w-[1400px] mx-auto px-6 py-32 relative z-10">
        <div className="grid lg:grid-cols-12 gap-20">
          
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-left rtl:text-right"
            >
              <span className={`tracking-[0.6em] uppercase text-[#DEB479] font-bold mb-6 block ${isRtl ? 'font-Camel text-[15px]' : 'font-Hind_Guntur text-[10px]'}`}>
                {t("contactSection.badge", "Connect With Us")}
              </span>
              <h2 className={`text-[62px] font-semibold text-gray-800 mb-8 leading-tight ${isRtl ? 'font-Camel': 'font-Hind_Guntur'}`}>
                {t("contactSection.title.line1", "Record your next")}
                <br /> 
                <span className="text-[#DEB479]">{t("contactSection.title.line2", "Project")}</span>
              </h2>
              <p className={`text-gray-500  font-light leading-relaxed max-w-xl ${isRtl ? 'font-adobe_arabic text-2xl' : 'font-Imprima text-lg'}`}>
                {t("contactSection.description", "Whether you need to record a single track or arrange a full album, we provides the space and expertise you need.")}
              </p>
            </motion.div>

            <div className="space-y-8 text-left rtl:text-right">
              {contactDetails.map((detail, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-6 group"
                >
                  <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-[#DEB479] group-hover:bg-[#DEB479] group-hover:text-white transition-all duration-500 flex-shrink-0">
                    {detail.icon}
                  </div>
                  <div>
                    <h4 className={` tracking-[0.3em] uppercase text-gray-400 font-bold mb-1 ${isRtl ? 'font-Camel text-[15px]' : 'font-Hind_Guntur text-[10px]'}`}>
                      {detail.label}
                    </h4>
                    <p className={`text-lg text-gray-800 font-medium font-sans [direction:ltr] ${isRtl ? 'font-adobe_arabic' : 'font-Imprima'}`}>
                      {detail.value}
                    </p>
                    <p className={` text-gray-400 font-light ${isRtl ? 'font-adobe_arabic text-[17px]' : 'font-Imprima text-sm'}`}>
                      {detail.subValue}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-left rtl:text-right">
              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                className={`inline-flex items-center gap-4 bg-zinc-900 text-white px-8 py-4 tracking-[0.2em]  font-bold hover:bg-[#DEB479] transition-colors duration-500 ${isRtl ? 'font-adobe_arabic text-[17px] md:text-[20px] ' : 'font-Imprima text-[12px]'}`}
              >
                <MessageCircle size={18} />
                {t("contactSection.whatsappButton", "Quick Chat on WhatsApp")}
              </motion.a>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[450px] sm:min-h-[500px] lg:min-h-full w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="w-full h-full bg-white p-4 shadow-[40px_70px_100px_rgba(0,0,0,0.07)] border border-gray-50 relative overflow-hidden flex"
            >
              <div className="absolute top-0 right-10 rtl:right-auto rtl:left-10 w-[1px] h-20 bg-[#DEB479] z-20 pointer-events-none"></div>

              <iframe
                title="Martini Violla Location Map"
                src="https://maps.google.com/maps?q=Jaramana,%20Damascus,%20Syria&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[450px] lg:h-full border-0 rounded-sm opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700 ease-in-out"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>

            <div className="absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 w-32 h-32 border-r border-b rtl:border-r-0 rtl:border-l border-[#DEB479] -z-10 hidden sm:block"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;