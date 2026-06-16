import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTERS } from "@/constants";
import { studentApi } from "@/features/student/api";
import type { StudentDetail } from "@/features/student/student.dataHelper";
import type { ApiResponse } from "@/lib/axios";
import { useUserStore } from "@/store/useUserStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import type { TFunction } from "i18next";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router";
import { z } from "zod";
import { useLogin } from "../hook/useLogin";

const createLoginSchema = (t: TFunction) =>
  z.object({
    account: z.string().min(1, t("auth.validation.accountRequired", "Please enter your account")),
    password: z.string().min(6, t("auth.validation.passwordMin", "Password must be at least 6 characters")),
  });

type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { mutate: login, isPending } = useLogin();
  const { setUser } = useUserStore();
  const loginSchema = createLoginSchema(t);

  const getDirectToPath = () => {
    const searchParams = new URLSearchParams(location.search);
    const directTo = searchParams.get("direct-to");

    if (directTo && directTo.startsWith("/") && !directTo.startsWith("//")) {
      return directTo;
    }

    return ROUTERS.HOME;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      account: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    login(data, {
      onSuccess: async () => {
        await queryClient.prefetchQuery({
          queryKey: ['student-detail'],
          queryFn: () => studentApi.getStudentDetail(),
        });
        const cached = queryClient.getQueryData<ApiResponse<StudentDetail>>(['student-detail']);
        if (cached?.data) {
          setUser(cached.data);
        }
        navigate(getDirectToPath(), { replace: true });
      },
    });
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-background text-foreground md:flex-row">
      {/* Left side - Illustration */}
      <div className="hidden flex-1 min-h-0 items-center justify-center bg-sky-50 dark:bg-slate-900 p-8 md:flex">
        <img
          src="/assets/auth/login_illustration.webp"
          alt={t("auth.login.illustrationAlt", "Login illustration")}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Right side - Login Form */}
      <div className="flex flex-1 min-h-0 items-center justify-center overflow-y-auto p-6 md:p-12">
        <div className="w-full max-w-md space-y-5">
          <div className="text-left">
            <h1 className="text-4xl font-semibold text-foreground">
              {t("auth.login.title", "Login")}
            </h1>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Field orientation="vertical">
              <FieldLabel htmlFor="account">{t("auth.login.accountLabel", "Account")}</FieldLabel>
              <FieldContent>
                <Input
                  id="account"
                  type="text"
                  placeholder={t("auth.login.accountPlaceholder", "Enter your account")}
                  autoCapitalize="none"
                  autoComplete="username"
                  autoCorrect="off"
                  disabled={isPending}
                  {...register("account")}
                />
              </FieldContent>
              {errors.account?.message && (
                <FieldError>{errors.account.message}</FieldError>
              )}
            </Field>

            <Field orientation="vertical">
              <FieldLabel htmlFor="password">{t("auth.login.passwordLabel", "Password")}</FieldLabel>
              <FieldContent>
                <Input
                  id="password"
                  type="password"
                  placeholder={t("auth.login.passwordPlaceholder", "Enter your password")}
                  autoComplete="current-password"
                  disabled={isPending}
                  {...register("password")}
                />
              </FieldContent>
              {errors.password?.message && (
                <FieldError>{errors.password.message}</FieldError>
              )}
            </Field>

            <div className="w-full">
              <Link
                to={ROUTERS.FORGOT_PASSWORD}
                className="cursor-pointer text-sm text-primary hover:underline"
                tabIndex={0}
              >
                {t("auth.login.forgotPassword", "Forgot password?")}
              </Link>
            </div>

            <Button
              type="submit"
              className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
              disabled={isPending}
            >
              {isPending
                ? t("auth.login.submitting", "Logging in...")
                : t("auth.login.submit", "Login")}
            </Button>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">
                {t("auth.login.noAccount", "Don't have an account?")}{" "}
              </span>
              <Link
                to={ROUTERS.SIGNUP}
                className="cursor-pointer font-medium text-primary hover:underline"
                tabIndex={0}
              >
                {t("auth.login.signupLink", "Sign up now")}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
