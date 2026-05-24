
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const isRtl = i18n.language.startsWith("ar");

  const allLinks = [
    { key: "home", name: t("nav.home", "HOME"), path: "/" },
    { key: "about", name: t("nav.about", "ABOUT"), path: "/about" },
    { key: "services", name: t("nav.services", "SERVICES"), path: "/services" },
    { key: "equipment", name: t("nav.equipment", "EQUIPMENT"), path: "/equipment" },
    { key: "contact", name: t("nav.contact", "CONTACT"), path: "/contact" },
  ];

  const toggleLanguage = () => {
    const nextLang = isRtl ? "en" : "ar";
    i18n.changeLanguage(nextLang);
  };

  const whatsappLink = "https://wa.me/936950505058";
  
  const linkBaseClass = `tracking-[0.3em] uppercase transition-all duration-500 font-bold rotate-180 [writing-mode:vertical-lr] ${isRtl ? ' font-Camel text-[18px]' : ' font-Hind_Guntur text-[11px]'}`;
  const linkActiveClass = "text-[#DEB479]";
  const linkInactiveClass = "text-gray-400 hover:text-black";

  const clipPathOpen = "circle(150% at 100% 100%)";
  const clipPathClosed = isRtl ? "circle(0% at 0% 100%)" : "circle(0% at 100% 100%)";

  return (
    <>
      <aside className="hidden lg:flex fixed start-0 top-0 h-screen w-20 xl:w-24 bg-white border-e border-gray-100 flex-col justify-between items-center py-10 z-[100]">
        
        <button
          onClick={toggleLanguage}
          className="text-[10px] tracking-[0.3em] uppercase font-bold text-gray-400 hover:text-[#DEB479] transition-colors rotate-180 [writing-mode:vertical-lr]"
        >
          {isRtl ? "EN" : "ar"}
        </button>

        <nav className="flex flex-col items-center justify-center gap-10 h-full">
          {allLinks.map((link) => (
            <NavLink
              key={link.key}
              to={link.path}
              className={({ isActive }) =>
                `${linkBaseClass} ${isActive ? linkActiveClass : linkInactiveClass}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-6">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-[#DEB479] transition-colors"
          >
            <MessageCircle size={20} />
          </a>
          <div
            className="space-y-1.5 cursor-pointer group"
            onClick={() => setIsMenuOpen(true)}
          >
            <div className="w-5 h-[2px] bg-gray-400 group-hover:w-8 transition-all"></div>
            <div className="w-8 h-[2px] bg-gray-400"></div>
            <div className="w-5 h-[2px] bg-gray-400 group-hover:w-8 transition-all"></div>
          </div>
        </div>
      </aside>

      <div className="lg:hidden fixed top-0 start-0 w-full p-6 flex justify-between items-center bg-white/80 backdrop-blur-md z-[100] border-b border-gray-100">
        <button onClick={() => setIsMenuOpen(true)} className="text-black">
          <Menu size={28} />
        </button>

        <button
          onClick={toggleLanguage}
          className="text-xs tracking-widest font-bold text-gray-500 hover:text-black uppercase"
        >
          {isRtl ? "EN" : "AR"}
        </button>
      </div>

      <div
        className={`fixed inset-0 bg-black z-[200] flex flex-col items-center justify-center gap-8 transition-all duration-700 pt-24 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        style={{
          clipPath: isMenuOpen ? clipPathOpen : clipPathClosed,
          transition: "clip-path 0.8s ease-in-out, opacity 0.5s",
          backgroundImage: 'url("images/11.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-black/60 backdrop-blur-md absolute inset-0 z-[1]" />
        
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-10 start-10 xl:bottom-10 xl:start-10 text-white z-40"
        >
          <X size={40} strokeWidth={1} />
        </button>
        
        <div className="absolute top-16 md:top-16 left-1/2 -translate-x-1/2 z-30 w-auto">
          <img
            src="images/logo-white.png"
            alt="Logo"
            className="h-40 md:h-44 w-auto object-contain opacity-90"
          />
        </div>

        {allLinks.map((link) => (
          <NavLink
            key={link.key}
            to={link.path}
            onClick={() => setIsMenuOpen(false)}
            className={`text-white/65 text-3xl font-light tracking-widest hover:text-[#DEB479] transition-all relative z-10 ${isRtl ? 'font-Camel ' : 'font-Hind_Guntur'} `}
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </>
  );
};

export default Header;