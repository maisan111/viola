
// import React, { useEffect, useState, useRef } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { MessageCircle } from "lucide-react";
// import { useTranslation } from "react-i18next";

// const Header = () => {
//   const [scrolled, setScrolled] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const { t, i18n } = useTranslation();
//   const location = useLocation();
//   const menuButtonRef = useRef(null);
//   const menuRef = useRef(null);

//   const resolvedLanguage =
//     i18n.resolvedLanguage || i18n.language || "en";

//   const isRtl = resolvedLanguage.startsWith("ar");

//   const headingFont = isRtl
//     ? "font-Camel"
//     : "font-Hind_Guntur";

//   const bodyFont = isRtl
//     ? "font-adobe_arabic"
//     : "font-Imprima";

//   const whatsappLink = "https://wa.me/963950505058";

//   const allLinks = [
//     {
//       key: "home",
//       name: t("nav.home", "HOME"),
//       path: "/",
//     },
//     {
//       key: "about",
//       name: t("nav.about", "ABOUT"),
//       path: "/about",
//     },
//     {
//       key: "services",
//       name: t("nav.services", "SERVICES"),
//       path: "/services",
//     },
//     {
//       key: "equipment",
//       name: t("nav.equipment", "EQUIPMENT"),
//       path: "/equipment",
//     },
//     {
//       key: "contact",
//       name: t("nav.contact", "CONTACT"),
//       path: "/contact",
//     },
//   ];

//   // Language Switch
//   const toggleLanguage = async () => {
//     const nextLanguage = isRtl ? "en" : "ar";
//     await i18n.changeLanguage(nextLanguage);
//   };

//   // Scroll Detection
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 24);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Close Menu on Route Change
//   useEffect(() => {
//     setIsMenuOpen(false);
//   }, [location.pathname]);

//   // Body Scroll Lock & Keyboard Accessibility
//   useEffect(() => {
//     if (!isMenuOpen) return;

//     const previousOverflow = document.body.style.overflow;

//     document.body.style.overflow = "hidden";

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") {
//         setIsMenuOpen(false);
//         menuButtonRef.current?.focus();
//       }

//       if (event.key === "Tab") {
//         const focusableElements = [
//           menuButtonRef.current,
//           ...Array.from(
//             menuRef.current?.querySelectorAll("a[href]") || []
//           ),
//         ].filter(Boolean);

//         const first = focusableElements[0];
//         const last =
//           focusableElements[focusableElements.length - 1];

//         if (event.shiftKey && document.activeElement === first) {
//           event.preventDefault();
//           last?.focus();
//         } else if (
//           !event.shiftKey &&
//           document.activeElement === last
//         ) {
//           event.preventDefault();
//           first?.focus();
//         } else if (
//           !focusableElements.includes(document.activeElement)
//         ) {
//           event.preventDefault();
//           first?.focus();
//         }
//       }
//     };

//     menuButtonRef.current?.focus();

//     document.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       document.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [isMenuOpen]);

//   const handleLinkClick = () => {
//     setIsMenuOpen(false);
//   };

//   return (
//     <>
//       {/* ========================================
//           HEADER
//       ======================================== */}

//       <header
//         dir={isRtl ? "rtl" : "ltr"}
//         className={`fixed inset-x-0 top-0 z-[100]
//           transition-all duration-500 ease-out
//           motion-reduce:transition-none
//           ${
//             isMenuOpen
//               ? "bg-transparent py-4 md:py-6"
//               : scrolled
//                 ? "border-b border-[#ECE5D5]/10 bg-[#19152E]/60 py-2 backdrop-blur-xl md:py-3"
//                 : "bg-transparent py-4 md:py-7"
//           }
//         `}
//       >
//         <div className="relative mx-4 flex items-center justify-between px-2 py-3 md:mx-8 md:px-7">

//           {/* Hamburger / Close Button */}

