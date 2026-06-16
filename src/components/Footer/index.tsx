import { ROUTERS } from "@/constants";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-white border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        {/* Main grid: logo spans 2 cols on large screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & Description — chiếm 2 cột trên lg */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <Link to={ROUTERS.HOME} className="inline-block">
              <img
                src="/assets/logo-name-2.svg"
                alt="GoLine Logo"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className=" text-sm leading-relaxed max-w-sm">
              {t("footer.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold  uppercase tracking-wider mb-4">
              {t("footer.quickLinks")}
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link to={ROUTERS.HOME} className="  transition-colors text-sm flex items-center gap-2 group">
                  {t("header.home")}
                </Link>
              </li>
              <li>
                <Link to={ROUTERS.MOCK_TESTS} className="  transition-colors text-sm flex items-center gap-2 group">
                  {t("header.mockTest")}
                </Link>
              </li>
              <li>
                <Link to="#" className="  transition-colors text-sm flex items-center gap-2 group">
                  {t("footer.faq")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold  uppercase tracking-wider mb-4">
              {t("footer.contact")}
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="group">
                <span className=" text-sm leading-relaxed group-hover: transition-colors">
                  15 Quang Trung, P.Thạch Thắng, TP Đà Nẵng
                </span>
              </li>
              <li className="group">
                <span className=" text-sm group-hover: transition-colors">
                  +84 123 456 789
                </span>
              </li>
              <li className="group">
                <span className=" text-sm group-hover: transition-colors">
                  contact@golineglobal.vn
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-center gap-2">
          <p className="text-xs  text-center">
            {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}