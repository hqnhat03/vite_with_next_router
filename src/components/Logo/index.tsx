import { Link } from "react-router";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const Logo: React.FC<LogoProps> = ({ size = "md", className = "" }) => {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  return (
    <Link
      to={"/"}
      className={`flex items-center justify-center ${className}`}
      tabIndex={0}
      aria-label="Go to homepage"
    >
      <img
        src="/assets/logo.svg"
        alt="Horizon Study Logo"
        className={sizeClasses[size]}
      />
    </Link>
  );
};

export default Logo;