//           <button
//             ref={menuButtonRef}
//             type="button"
//             onClick={() => setIsMenuOpen((prev) => !prev)}
//             aria-label={
//               isMenuOpen
//                 ? t("nav.closeMenu", "Close menu")
//                 : t("nav.openMenu", "Open menu")
//             }
//             aria-expanded={isMenuOpen}
//             aria-controls="fullscreen-navigation"
//             className="group relative z-10 flex h-10 w-10
//               items-center justify-center
//               text-[#ECE5D5] transition-colors duration-300
//               hover:text-[#DEB479]
//               focus-visible:outline focus-visible:outline-1
//               focus-visible:outline-[#DEB479]"
//           >
//             <div className="relative flex h-6 w-6 flex-col items-center justify-center gap-[5px]">

//               <span
//                 className={`block h-[1.5px] w-6
//                   bg-current transition-all duration-300
//                   motion-reduce:transition-none
//                   ${
//                     isMenuOpen
//                       ? "translate-y-[6.5px] rotate-45"
//                       : "group-hover:w-4"
//                   }
//                 `}
//               />

//               <span
//                 className={`block h-[1.5px] w-6
//                   bg-current transition-all duration-300
//                   motion-reduce:transition-none
//                   ${
//                     isMenuOpen
//                       ? "scale-x-0 opacity-0"
//                       : "group-hover:w-5"
//                   }
//                 `}
//               />

//               <span
//                 className={`block h-[1.5px] w-6
//                   bg-current transition-all duration-300
//                   motion-reduce:transition-none
//                   ${
//                     isMenuOpen
//                       ? "-translate-y-[6.5px] -rotate-45"
//                       : "group-hover:w-4"
//                   }
//                 `}
//               />

//             </div>
//           </button>

//           {/* Center Logo */}

//           <Link
//             to="/"
//             onClick={handleLinkClick}
//             tabIndex={isMenuOpen ? -1 : undefined}
//             aria-label="Martini Viola - Home"
//             className="absolute left-1/2 top-1/2
//               flex -translate-x-1/2 -translate-y-1/2
//               items-center justify-center"
//           >
//             <div
//               className={`flex w-[140px] items-center
//                 justify-center overflow-hidden
//                 transition-all duration-500
//                 sm:w-[220px] md:w-[260px]
//                 ${
//                   scrolled && !isMenuOpen
//                     ? "h-16 md:h-20"
//                     : "h-20 md:h-24"
//                 }
//               `}
//             >
//               <img
//                 src="/images/viola-2.png"
//                 alt="Martini Viola"
//                 className="h-full w-full object-contain"
//                 loading="eager"
//               />
//             </div>
//           </Link>

//           {/* Language & WhatsApp */}

//           <div className="relative z-10 flex items-center gap-2 md:gap-4">

//             {/* Language Switch */}

//             <button
//               type="button"
//               onClick={toggleLanguage}
//               tabIndex={isMenuOpen ? -1 : undefined}
//               aria-label={t(
//                 "general.switchLanguage",
//                 "Switch language"
//               )}
//               className={`inline-flex items-center
//                 justify-center px-1 py-2
//                 text-[13px] font-semibold uppercase
//                 tracking-[0.2em] text-[#ECE5D5]
//                 transition-colors duration-300
//                 hover:text-[#DEB479] ${bodyFont}`}
//             >
//               {isRtl ? "EN" : "AR"}
//             </button>

//             {/* WhatsApp */}

//             <a
//               href={whatsappLink}
//               target="_blank"
//               rel="noopener noreferrer"
//               tabIndex={isMenuOpen ? -1 : undefined}
//               aria-label="WhatsApp"
//               className="inline-flex items-center
//                 justify-center p-1 text-[#ECE5D5]
//                 transition-all duration-300
//                 hover:scale-110 hover:text-[#DEB479]
//                 motion-reduce:transform-none"
//             >
//               <MessageCircle
//                 size={27}
//                 strokeWidth={1.5}
//               />
//             </a>

//           </div>
//         </div>
//       </header>

