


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

  // Links nudge inward on hover instead of underlining — quieter, more editorial.
  const linkStyle = `group inline-flex items-center gap-0 text-[14px] uppercase text-[#19152E]/55 hover:text-[#19152E] transition-all duration-300 font-medium ${bodyFont} ${
    isRtl ? "tracking-normal text-[18px]" : "tracking-[0.18em]"
  }`;

  const titleStyle = `flex items-center gap-2.5 text-[12px] uppercase text-[#19152E]/40 font-semibold mb-7 ${headingFont} ${
    isRtl ? "tracking-normal text-[16px]" : "tracking-[0.3em]"
  }`;

  return (
    <footer className="relative overflow-hidden bg-[#ECE5D5] lg:ps-10">
      {/* Hairline top seam */}
      <div className="border-t border-[#19152E]/10">
        <div className="mx-auto max-w-[1400px] px-6  md:pt-16 pb-10">
          <div className="grid grid-cols-1 gap-y-14 md:grid-cols-2 xl:grid-cols-[1.6fr_1px_1fr_1px_1fr_1px_1fr] xl:gap-x-10">
            {/* Column 1: About */}
            <div className="col-span-1 flex flex-col items-start gap-6 md:col-span-2 xl:col-span-1">
              <img
                src="images/viola-tan.png"
                alt="Martini Viola Logo"
                className="ms-[3px] md:-ms-[20px] h-52 w-auto object-contain "
              />
              <p
                className={`max-w-lg text-[#19152E]/60 lg:max-w-sm ${bodyFont} ${
                  isRtl
                    ? "mr-4 text-[24px] leading-relaxed tracking-normal"
                    : "ml-4 text-[16px] leading-loose tracking-wide"
                }`}
              >
                {t(
                  "footer.aboutText",
                  "Premium Sound Studio. Elevating audio recording, intellectual production, and artistic vision to a global scale."
                )}
              </p>
       
            </div>

            {/* Vertical hairline divider */}
            <div className="hidden bg-[#19152E]/10 xl:block" />

            {/* Column 2: Navigation */}
            <div className={`col-span-1 lg:mt-12 ${isRtl ? "mr-4" : "ml-4"}`}>
              <h3 className={titleStyle}>
                {t("footer.titles.navigation", "Navigation")}
              </h3>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className={linkStyle}>
                      <span
                        className={`h-px w-0 bg-[#DEB479] transition-all duration-300 group-hover:w-3 ${
                          isRtl ? "order-2 ml-0 group-hover:ml-2" : "mr-0 group-hover:mr-2"
                        }`}
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vertical hairline divider */}
            <div className="hidden bg-[#19152E]/10 xl:block" />

            {/* Column 3: Contact Info */}
            <div className={`col-span-1 lg:mt-12 ${isRtl ? "mr-4" : "ml-4"}`}>
              <h3 className={titleStyle}>
                {t("footer.titles.contact", "Contact")}
              </h3>
              <ul
                className={`space-y-5 text-[#19152E]/60 ${bodyFont} ${
                  isRtl ? "text-[17px]" : "text-[14px]"
                }`}
              >
                <li className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-[#DEB479]" />
                  <span>{t("footer.contactInfo.location", "Damascus, Syria")}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={17} className="shrink-0 text-[#DEB479]" />
                  <a
                    href="tel:+963940014001"
                    className="border-b border-transparent transition-colors duration-300 hover:border-[#19152E]/40 hover:text-[#19152E] [direction:ltr]"
                  >
                    +963 940 014 001
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={17} className="shrink-0 text-[#DEB479]" />
                  <a
                    href="mailto:info@martiniviola.com"
                    className="border-b border-transparent transition-colors duration-300 hover:border-[#19152E]/40 hover:text-[#19152E]"
                  >
                    info@martiniviola.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Vertical hairline divider */}
            <div className="hidden bg-[#19152E]/10 xl:block" />

            {/* Column 4: Social Follow */}
            <div className={`col-span-1 md:col-span-2 xl:col-span-1  lg:mt-12 ${isRtl ? "mr-4" : "ml-4"}`}>
              <h3 className={titleStyle}>{t("footer.titles.follow", "Follow Us")}</h3>
              <div className="flex flex-col items-start gap-3">
                {[
                  { icon: Instagram, label: "Instagram", href: "#" },
                  { icon: Linkedin, label: "LinkedIn", href: "#" },
                  { icon: Facebook, label: "Facebook", href: "#" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`group flex items-center gap-3 text-[13px] uppercase text-[#19152E]/55 transition-colors duration-300 hover:text-[#19152E] ${bodyFont} tracking-[0.15em]`}
                  >
                    <social.icon
                      size={16}
                      strokeWidth={1.5}
                      className="text-[#DEB479] transition-transform duration-300 group-hover:scale-110"
                    />
                    {social.label}
                  </a>
                ))}
                       <Link
                to="/contact"
                className={`-ml-1 mt-7 inline-flex items-center rounded-md gap-3 border border-[#19152E] px-8 py-2.5 text-[12px] uppercase text-[#19152E] transition-all duration-300 hover:bg-[#19152E] hover:text-[#ECE5D5] ${bodyFont} font-semibold ${
                  isRtl ? "tracking-normal text-[16px]" : "tracking-[0.3em]"
                }`}
              >
                {t("footer.whatsappBtn", "Whatsapp Chat")}
              </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature: oversized stroked wordmark, fills solid on hover */}
      <div className="group relative select-none border-t border-[#19152E]/10 py-1 ">
        <p
          className={`whitespace-nowrap text-center font-Computerist leading-none  text-[#19152E]/[0.09]`}
          style={{ fontSize: "clamp(3.2rem, 13vw, 11rem)" }}
        >
          MARTINI VI<span className="font-Hind_Guntur">O</span>LA
        </p>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#19152E]/5">
        <div className="mx-auto max-w-[1400px] px-6 py-6 text-center">
          <p
            className={`text-[#19152E]/70 ${bodyFont} ${
              isRtl
                ? "text-[14px] tracking-normal"
                : "text-[11px] uppercase tracking-[0.25em]"
            }`}
          >
            &copy; {currentYear} MARTINI VIOLA. {t("footer.rights", "All Rights Reserved.")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



















