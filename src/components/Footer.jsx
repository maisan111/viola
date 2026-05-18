// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Instagram,
//   Linkedin,
//   Facebook,
// } from "lucide-react";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

 
//   const navLinks = [
//     { name: "HOME", path: "/" },
//     { name: "ABOUT", path: "/about" },
//     { name: "SERVICES", path: "/services" },
//     { name: "EQUIPMENT", path: "/equipment" },
//     { name: "CONTACT", path: "/contact" },
//   ];

//   const linkStyle =
//     "text-[12px] tracking-[0.2em] uppercase text-gray-500 hover:text-[#DEB479] transition-colors duration-300 font-medium";
//   const titleStyle =
//     "text-[13px] tracking-[0.2em] uppercase text-black font-bold mb-6 flex items-center gap-2";

//   return (
//     <footer className="bg-white border-t border-gray-100 lg:pl-24 relative overflow-hidden">
   

//       <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-16 relative z-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr] gap-12 xl:gap-10">
//           <div className="flex flex-col items-start gap-4 col-span-1 md:col-span-2 xl:col-span-1 ">
//             <img
//               src="images/logo-gold.png" 
//               alt="Martini Viola Logo"
//               className="h-48 w-auto object-contain mb-2 -ml-[73px]"
//             />
//             <p className="text-[14px] leading-relaxed tracking-[0.1em] text-gray-600 max-w-sm font-proza">
//               Premium Sound Studio. Elevating audio
//               recording, intellectual production, and artistic vision to a
//               global scale.
//             </p>
//           </div>

    
//           <div className="col-span-1 mt-10">
//             <h3 className={titleStyle}>Navigation</h3>
//             <ul className="space-y-4">
//               {navLinks.map((link) => (
//                 <li key={link.name}>
//                   <Link to={link.path} className={linkStyle}>
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

 
//           <div className="col-span-1 mt-10">
//             <h3 className={titleStyle}>Contact</h3>
//             <ul className="space-y-5 text-gray-600">
//               <li className="flex items-start gap-3 text-[13px]">
//                 <MapPin size={20} className="text-[#DEB479] mt-0.5 shrink-0" />
//                 <span>Damascus, Syria</span>
//               </li>
//               <li className="flex items-center gap-3 text-[13px]">
//                 <Phone size={20} className="text-[#DEB479] shrink-0" />
//                 <a
//                   href="tel:+963950505058"
//                   className="hover:text-black transition-colors"
//                 >
//                    +963 950 505 058
//                 </a>
//               </li>
//               <li className="flex items-center gap-3 text-[13px]">
//                 <Mail size={20} className="text-[#DEB479] shrink-0" />
//                 <a
//                   href="mailto:info@martiniviola.com"
//                   className="hover:text-black transition-colors"
//                 >
//                   info@martiniviola.com
//                 </a>
//               </li>
//             </ul>
//           </div>

//           <div className="col-span-1 md:col-span-2 xl:col-span-1 mt-10">
//             <h3 className={titleStyle}>Follow Us</h3>
//             <div className="flex items-center gap-5">
//               {[
//                 { icon: Instagram, href: "#" },
//                 { icon: Linkedin, href: "#" },
//                 { icon: Facebook, href: "#" },
//               ].map((social, index) => (
//                 <a
//                   key={index}
//                   href={social.href}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="w-10 h-10 border border-gray-200 flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-black hover:border-black transition-all duration-300"
//                 >
//                   <social.icon size={18} strokeWidth={1.5} />
//                 </a>
//               ))}
//             </div>

