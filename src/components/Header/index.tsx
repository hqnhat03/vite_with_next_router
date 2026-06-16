import {
  getLanguageDisplay,
  getLanguageFlagCode,
  normalizeLanguage,
  type AppLanguage,
} from "@/lib/language";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTERS } from "@/constants";
import { cn } from "@/lib/utils";
import useLanguage from "@/store/useLanguage";
import { useUserStore } from "@/store/useUserStore";
import { FileText, LogOut, Moon, Sun, User } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../ui/button";

// Helper để render Nav Link Desktop
const NavLink = ({ to, label }: { to: string, label: string }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <div className="relative group flex items-center h-full">
      <Link
        to={to}
        className={cn(
          "hidden md:flex items-center text-sm font-semibold transition-all duration-300 ease-out py-2",
          isActive 
            ? "text-white" 
            : "text-white/70 hover:text-white"
        )}
      >
        {label}
      </Link>
      {/* Animated underline */}
      <div 
        className={cn(
          "absolute bottom-0 left-0 h-0.5 bg-white transition-all duration-300 ease-out rounded-t-full hidden md:block",
          isActive ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
        )} 
      />
    </div>
  );
};

const Header = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { lang, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  
  // Xử lý hiệu ứng scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { first_name, last_name, email, avatar_url, access_token, clearUser } = useUserStore();
  const isLoggedIn = !!access_token;

  const handleChangeLangue = (newLang: AppLanguage) => {
    const normalizedLanguage = normalizeLanguage(newLang);
    i18n.changeLanguage(normalizedLanguage);
    setLanguage(normalizedLanguage);
  };

  const handleLogout = () => {
    clearUser();
    toast.success(t("success.logoutSuccess", "Đăng xuất thành công"));
    navigate(ROUTERS.LOGIN);
  };

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b",
        scrolled 
          ? "bg-primary/95 backdrop-blur-md shadow-sm border-primary" 
          : "bg-primary border-transparent",
        "text-white"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* LOGO */}
        <div className="flex-shrink-0 flex items-center">
          <Link to={ROUTERS.HOME} className="flex items-center gap-2 group">
            <img 
              src="/assets/logo-name-2.svg" 
              alt="GoLine Logo" 
              className="h-9 md:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </Link>
        </div>

        {/* NAVIGATION */}
        <div className="hidden md:flex flex-1 justify-center">
          <nav>
            <ul className="flex items-center gap-8">
              <li>
                <NavLink to={ROUTERS.HOME} label={t("header.home")} />
              </li>
              <li>
                <NavLink to={ROUTERS.MOCK_TESTS} label={t("header.mockTest")} />
              </li>
            </ul>
          </nav>
        </div>

        {/* BUTTON ACTION */}
        <div className="flex items-center gap-2 md:gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")} 
            className="text-white hover:text-white hover:bg-white/20"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-white hover:text-white hover:bg-white/20 gap-2">
                <img 
                  src={`/app/images/front/flag-${getLanguageFlagCode(lang)}.svg`} 
                  alt={getLanguageDisplay(lang)} 
                  className="w-5 h-auto rounded-[2px]" 
                />
                <span className="font-medium">{getLanguageDisplay(lang)}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem 
                onClick={() => handleChangeLangue("vi")} 
                className={cn("cursor-pointer flex items-center gap-2", lang === "vi" && "bg-accent text-accent-foreground font-medium")}
              >
                <img src="/app/images/front/flag-vi.svg" alt="Vietnam" className="w-5 h-auto rounded-[2px]" />
                <span>Tiếng Việt (VI)</span>
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleChangeLangue("en")} 
                className={cn("cursor-pointer flex items-center gap-2", lang === "en" && "bg-accent text-accent-foreground font-medium")}
              >
                <img src="/app/images/front/flag-en.svg" alt="English" className="w-5 h-auto rounded-[2px]" />
                <span>English (EN)</span>
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleChangeLangue("ja")} 
                className={cn("cursor-pointer flex items-center gap-2", lang === "ja" && "bg-accent text-accent-foreground font-medium")}
              >
                <img src="/app/images/front/flag-jp.svg" alt="Japan" className="w-5 h-auto rounded-[2px]" />
                <span>日本語 (JA)</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="hidden md:flex items-center gap-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50">
                  {avatar_url ? (
                    <img
                      src={avatar_url}
                      alt={first_name}
                      className="w-9 h-9 rounded-full object-cover border-2 border-white/40 hover:border-white transition-all"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 border-2 border-white/40 hover:border-white flex items-center justify-center transition-all">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <span className="text-sm font-medium text-white">
                    {first_name || last_name ? `${first_name} ${last_name}`.trim() : email}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold truncate">{`${first_name} ${last_name}`.trim() || email}</p>
                  <p className="text-xs text-muted-foreground truncate">{email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => navigate(ROUTERS.ATTEMPTS)}
                  className="cursor-pointer gap-2"
                >
                  <FileText className="w-4 h-4" />
                  {t("header.attempts", "Lịch sử làm bài")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-destructive focus:text-destructive gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  {t("header.logout", "Đăng xuất")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              onClick={() => navigate(ROUTERS.LOGIN)}
              variant="outline"
              size="sm"
              className="hidden md:flex bg-white text-primary hover:bg-white/90 hover:text-primary dark:border-primary dark:hover:text-white"
            >
              {t("header.login")}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
