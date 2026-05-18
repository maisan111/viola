import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationEN from './locales/en.json';
import translationAR from './locales/ar.json';

const resources = {
  en: { translation: translationEN },
  ar: { translation: translationAR }
};

i18n
  .use(LanguageDetector) // كشف لغة المتصفح تلقائياً
  .use(initReactI18next) // ربط الحزمة بـ React
  .init({
    resources,
    fallbackLng: 'en', // اللغة الاحتياطية في حال عدم توفر الترجمة
    interpolation: {
      escapeValue: false // React يحمي بالفعل من XSS
    }
  });

// تحديث الـ dir (rtl/ltr) في علامة html عند تغيير اللغة
i18n.on('languageChanged', (lng) => {
  document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
});

// تعيين الاتجاه المبدئي عند تشغيل الموقع لأول مرة
const currentLang = i18n.language || 'en';
document.documentElement.dir = currentLang.startsWith('ar') ? 'rtl' : 'ltr';
document.documentElement.lang = currentLang;

export default i18n;