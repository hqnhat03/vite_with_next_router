import Cookies from "js-cookie";

export const LANGUAGE_COOKIE_KEY = "horizon-study-lang";

export type AppLanguage = "en" | "ja" | "vi";

const DEFAULT_LANGUAGE: AppLanguage = "vi";

export const normalizeLanguage = (language?: string | null): AppLanguage => {
  switch (language) {
    case "en":
    case "ja":
    case "vi":
      return language;
    case "jp":
      return "ja";
    default:
      return DEFAULT_LANGUAGE;
  }
};

export const getStoredLanguage = (): AppLanguage => {
  return normalizeLanguage(Cookies.get(LANGUAGE_COOKIE_KEY));
};

export const setStoredLanguage = (language: string) => {
  Cookies.set(LANGUAGE_COOKIE_KEY, normalizeLanguage(language), { expires: 7 });
};

export const getLanguageDisplay = (language?: string | null) => {
  switch (normalizeLanguage(language)) {
    case "en":
      return "EN";
    case "ja":
      return "JA";
    case "vi":
    default:
      return "VI";
  }
};

export const getLanguageFlagCode = (language?: string | null) => {
  const normalizedLanguage = normalizeLanguage(language);
  return normalizedLanguage === "ja" ? "jp" : normalizedLanguage;
};
