

// import React from "react";
// import { motion } from "framer-motion";
// import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

// const Contact = () => {
//   const whatsappLink = "https://wa.me/936950505058";

//   const contactDetails = [
//     {
//       icon: <Phone size={20} />,
//       label: "Call Us",
//       value: "+963 950 505 058",
//       subValue: "Sun-Thu from 11am to 6pm",
//     },
//     {
//       icon: <Mail size={20} />,
//       label: "Email Us",
//       value: "info@martini-violla.com",
//       subValue: "We reply within 24 hours",
//     },
//     {
//       icon: <MapPin size={20} />,
//       label: "Visit Us",
//       value: "Damascus, Syria",
//       subValue: "Damascus, Jaramana",
//     },
//   ];

//   return (
//     <section className="relative bg-[#FCFBFA] min-h-screen overflow-hidden lg:pl-24">
//       <div className="max-w-[1400px] mx-auto px-6 py-32 relative z-10">
//         <div className="grid lg:grid-cols-12 gap-20">
          
        
//           <div className="lg:col-span-5 space-y-12">
//             <motion.div
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//             >
//               <span className="text-[10px] tracking-[0.6em] uppercase text-[#DEB479] font-bold mb-6 block">
//                 Connect With Us
//               </span>
//               <h2 className="text-6xl font-Poppins font-semibold text-gray-800 mb-8 leading-tight">
//                 Record your next<br /> <span className="text-[#DEB479]"> Project</span>
//               </h2>
//               <p className="text-gray-500 text-lg font-light leading-relaxed max-w-md">
//               Whether you need to record a single track or arrange a full album, we provides the space and expertise you need.
//               </p>
//             </motion.div>

//             <div className="space-y-8">
//               {contactDetails.map((detail, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   className="flex items-start gap-6 group"
//                 >
//                   <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-[#DEB479] group-hover:bg-[#DEB479] group-hover:text-white transition-all duration-500">
//                     {detail.icon}
//                   </div>
//                   <div>
//                     <h4 className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-bold mb-1">
//                       {detail.label}
//                     </h4>
//                     <p className="text-lg text-gray-800 font-medium">{detail.value}</p>
//                     <p className="text-sm text-gray-400 font-light">{detail.subValue}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>

//             {/* زر واتساب مباشر */}
//             <motion.a
//               href={whatsappLink}
//               target="_blank"
//               rel="noreferrer"
//               whileHover={{ scale: 1.02 }}
//               className="inline-flex items-center gap-4 bg-zinc-900 text-white px-8 py-4 text-[11px] tracking-[0.3em] uppercase font-bold hover:bg-[#DEB479] transition-colors duration-500"
//             >
//               <MessageCircle size={18} />
//               Quick Chat on WhatsApp
//             </motion.a>
//           </div>

//           {/* الجانب الأيمن المحدث: خريطة الموقع المتجاوبة */}
//           <div className="lg:col-span-7 relative min-h-[450px] sm:min-h-[500px] lg:min-h-full w-full">
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 1 }}
//               className="w-full h-full bg-white p-4 shadow-[40px_70px_100px_rgba(0,0,0,0.07)] border border-gray-50 relative overflow-hidden flex"
//             >
//               {/* لمسة ديكورية: الخط الذهبي العمودي */}
//               <div className="absolute top-0 right-10 w-[1px] h-20 bg-[#DEB479] z-20 pointer-events-none"></div>

//               {/* الخريطة */}
//               <iframe
//                 title="Martini Violla Location Map"
//                 src="https://maps.google.com/maps?q=Jaramana,%20Damascus,%20Syria&t=&z=15&ie=UTF8&iwloc=&output=embed"
//                 className="w-full h-[450px] lg:h-full border-0 rounded-sm  opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700 ease-in-out"
//                 allowFullScreen=""
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//               ></iframe>
//             </motion.div>

//             {/* الزاوية الديكورية الخلفية */}
//             <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r border-b border-[#DEB479] -z-10 hidden sm:block"></div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;


import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  const { t } = useTranslation();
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
              <span className="text-[10px] tracking-[0.6em] uppercase text-[#DEB479] font-bold mb-6 block">
                {t("contactSection.badge", "Connect With Us")}
              </span>
              <h2 className="text-6xl font-Poppins font-semibold text-gray-800 mb-8 leading-tight">
                {t("contactSection.title.line1", "Record your next")}
                <br /> 
                <span className="text-[#DEB479]">{t("contactSection.title.line2", "Project")}</span>
              </h2>
              <p className="text-gray-500 text-lg font-light leading-relaxed max-w-md">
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
                    <h4 className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-bold mb-1">
                      {detail.label}
                    </h4>
                    <p className="text-lg text-gray-800 font-medium font-sans">{detail.value}</p>
                    <p className="text-sm text-gray-400 font-light">{detail.subValue}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* زر واتساب مباشر */}
            <div className="text-left rtl:text-right">
              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                className="inline-flex items-center gap-4 bg-zinc-900 text-white px-8 py-4 text-[11px] tracking-[0.3em] uppercase font-bold hover:bg-[#DEB479] transition-colors duration-500"
              >
                <MessageCircle size={18} />
                {t("contactSection.whatsappButton", "Quick Chat on WhatsApp")}
              </motion.a>
            </div>
          </div>

          {/* الجانب الأيمن: خريطة الموقع المتجاوبة */}
          <div className="lg:col-span-7 relative min-h-[450px] sm:min-h-[500px] lg:min-h-full w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="w-full h-full bg-white p-4 shadow-[40px_70px_100px_rgba(0,0,0,0.07)] border border-gray-50 relative overflow-hidden flex"
            >
              {/* لمسة ديكورية: الخط الذهبي العمودي */}
              <div className="absolute top-0 right-10 rtl:right-auto rtl:left-10 w-[1px] h-20 bg-[#DEB479] z-20 pointer-events-none"></div>

              {/* الخريطة */}
              <iframe
                title="Martini Violla Location Map"
                src="https://maps.google.com/maps?q=Jaramana,%20Damascus,%20Syria&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[450px] lg:h-full border-0 rounded-sm opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700 ease-in-out"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>

            {/* الزاوية الديكورية الخلفية */}
            <div className="absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 w-32 h-32 border-r border-b rtl:border-r-0 rtl:border-l border-[#DEB479] -z-10 hidden sm:block"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;