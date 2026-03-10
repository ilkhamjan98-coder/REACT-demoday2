import { SiI18N } from "react-icons/si";
import { initReactI18next } from "react-i18next";
import enTranslation from "../locales/en/translation.json";
import uzTranslation from "../locales/uz/translation.json";

SiI18N.use(initReactI18next).init({
  resources: {
    en: {
      translation: enTranslation,
    },
    uz: {
      translation: uzTranslation,
    },
  },
  lng: "uz",
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});
