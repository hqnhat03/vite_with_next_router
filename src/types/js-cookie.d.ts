declare module "js-cookie" {
  export interface CookieAttributes {
    domain?: string;
    expires?: number | Date;
    path?: string;
    sameSite?: "strict" | "lax" | "none";
    secure?: boolean;
  }

  interface CookiesStatic {
    get(name: string): string | undefined;
    set(name: string, value: string, options?: CookieAttributes): string | undefined;
    remove(name: string, options?: CookieAttributes): void;
  }

  const Cookies: CookiesStatic;

  export default Cookies;
}
