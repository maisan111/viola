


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
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");
  const currentYear = new Date().getFullYear();

  const headingFont = isRtl ? "font-Camel" : "font-Hind_Guntur";
  const bodyFont = isRtl ? "font-adobe_arabic" : "font-Imprima";

  const navLinks = [
    { name: t("footer.nav.home", "HOME"), path: "/" },
    { name: t("footer.nav.about", "ABOUT"), path: "/about" },
    { name: t("footer.nav.services", "SERVICES"), path: "/services" },
    { name: t("footer.nav.equipment", "EQUIPMENT"), path: "/equipment" },
    { name: t("footer.nav.contact", "CONTACT"), path: "/contact" },
  ];

  const linkStyle = `text-[14px] uppercase text-gray-500 hover:text-[#DEB479] transition-colors duration-300 font-medium ${bodyFont} ${isRtl ? 'tracking-normal text-[18px]' : 'tracking-[0.2em]'}`;
  const titleStyle = `text-[14px] uppercase text-black font-bold mb-6 flex items-center gap-2 ${headingFont} ${isRtl ? 'tracking-normal text-[17px]' : 'tracking-[0.2em]'}`;

  return (
    <footer className="bg-white border-t border-gray-100 lg:ps-24 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr] gap-12 xl:gap-10">
          
          {/* Column 1: About */}
          <div className="flex flex-col items-start gap-4 col-span-1 md:col-span-2 xl:col-span-1">
            <img
              src="images/logo-gold.png" 
              alt="Martini Viola Logo"
              className="h-48 w-auto object-contain mb-2 -ms-[73px]"
            />
            <p className={`text-gray-600 max-w-lg lg:max-w-sm ${bodyFont} ${isRtl ? 'text-[24px] mr-4 leading-relaxed tracking-normal' : 'ml-4 text-[18px] leading-relaxed tracking-wider'}`}>
              {t("footer.aboutText", "Premium Sound Studio. Elevating audio recording, intellectual production, and artistic vision to a global scale.")}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className={`col-span-1 mt-10 ${isRtl ? 'mr-4' : 'ml-4'} `}>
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

          {/* Column 3: Contact Info */}
          <div className={`col-span-1 mt-10 ${isRtl ? 'mr-4' : 'ml-4'} `}>
            <h3 className={titleStyle}>{t("footer.titles.contact", "Contact")}</h3>
            <ul className={`space-y-5 text-gray-600 ${bodyFont} ${isRtl ? 'text-[17px]' : 'text-[14px]'}`}>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#DEB479] mt-0.5 shrink-0" />
                <span>{t("footer.contactInfo.location", "Damascus, Syria")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#DEB479] shrink-0" />
                <a
                  href="tel:+963950505058"
                  className="hover:text-black transition-colors [direction:ltr]"
                >
                   +963 950 505 058
                </a>
              </li>
              <li className="flex items-center gap-3">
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

          {/* Column 4: Social Follow + Action */}
          <div className={`col-span-1 md:col-span-2 xl:col-span-1 mt-10 ${isRtl ? 'mr-4' : 'ml-4'} `}>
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
              className={`inline-block mt-8 px-8 py-2 bg-black text-white text-[12px] uppercase hover:bg-[#DEB479] hover:text-black transition-all shadow-md hover:shadow-lg ${bodyFont} ${isRtl ? 'tracking-normal text-[16px] font-semibold' : 'tracking-[0.3em]'}`}
            >
              {t("footer.whatsappBtn", "Whatsapp Chat")}
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-gray-100 flex sm:flex-row justify-center items-center gap-4 text-center sm:text-left">
          <p className={`text-gray-400 ${bodyFont} ${isRtl ? 'text-[14px] tracking-normal' : 'text-[12px] tracking-[0.2em] uppercase'}`}>
            &copy; {currentYear}{" "}
            <span className={`text-black font-bold ${headingFont}`}><span className="font-Computerist"> MARTINI VI<span className="font-Hind_Guntur">O</span>LA</span></span>. {t("footer.rights", "All Rights Reserved.")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;