//       {/* ========================================
//           FULLSCREEN NAVIGATION
//       ======================================== */}

//       <div
//         ref={menuRef}
//         id="fullscreen-navigation"
//         dir={isRtl ? "rtl" : "ltr"}
//         aria-hidden={!isMenuOpen}
//         className={`fixed inset-0 z-[90]
//           overflow-y-auto bg-[#19152E]/80
//           backdrop-blur-xl
//           transition-all duration-500 ease-in-out
//           motion-reduce:transition-none
//           ${
//             isMenuOpen
//               ? "visible opacity-100"
//               : "invisible pointer-events-none opacity-0"
//           }
//         `}
//       >
//         {/* Ambient Glow */}

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0
//             bg-[radial-gradient(circle_at_15%_20%,rgba(222,180,121,0.09),transparent_40%)]"
//         />

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0
//             bg-[radial-gradient(circle_at_85%_80%,rgba(222,180,121,0.06),transparent_45%)]"
//         />

//         {/* Navigation Links */}

//         <div className="relative flex min-h-full flex-col items-center justify-center px-6 pb-12 pt-32">

//           <nav
//             aria-label={t("nav.navigation", "Main navigation")}
//             className="flex flex-col items-center gap-5 sm:gap-7"
//           >
//             {allLinks.map((link, index) => (
//               <NavLink
//                 key={link.key}
//                 to={link.path}
//                 end={link.path === "/"}
//                 onClick={handleLinkClick}
//                 tabIndex={isMenuOpen ? 0 : -1}
//                 style={{
//                   transitionDelay: isMenuOpen
//                     ? `${100 + index * 80}ms`
//                     : "0ms",
//                 }}
//                 className={({ isActive }) =>
//                   `group relative block text-center
//                   text-4xl font-medium
//                   transition-[opacity,transform,color]
//                   duration-700 ease-out
//                   sm:text-5xl md:text-6xl lg:text-7xl
//                   motion-reduce:transform-none
//                   motion-reduce:transition-none
//                   ${headingFont}
//                   ${
//                     isRtl
//                       ? "leading-[1.5] tracking-normal"
//                       : "leading-tight tracking-[0.06em]"
//                   }
//                   ${
//                     isActive
//                       ? "text-[#DEB479]"
//                       : "text-[#ECE5D5] hover:text-[#DEB479]"
//                   }
//                   ${
//                     isMenuOpen
//                       ? "translate-y-0 opacity-100"
//                       : "translate-y-12 opacity-0"
//                   }`
//                 }
//               >
//                 {({ isActive }) => (
//                   <span className="relative inline-block">

//                     {link.name}

//                     {/* Animated Gold Underline */}

//                     <span
//                       aria-hidden="true"
//                       className={`absolute -bottom-2 start-0
//                         h-[1.5px] bg-[#DEB479]
//                         transition-all duration-500
//                         motion-reduce:transition-none
//                         ${
//                           isActive
//                             ? "w-full"
//                             : "w-0 group-hover:w-full"
//                         }
//                       `}
//                     />

//                   </span>
//                 )}
//               </NavLink>
//             ))}
//           </nav>

//           {/* Decorative Signature */}

//           <div
//             style={{
//               transitionDelay: isMenuOpen
//                 ? `${100 + allLinks.length * 80}ms`
//                 : "0ms",
//             }}
//             className={`mt-10 flex flex-col items-center
//               gap-4 transition-all duration-700
//               sm:mt-14
//               motion-reduce:transform-none
//               motion-reduce:transition-none
//               ${
//                 isMenuOpen
//                   ? "translate-y-0 opacity-100"
//                   : "translate-y-8 opacity-0"
//               }
//             `}
//           >
//             <div className="h-px w-16 bg-[#DEB479]/40" />

//             <p
//               className={`text-center uppercase
//                 text-[#ECE5D5]/40 ${bodyFont}
//                 ${
//                   isRtl
//                     ? "text-[18px] tracking-normal"
//                     : "text-[10px] tracking-[0.3em]"
//                 }
//               `}
//             >
//               MARTINI VIOLA —{" "}
//               {t("nav.studio", "SOUND STUDIO")}
//             </p>
//           </div>

