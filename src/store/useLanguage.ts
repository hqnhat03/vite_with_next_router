import { create } from "zustand";
import {
  getStoredLanguage,
  normalizeLanguage,
  setStoredLanguage,
  type AppLanguage,
} from "@/lib/language";

export const getLanguageStorage = () => {
  return getStoredLanguage();
};

const setLanguageStorage = (lang: string) => {
  setStoredLanguage(lang);
};

export type RootState = {
  lang: AppLanguage;
};

type Actions = {
  setLanguage: (lang: string) => void;
  unSetLanguage: () => void;
};

const useLanguage = create<RootState & Actions>((set) => ({
  lang: getLanguageStorage(),
  setLanguage: (lang) => {
    const normalizedLanguage = normalizeLanguage(lang);

    set(() => ({ lang: normalizedLanguage }));
    setLanguageStorage(normalizedLanguage);
  },
  unSetLanguage: () => {
    setLanguageStorage("vi");
    set(() => ({ lang: "vi" }));
  },
}));

export default useLanguage;
