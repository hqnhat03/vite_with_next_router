import { STORAGE_VAR } from "@/constants";
import { setAccessToken } from "@/utils/storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type UserState = {
  first_name: string;
  last_name: string;
  email: string;
  address?: string | null;
  tel?: string | null;
  birth_date?: string | null;
  gender?: number | null;
  avatar_url?: string | null;
  type?: number | null;
  school_name?: string | null;
  grade_level?: number | null;
  department?: string | null;
  position?: string | null;
  role_id?: string;
  role_name?: string;
  student_id?: number;
  access_token?: string;
};

type Actions = {
  setUser: (value: Partial<UserState>) => void;
  setEmail: (value: string) => void;
  setStudentId: (value: number) => void;
  setAccessToken: (value: string) => void;
  clearUser: () => void;
};

export const useUserStore = create<
  UserState & Actions,
  [["zustand/persist", unknown]]
>(
  persist(
    (set) => ({
      first_name: "",
      last_name: "",
      email: "",
      access_token: "",
      setUser(value) {
        set((state) => ({
          ...state,
          ...value,
        }));
      },
      setStudentId(value: number) {
        set((state) => ({
          ...state,
          student_id: value,
        }));
      },
      setEmail(value: string) {
        set((state) => ({
          ...state,
          email: value,
        }));
      },
      setAccessToken(value: string) {
        setAccessToken(value);
        set((state) => ({
          ...state,
          access_token: value,
        }));
      },
      clearUser() {
        set({
          first_name: "",
          last_name: "",
          email: "",
          address: "",
          tel: "",
          birth_date: "",
          gender: undefined,
          avatar_url: "",
          type: undefined,
          school_name: "",
          grade_level: undefined,
          department: "",
          position: "",
          role_id: "",
          role_name: "",
          student_id: undefined,
          access_token: "",
        });
        setAccessToken("");
      },
    }),
    { name: STORAGE_VAR.USER, storage: createJSONStorage(() => localStorage) }
  )
);
