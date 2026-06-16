import { STORAGE_VAR } from "@/constants";

export const getAccessToken = () => {
  return localStorage.getItem(STORAGE_VAR.USER_TOKEN);
};

export const setAccessToken = (token: string) => {
  localStorage.setItem(STORAGE_VAR.USER_TOKEN, token);
};

export const getUserEmail = () => {
  return localStorage.getItem(STORAGE_VAR.USER_EMAIL);
};

export const setUserEmail = (email: string) => {
  localStorage.setItem(STORAGE_VAR.USER_EMAIL, email);
};
