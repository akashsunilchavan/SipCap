// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      welcome: "Welcome to RBK GFS",
      about: "About Us",
      contact: "Contact Us",
    },
  },
  fr: {
    translation: {
      welcome: "Bienvenue chez RBK GFS",
      about: "À propos de nous",
      contact: "Contactez-nous",
    },
  },
  de: {
    translation: {
      welcome: "Willkommen bei RBK GFS",
      about: "Über uns",
      contact: "Kontaktieren Sie uns",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
