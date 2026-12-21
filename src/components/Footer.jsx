import React from "react";
import { useTranslation } from "react-i18next";
import { Instagram, Linkedin, Facebook, Mail } from "lucide-react";

const Footer = () => {
  const { t, i18n } = useTranslation();

  const isRtl = i18n.language.startsWith("ar");
  const currentYear = new Date().getFullYear();

  const bodyFont = isRtl ? "font-adobe_arabic" : "font-Imprima";

  const items = [
    "MARTINI VIOLA",
    t("footer.marquee.studio", "PREMIUM SOUND STUDIO"),
    t("footer.marquee.recording", "AUDIO RECORDING"),
    t("footer.marquee.production", "INTELLECTUAL PRODUCTION"),
    t("footer.marquee.vision", "ARTISTIC VISION"),
  ];

  const socialLinks = [
    {
      icon: Instagram,
      label: "Instagram",
      href: "#",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "#",
    },
    {
      icon: Facebook,
      label: "Facebook",
      href: "#",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:info@martiniviola.com",
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-[#19152E]/10 bg-[#ECE5D5]">
      {/* Marquee */}
      {/* Marquee */}
      <div className="overflow-hidden py-6" dir="ltr">
        <div className="flex w-max animate-marquee whitespace-nowrap will-change-transform motion-reduce:animate-none">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex shrink-0 items-center gap-12 pe-12"
            >
              {[...items, ...items].map((item, index) => (
                <span
                  key={index}
                  dir={isRtl ? "rtl" : "ltr"}
                  className={`${bodyFont} text-[#19152E]/60 ${
                    isRtl
                      ? "text-[18px] tracking-normal"
                      : "text-[11px] uppercase tracking-[0.25em]"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col items-center justify-center gap-6 px-6 pb-10 pt-3 md:px-12">
        {/* Copyright */}
        <p
          className={`${bodyFont} text-center text-[#19152E]/80 ${
            isRtl
              ? "text-[16px] tracking-normal"
              : "text-[11px] uppercase tracking-[0.25em]"
          }`}
        >
          &copy; {currentYear} MARTINI VIOLA.{" "}
          {t("footer.rights", "All Rights Reserved.")}
        </p>

        {/* Social Media */}
        <div className="flex items-center justify-center gap-3">
          {socialLinks.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#19152E]/40 text-[#19152E]/80 transition-all duration-300 hover:scale-105 hover:border-[#DEB479] hover:bg-[#DEB479]/15 hover:text-[#19152E]"
            >
              <Icon size={16} strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