//             <Link
//               to="/contact"
//               className="inline-block mt-8 px-8 py-3 bg-black text-white text-[11px] tracking-[0.3em] uppercase hover:bg-[#DEB479] transition-all shadow-md hover:shadow-lg"
//             >
//               Whatsapp Chat
//             </Link>
//           </div>
//         </div>

    
//         <div className="mt-16 md:mt-20 pt-8 border-t border-gray-100 flex sm:flex-row justify-center items-center gap-4 text-center sm:text-left">
//           <p className="text-[12px] tracking-[0.2em] uppercase text-gray-400">
//             &copy; {currentYear}{" "}
//             <span className="text-black font-bold">MARTINI VIOLA</span>. All
//             Rights Reserved.
//           </p>
         
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Facebook,
} from "lucide-react";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: t("footer.nav.home", "HOME"), path: "/" },
    { name: t("footer.nav.about", "ABOUT"), path: "/about" },
    { name: t("footer.nav.services", "SERVICES"), path: "/services" },
    { name: t("footer.nav.equipment", "EQUIPMENT"), path: "/equipment" },
    { name: t("footer.nav.contact", "CONTACT"), path: "/contact" },
  ];

  const linkStyle =
    "text-[12px] tracking-[0.2em] uppercase text-gray-500 hover:text-[#DEB479] transition-colors duration-300 font-medium";
  const titleStyle =
    "text-[13px] tracking-[0.2em] uppercase text-black font-bold mb-6 flex items-center gap-2";

  return (
    <footer className="bg-white border-t border-gray-100 lg:ps-24 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr] gap-12 xl:gap-10">
          <div className="flex flex-col items-start gap-4 col-span-1 md:col-span-2 xl:col-span-1 ">
            <img
              src="images/logo-gold.png" 
              alt="Martini Viola Logo"
              className="h-48 w-auto object-contain mb-2 -ms-[73px]"
            />
            <p className="text-[14px] leading-relaxed tracking-[0.1em] text-gray-600 max-w-sm font-proza">
              {t("footer.aboutText", "Premium Sound Studio. Elevating audio recording, intellectual production, and artistic vision to a global scale.")}
            </p>
          </div>

          <div className="col-span-1 mt-10">
            <h3 className={titleStyle}>{t("footer.titles.navigation", "Navigation")}</h3>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className={linkStyle}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 mt-10">
            <h3 className={titleStyle}>{t("footer.titles.contact", "Contact")}</h3>
            <ul className="space-y-5 text-gray-600">
              <li className="flex items-start gap-3 text-[13px]">
                <MapPin size={20} className="text-[#DEB479] mt-0.5 shrink-0" />
                <span>{t("footer.contactInfo.location", "Damascus, Syria")}</span>
              </li>
              <li className="flex items-center gap-3 text-[13px]">
                <Phone size={20} className="text-[#DEB479] shrink-0" />
                <a
                  href="tel:+963950505058"
                  className="hover:text-black transition-colors"
                >
                   +963 950 505 058
                </a>
              </li>
              <li className="flex items-center gap-3 text-[13px]">
                <Mail size={20} className="text-[#DEB479] shrink-0" />
                <a
                  href="mailto:info@martiniviola.com"
                  className="hover:text-black transition-colors"
                >
                  info@martiniviola.com
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 xl:col-span-1 mt-10">
            <h3 className={titleStyle}>{t("footer.titles.follow", "Follow Us")}</h3>
            <div className="flex items-center gap-5">
              {[
                { icon: Instagram, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Facebook, href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 border border-gray-200 flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-black hover:border-black transition-all duration-300"
                >
                  <social.icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-block mt-8 px-8 py-3 bg-black text-white text-[11px] tracking-[0.3em] uppercase hover:bg-[#DEB479] transition-all shadow-md hover:shadow-lg"
            >
              {t("footer.whatsappBtn", "Whatsapp Chat")}
            </Link>
          </div>
        </div>

        <div className="mt-16 md:mt-20 pt-8 border-t border-gray-100 flex sm:flex-row justify-center items-center gap-4 text-center sm:text-left">
          <p className="text-[12px] tracking-[0.2em] uppercase text-gray-400">
            &copy; {currentYear}{" "}
            <span className="text-black font-bold">MARTINI VIOLA</span>. {t("footer.rights", "All Rights Reserved.")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;