//         </div>
//       </div>
//     </>
//   );
// };

// export default Header;




import React, { useEffect, useLayoutEffect, useState, useRef } from "react";
import gsap from "gsap";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { t, i18n } = useTranslation();
  const location = useLocation();
  const menuButtonRef = useRef(null);
  const menuRef = useRef(null);
  const logoRef = useRef(null);

  const resolvedLanguage =
    i18n.resolvedLanguage || i18n.language || "en";

  const isRtl = resolvedLanguage.startsWith("ar");

  const headingFont = isRtl
    ? "font-Camel"
    : "font-Hind_Guntur";

  const bodyFont = isRtl
    ? "font-adobe_arabic"
    : "font-Imprima";

  const whatsappLink = "https://wa.me/963950505058";

  const allLinks = [
    {
      key: "home",
      name: t("nav.home", "HOME"),
      path: "/",
    },
    {
      key: "about",
      name: t("nav.about", "ABOUT"),
      path: "/about",
    },
    {
      key: "services",
      name: t("nav.services", "SERVICES"),
      path: "/services",
    },
    {
      key: "equipment",
      name: t("nav.equipment", "EQUIPMENT"),
      path: "/equipment",
    },
    {
      key: "contact",
      name: t("nav.contact", "CONTACT"),
      path: "/contact",
    },
  ];

  // Language Switch
  const toggleLanguage = async () => {
    const nextLanguage = isRtl ? "en" : "ar";
    await i18n.changeLanguage(nextLanguage);
  };

  // Scroll Detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close Menu on Route Change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Body Scroll Lock & Keyboard Accessibility
  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }

      if (event.key === "Tab") {
        const focusableElements = [
          menuButtonRef.current,
          ...Array.from(
            menuRef.current?.querySelectorAll("a[href]") || []
          ),
        ].filter(Boolean);

        const first = focusableElements[0];
        const last =
          focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first?.focus();
        } else if (
          !focusableElements.includes(document.activeElement)
        ) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    menuButtonRef.current?.focus();

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  // Logo intro — homepage only
  // Cinematic intro: coordinate the logo with the Home hero.
  useLayoutEffect(() => {
    if (location.pathname !== "/") return;
    const logo = logoRef.current;
    const hero = document.querySelector("[data-viola-hero]");
    const background = hero?.querySelector("[data-viola-background]");
    if (!logo || !hero || !background) return;

    const notify = (status) => {
      hero.dataset.introStatus = status;
      hero.dispatchEvent(new Event("viola:intro"));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.scrollY > 24) {
      notify("done");
      return;
    }

    const rect = logo.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      notify("done");
      return;
    }

    notify("running");
    const controls = document.querySelectorAll("[data-viola-header-control]");
    const ctx = gsap.context(() => {
      const scale = Math.min(
        Math.min(window.innerWidth * 0.75, 1100) / rect.width,
        window.innerHeight * 0.45 / rect.height
      );
      gsap.set(logo, {
        x: window.innerWidth / 2 - rect.left - rect.width / 2,
        y: window.innerHeight / 2 - rect.top - rect.height / 2,
        scale,
        transformOrigin: "50% 50%",
      });
      gsap.set(background, {
        filter: "blur(16px) brightness(0.45)",
        scale: 1.08,
        transformOrigin: "center center",
      });
      gsap.set(controls, { autoAlpha: 0 });
      const timeline = gsap.timeline({ onComplete: () => notify("done") });
      timeline.to(logo, {
        x: 0, y: 0, scale: 1,
        duration: 1.8, ease: "power3.inOut",
        clearProps: "transform,transformOrigin",
      }, 0.5);
      timeline.to(background, {
        filter: "blur(0px) brightness(1)", scale: 1,
        duration: 1.8, ease: "power2.inOut",
        clearProps: "filter,transform,transformOrigin",
      }, 0.5);
      timeline.to(controls, {
        autoAlpha: 1, duration: 0.3,
        clearProps: "opacity,visibility",
      }, 2.0);
      const finish = () => timeline.progress(1);
      window.addEventListener("resize", finish);
      window.addEventListener("scroll", finish, { passive: true });
      return () => {
        window.removeEventListener("resize", finish);
        window.removeEventListener("scroll", finish);
      };
    });
    return () => {
      ctx.revert();
      notify("done");
    };
  }, [location.pathname]);

  return (
    <>
      {/* ========================================
          HEADER
      ======================================== */}

      <header
        dir={isRtl ? "rtl" : "ltr"}
        className={`fixed inset-x-0 top-0 z-[100]
          transition-all duration-500 ease-out
          motion-reduce:transition-none
          ${
            isMenuOpen
              ? "bg-transparent py-4 md:py-6"
              : scrolled
                ? "border-b border-[#ECE5D5]/10 bg-[#19152E]/60 py-2 backdrop-blur-xl md:py-3"
                : "bg-transparent py-4 md:py-7"
          }
        `}
      >
        <div className="relative mx-4 flex items-center justify-between px-2 py-3 md:mx-8 md:px-7">

          {/* Hamburger / Close Button */}

          <button
            ref={menuButtonRef}
            data-viola-header-control
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={
              isMenuOpen
                ? t("nav.closeMenu", "Close menu")
                : t("nav.openMenu", "Open menu")
            }
            aria-expanded={isMenuOpen}
            aria-controls="fullscreen-navigation"
            className="group relative z-10 flex h-10 w-10
              items-center justify-center
              text-[#ECE5D5] transition-colors duration-300
              hover:text-[#DEB479]
              focus-visible:outline focus-visible:outline-1
              focus-visible:outline-[#DEB479]"
          >
            <div className="relative flex h-6 w-6 flex-col items-center justify-center gap-[5px]">

              <span
                className={`block h-[1.5px] w-6
                  bg-current transition-all duration-300
                  motion-reduce:transition-none
                  ${
                    isMenuOpen
                      ? "translate-y-[6.5px] rotate-45"
                      : "group-hover:w-4"
                  }
                `}
              />

              <span
                className={`block h-[1.5px] w-6
                  bg-current transition-all duration-300
                  motion-reduce:transition-none
                  ${
                    isMenuOpen
                      ? "scale-x-0 opacity-0"
                      : "group-hover:w-5"
                  }
                `}
              />

              <span
                className={`block h-[1.5px] w-6
                  bg-current transition-all duration-300
                  motion-reduce:transition-none
                  ${
                    isMenuOpen
                      ? "-translate-y-[6.5px] -rotate-45"
                      : "group-hover:w-4"
                  }
                `}
              />

            </div>
          </button>

          {/* Center Logo */}

          <Link
            to="/"
            onClick={handleLinkClick}
            tabIndex={isMenuOpen ? -1 : undefined}
            aria-label="Martini Viola - Home"
            className="absolute left-1/2 top-1/2
              flex -translate-x-1/2 -translate-y-1/2
              items-center justify-center"
          >
            <div
              className={`flex w-[140px] items-center
                justify-center overflow-visible
                transition-all duration-500
                sm:w-[220px] md:w-[260px]
                ${
                  scrolled && !isMenuOpen
                    ? "h-16 md:h-20"
                    : "h-20 md:h-24"
                }
              `}
            >
              <img
                ref={logoRef}
                src="/images/viola-2.png"
                alt="Martini Viola"
                className="h-full w-full object-contain"
                loading="eager"
              />
            </div>
          </Link>

          {/* Language & WhatsApp */}

          <div data-viola-header-control className="relative z-10 flex items-center gap-2 md:gap-4">

            {/* Language Switch */}

            <button
              type="button"
              onClick={toggleLanguage}
              tabIndex={isMenuOpen ? -1 : undefined}
              aria-label={t(
                "general.switchLanguage",
                "Switch language"
              )}
              className={`inline-flex items-center
                justify-center px-1 py-2
                text-[13px] font-semibold uppercase
                tracking-[0.2em] text-[#ECE5D5]
                transition-colors duration-300
                hover:text-[#DEB479] ${bodyFont}`}
            >
              {isRtl ? "EN" : "AR"}
            </button>

            {/* WhatsApp */}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isMenuOpen ? -1 : undefined}
              aria-label="WhatsApp"
              className="inline-flex items-center
                justify-center p-1 text-[#ECE5D5]
                transition-all duration-300
                hover:scale-110 hover:text-[#DEB479]
                motion-reduce:transform-none"
            >
              <MessageCircle
                size={27}
                strokeWidth={1.5}
              />
            </a>

          </div>
        </div>
      </header>

      {/* ========================================
          FULLSCREEN NAVIGATION
      ======================================== */}

      <div
        ref={menuRef}
        id="fullscreen-navigation"
        dir={isRtl ? "rtl" : "ltr"}
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-[90]
          overflow-y-auto bg-[#19152E]/80
          backdrop-blur-xl
          transition-all duration-500 ease-in-out
          motion-reduce:transition-none
          ${
            isMenuOpen
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          }
        `}
      >
        {/* Ambient Glow */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
            bg-[radial-gradient(circle_at_15%_20%,rgba(222,180,121,0.09),transparent_40%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
            bg-[radial-gradient(circle_at_85%_80%,rgba(222,180,121,0.06),transparent_45%)]"
        />

        {/* Navigation Links */}

        <div className="relative flex min-h-full flex-col items-center justify-center px-6 pb-12 pt-32">

          <nav
            aria-label={t("nav.navigation", "Main navigation")}
            className="flex flex-col items-center gap-5 sm:gap-7"
          >
            {allLinks.map((link, index) => (
              <NavLink
                key={link.key}
                to={link.path}
                end={link.path === "/"}
                onClick={handleLinkClick}
                tabIndex={isMenuOpen ? 0 : -1}
                style={{
                  transitionDelay: isMenuOpen
                    ? `${100 + index * 80}ms`
                    : "0ms",
                }}
                className={({ isActive }) =>
                  `group relative block text-center
                  text-4xl font-medium
                  transition-[opacity,transform,color]
                  duration-700 ease-out
                  sm:text-5xl md:text-6xl lg:text-7xl
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                  ${headingFont}
                  ${
                    isRtl
                      ? "leading-[1.5] tracking-normal"
                      : "leading-tight tracking-[0.06em]"
                  }
                  ${
                    isActive
                      ? "text-[#DEB479]"
                      : "text-[#ECE5D5] hover:text-[#DEB479]"
                  }
                  ${
                    isMenuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-12 opacity-0"
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative inline-block">

                    {link.name}

                    {/* Animated Gold Underline */}

                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-2 start-0
                        h-[1.5px] bg-[#DEB479]
                        transition-all duration-500
                        motion-reduce:transition-none
                        ${
                          isActive
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }
                      `}
                    />

                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Decorative Signature */}

          <div
            style={{
              transitionDelay: isMenuOpen
                ? `${100 + allLinks.length * 80}ms`
                : "0ms",
            }}
            className={`mt-10 flex flex-col items-center
              gap-4 transition-all duration-700
              sm:mt-14
              motion-reduce:transform-none
              motion-reduce:transition-none
              ${
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }
            `}
          >
            <div className="h-px w-16 bg-[#DEB479]/40" />

            <p
              className={`text-center uppercase
                text-[#ECE5D5]/40 ${bodyFont}
                ${
                  isRtl
                    ? "text-[18px] tracking-normal"
                    : "text-[10px] tracking-[0.3em]"
                }
              `}
            >
              MARTINI VIOLA —{" "}
              {t("nav.studio", "SOUND STUDIO")}
            </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Header;
