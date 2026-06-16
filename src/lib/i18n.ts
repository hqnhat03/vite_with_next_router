import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import các tệp ngôn ngữ
import { getStoredLanguage } from "@/lib/language";
import enTranslation from "../locales/en.json";
import jpTranslation from "../locales/jp.json";
import viTranslation from "../locales/vi.json";

// Khai báo cấu hình i18next
i18n
  .use(initReactI18next) // Kết nối i18next với React
  .init({
    resources: {
      en: {
        translation: enTranslation, // Ngôn ngữ tiếng Anh
      },
      ja: {
        translation: jpTranslation, // Ngôn ngữ tiếng Nhật
      },
      vi: {
        translation: viTranslation, // Ngôn ngữ tiếng Việt
      },
    },
    lng: getStoredLanguage(), // Ngôn ngữ mặc định
    fallbackLng: "vi", // Ngôn ngữ dự phòng nếu không tìm thấy bản dịch
    interpolation: {
      escapeValue: false, // React đã tự escape giá trị
    },
    // Đảm bảo TypeScript nhận diện đúng các kiểu dữ liệu của các bản dịch
    ns: ["translation"],
    defaultNS: "translation",
  });

export default i18n;
