import Logo from "@/components/Logo";
import { Toaster } from "@/components/ui/sonner";
import React from "react";
import { Outlet } from "react-router";

const AuthLayout: React.FC = () => {
  return (
    <div className="flex h-screen w-full flex-col bg-background text-foreground">
      <div className="flex w-full items-center justify-center border-b border-border px-10 py-4 bg-background">
        <Logo />
      </div>
      <Outlet />
      <Toaster richColors position="bottom-right" />
    </div>
  );
};

export default AuthLayout;
