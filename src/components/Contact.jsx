import React from "react";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const { t, i18n } = useTranslation();

  const isRtl = i18n.language.startsWith("ar");

  const headingFont = isRtl ? "font-Camel" : "font-Hind_Guntur";

  const bodyFont = isRtl ? "font-adobe_arabic" : "font-Imprima";

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Damascus%2C%20Syria";

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=Damascus%2C%20Syria&hl=en&z=13&output=embed";

  const contactItems = [
    {
      icon: Mail,
      label: t("contact.info.emailLabel", "Email"),
      value: "contact@martiniviola.com",
      href: "mailto:contact@martiniviola.com",
      external: false,
      direction: "ltr",
    },
    {
      icon: Phone,
      label: t("contact.info.phoneLabel", "Phone"),
      value: "+963 940 014 001",
      href: "tel:+963940014001",
      external: false,
      direction: "ltr",
    },
    {
      icon: MapPin,
      label: t("contact.info.locationLabel", "Location"),
      value: t("contact.info.location", "Damascus, Syria"),
      href: mapUrl,
      external: true,
      direction: isRtl ? "rtl" : "ltr",
    },
  ];

  return (
    <section
      id="contact"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#19152E]"
    >
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-drift bg-[radial-gradient(circle_at_95%_80%,rgba(222,180,121,0.22),transparent_70%)] bg-[length:160%_160%] opacity-60 motion-reduce:animate-none"
      />

      {/* Section Heading */}
      <div className="relative px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl text-center">
          {/* Pretitle */}
          <span
            className={`block uppercase text-[#DEB479] ${bodyFont} ${
              isRtl ? "text-[23px] tracking-normal" : "text-xs tracking-[0.4em]"
            }`}
          >
            {t("contact.left.pretitle", "Contact Us")}
          </span>

          {/* Main Title */}
          <h2
            className={`mx-auto mt-5 max-w-4xl text-4xl font-medium text-[#ECE5D5] md:text-5xl ${headingFont} ${
              isRtl ? "leading-[1.6]" : "leading-[1.3]"
            }`}
          >
            {t("contact.left.title", "Let's create something iconic together.")}
          </h2>

          {/* Description */}
          <p
            className={`mx-auto mt-6 max-w-3xl text-[#ECE5D5]/75 ${bodyFont} ${
              isRtl
                ? "text-[22px] leading-9 tracking-normal"
                : "text-[17px] leading-relaxed tracking-wide"
            }`}
          >
            {t(
              "contact.left.desc",
              "Reach out for premium audio production. We craft every project with cinematic depth and an elegant, refined sensibility.",
            )}
          </p>
        </div>
      </div>

      {/* Map Section */}
      <div className="relative w-full">
        {/* Google Maps */}
        <div className="h-[640px] w-full md:h-[640px]">
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t(
              "contact.info.locationLabel",
              "Location",
            )} - Google Maps`}
            className="block h-full w-full"
          >
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              tabIndex={-1}
              referrerPolicy="no-referrer-when-downgrade"
              title="Martini Viola Studio Location"
              className="pointer-events-none h-full w-full border-0 grayscale-[30%] contrast-110"
            />
          </a>
        </div>

        {/* Map Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19152E]/90 via-[#19152E]/20 to-transparent"
        />

        {/* Floating Contact Card */}
        <div
          className={`absolute inset-x-4 bottom-8 z-20 sm:inset-x-8 md:inset-x-auto md:bottom-auto md:top-1/2 md:w-[420px] md:-translate-y-1/2 ${
            isRtl ? "md:left-8 lg:left-16" : "md:right-8 lg:right-16"
          }`}
        >
          <div className="border border-[#DEB479]/15 bg-[#19152E]/85 p-7 shadow-2xl shadow-black/30 backdrop-blur-md md:p-10">
            {/* Card Title */}
            <h3
              className={`text-2xl font-medium text-[#ECE5D5] md:text-3xl ${headingFont}`}
            >
              {t("contact.left.pretitle", "Contact Us")}
            </h3>

            {/* Gold Divider */}
            <div className="mt-4 h-px w-10 bg-[#DEB479]" />

            {/* Contact Information */}
            <div className="mt-8 space-y-7">
              {contactItems.map(
                ({ icon: Icon, label, value, href, external, direction }) => (
                  <div key={label} className="group flex items-start gap-4">
                    {/* Circular Icon */}
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={label}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DEB479] text-[#19152E] transition-all duration-300 hover:scale-105 hover:bg-[#ECE5D5]"
                    >
                      <Icon size={17} strokeWidth={1.5} />
                    </a>

                    {/* Label & Value */}
                    <div className="min-w-0">
                      <p
                        className={`uppercase text-[#DEB479]/80 ${bodyFont} ${
                          isRtl
                            ? "text-[18px] tracking-normal"
                            : "text-[11px] tracking-[0.25em]"
                        }`}
                      >
                        {label}
                      </p>

                      <a
                        href={href}
                        dir={direction}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className={`mt-1 inline-block max-w-full break-words text-[#ECE5D5] transition-colors duration-300 hover:text-[#DEB479] ${bodyFont} ${
                          isRtl
                            ? "text-[19px]"
                            : "text-sm tracking-wide md:text-base"
                        }`}
                      >
                        {value}
                      </a>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
