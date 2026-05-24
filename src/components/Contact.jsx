
import React from "react";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");

  const headingFont = isRtl ? "font-Camel" : "font-Hind_Guntur";
  const bodyFont = isRtl ? "font-adobe_arabic" : "font-Imprima";

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("/images/13.png")',
        }}
      />

      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#DEB479]/20 via-black/40 to-[#0b0a09]/80" />

      <div className="relative mx-auto max-w-[1350px] px-6 py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          
          {/* Left Column */}
          <div className="border border-white/10 bg-white/10 p-10 shadow-2xl shadow-black/20 backdrop-blur-lg text-white">
            <span className={`uppercase text-[#DEB479] block ${bodyFont} ${isRtl ? 'tracking-normal text-[23px]' : 'tracking-[0.4em] text-sm'}`}>
              {t("contact.left.pretitle", "Contact Us")}
            </span>
            
            <h2 className={`mt-6 text-[38px] font-medium text-white sm:text-[40px] ${headingFont} ${isRtl ? 'leading-[1.25]' : 'leading-tight'}`}>
              {t("contact.left.title", "Let's create something iconic together.")}
            </h2>
            
            <p className={`mt-6 max-w-xl  text-gray-200  ${bodyFont} ${isRtl ? 'leading-8 tracking-normal text-[20px]' : 'leading-7 tracking-wide text-sm sm:text-base'}`}>
              {t("contact.left.desc", "\"Reach out for premium audio production. We craft every project with cinematic depth and an elegant, refined sensibility.\"")}
            </p>

            <div className={`mt-10 space-y-6  text-gray-200  ${bodyFont} ${isRtl ? 'text-[19px]' : 'text-sm sm:text-base'} `}>
              <div>
                <p className="font-semibold text-white">{t("contact.info.locationLabel", "Location")}</p>
                <p>{t("contact.info.location", "Damascus, Syria")}</p>
              </div>
              <div>
                <p className="font-semibold text-white">{t("contact.info.emailLabel", "Email")}</p>
                <a
                  href="mailto:contact@martiniviola.com"
                  className="text-[#DEB479] hover:text-white transition-colors"
                >
                  contact@martiniviola.com
                </a>
              </div>
              <div>
                <p className="font-semibold text-white">{t("contact.info.phoneLabel", "Phone")}</p>
                <a
                  href="tel:+963950505058"
                  className="text-[#DEB479] hover:text-white transition-colors inline-block [direction:ltr]"
                >
                  +963 950 505 058
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (Form Box) */}
          <div className="border border-white/10 bg-black/50 p-10 shadow-2xl shadow-black/30 backdrop-blur-lg text-white">
            <div className="space-y-4">
              <p className={`text-sm uppercase text-[#DEB479] ${bodyFont} ${isRtl ?  'tracking-normal text-[23px]' : 'tracking-[0.4em] text-sm'}`}>
                {t("contact.right.pretitle", "Send a message")}
              </p>
              
              <h3 className={`text-[38px] font-medium sm:text-[40px] ${headingFont} ${isRtl ? 'leading-[1.25]' : 'leading-tight'}`}>
                {t("contact.right.title", "Book your next session.")}
              </h3>
              
              <p className={`text-base text-gray-300  ${bodyFont} ${isRtl ? 'leading-8 tracking-normal text-[20px]' : 'leading-7 tracking-wide text-sm sm:text-base'}`}>
                {t("contact.right.desc", "\"Share your vision, and we’ll respond within one business day with a bespoke creative strategy.\"")}
              </p>
            </div>

            <form className="mt-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className={`block text-sm text-gray-200 ${bodyFont}`}>
                  <span className={`mb-2 block text-xs uppercase text-gray-400 ${bodyFont} ${isRtl ? 'tracking-normal text-[20px]' : 'tracking-[0.35em]'}`}>
                    {t("contact.form.nameLabel", "Name")}
                  </span>
                  <input
                    type="text"
                    placeholder={t("contact.form.namePlaceholder", "Your name")}
                    className="mt-1 w-full border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition-all duration-200 focus:border-[#DEB479] focus:bg-white/10"
                  />
                </label>
                
                <label className={`block text-sm text-gray-200 ${bodyFont}`}>
                  <span className={`mb-2 block text-xs uppercase text-gray-400 ${bodyFont} ${isRtl ? 'tracking-normal text-[20px]' : 'tracking-[0.35em]'}`}>
                    {t("contact.form.emailLabel", "Email")}
                  </span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="mt-1 w-full border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition-all duration-200 focus:border-[#DEB479] focus:bg-white/10"
                  />
                </label>
              </div>

              <label className={`block text-[16px] text-gray-200 ${bodyFont}`}>
                <span className={`mb-2 block text-xs uppercase text-gray-400 ${bodyFont} ${isRtl ? 'tracking-normal text-[20px]' : 'tracking-[0.35em]'}`}>
                  {t("contact.form.messageLabel", "Message")}
                </span>
                <textarea
                  rows="5"
                  placeholder={t("contact.form.messagePlaceholder", "Tell us about your project")}
                  className="mt-1 w-full border border-white/15 bg-white/5 px-4 py-4 text-white outline-none transition-all duration-200 focus:border-[#DEB479] focus:bg-white/10"
                />
              </label>

              <button
                type="submit"
                className={`inline-flex items-center justify-center bg-[#DEB479] px-8 py-3  font-semibold uppercase text-black transition-all duration-300 hover:bg-[#f1c777] ${bodyFont} ${isRtl ? 'tracking-normal text-[17px]' : 'tracking-[0.25em] text-sm'}`}
              >
                {t("contact.form.submitBtn", "Send request")}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}