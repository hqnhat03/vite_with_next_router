import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTERS } from "@/constants";
import { zodResolver } from "@hookform/resolvers/zod";
import type { TFunction } from "i18next";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";
import { useRegister } from "../hook/useRegister";

const createSignupSchema = (t: TFunction) =>
  z
    .object({
      first_name: z.string().trim().min(1, t("auth.validation.firstNameRequired", "Please enter your first name")),
      last_name: z.string().trim().min(1, t("auth.validation.lastNameRequired", "Please enter your last name")),
      email: z.email(t("auth.validation.invalidEmail", "Invalid email address")),
      password: z.string().min(8, t("auth.validation.signupPasswordMin", "Password must be at least 8 characters")),
      password_confirmation: z
        .string()
        .min(1, t("auth.validation.passwordConfirmationRequired", "Please confirm your password")),
    })
    .refine((data) => data.password === data.password_confirmation, {
      path: ["password_confirmation"],
      message: t("auth.validation.passwordConfirmationMismatch", "Password confirmation does not match"),
    });

type SignupFormValues = z.infer<ReturnType<typeof createSignupSchema>>;

type BackendFieldErrors = Partial<Record<keyof SignupFormValues, string | string[]>>;
type MutationErrorWithFields = {
  message?: string;
  errors?: BackendFieldErrors | string;
};

const getFieldErrorMessage = (
  errors: BackendFieldErrors | undefined,
  field: keyof SignupFormValues
) => {
  const value = errors?.[field];

  if (Array.isArray(value)) {
    return value[0];
  }

  return typeof value === "string" ? value : undefined;
};

export default function SignupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { mutate: registerAccount, isPending } = useRegister();
  const signupSchema = createSignupSchema(t);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
  });

  const onSubmit = (data: SignupFormValues) => {
    clearErrors();

    registerAccount(data, {
      onSuccess: () => {
        navigate(ROUTERS.LOGIN, { replace: true });
      },
      onError: (error) => {
        const normalizedError = error as MutationErrorWithFields;
        const fieldErrors = normalizedError.errors;

        const hasFieldErrors =
          fieldErrors && typeof fieldErrors === "object" && !Array.isArray(fieldErrors);

        if (hasFieldErrors) {
          const formFields: Array<keyof SignupFormValues> = [
            "first_name",
            "last_name",
            "email",
            "password",
            "password_confirmation",
          ];

          formFields.forEach((field) => {
            const message = getFieldErrorMessage(fieldErrors, field);

            if (message) {
              setError(field, { type: "server", message });
            }
          });

          return;
        }

        toast.error(
          normalizedError.message ||
            t("auth.signup.errorFallback", "Sign up failed. Please try again.")
        );
      },
    });
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-background text-foreground md:flex-row">
      <div className="hidden flex-1 min-h-0 items-center justify-center bg-sky-50 p-8 dark:bg-slate-900 md:flex">
        <img
          src="/assets/auth/login_illustration.webp"
          alt={t("auth.signup.illustrationAlt", "Signup illustration")}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="flex flex-1 min-h-0 items-center justify-center overflow-y-auto p-6 md:p-12">
        <div className="w-full max-w-md space-y-5">
          <div className="text-left">
            <h1 className="text-4xl font-semibold text-foreground">
              {t("auth.signup.title", "Sign up")}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {t(
                "auth.signup.subtitle",
                "Create a student account to start practicing."
              )}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <Field orientation="vertical">
                <FieldLabel htmlFor="last_name">
                  {t("auth.signup.lastNameLabel", "Last name")}
                </FieldLabel>
                <FieldContent>
                  <Input
                    id="last_name"
                    type="text"
                    placeholder={t("auth.signup.lastNamePlaceholder", "Enter your last name")}
                    autoComplete="family-name"
                    disabled={isPending}
                    {...register("last_name")}
                  />
                </FieldContent>
                {errors.last_name?.message && (
                  <FieldError>{errors.last_name.message}</FieldError>
                )}
              </Field>

              <Field orientation="vertical">
                <FieldLabel htmlFor="first_name">
                  {t("auth.signup.firstNameLabel", "First name")}
                </FieldLabel>
                <FieldContent>
                  <Input
                    id="first_name"
                    type="text"
                    placeholder={t("auth.signup.firstNamePlaceholder", "Enter your first name")}
                    autoComplete="given-name"
                    disabled={isPending}
                    {...register("first_name")}
                  />
                </FieldContent>
                {errors.first_name?.message && (
                  <FieldError>{errors.first_name.message}</FieldError>
                )}
              </Field>
            </div>

            <Field orientation="vertical">
              <FieldLabel htmlFor="email">{t("auth.signup.emailLabel", "Email")}</FieldLabel>
              <FieldContent>
                <Input
                  id="email"
                  type="email"
                  placeholder={t("auth.signup.emailPlaceholder", "Enter your email")}
                  autoCapitalize="none"
                  autoComplete="email"
                  autoCorrect="off"
                  disabled={isPending}
                  {...register("email")}
                />
              </FieldContent>
              {errors.email?.message && (
                <FieldError>{errors.email.message}</FieldError>
              )}
            </Field>

            <Field orientation="vertical">
              <FieldLabel htmlFor="password">
                {t("auth.signup.passwordLabel", "Password")}
              </FieldLabel>
              <FieldContent>
                <Input
                  id="password"
                  type="password"
                  placeholder={t("auth.signup.passwordPlaceholder", "Minimum 8 characters")}
                  autoComplete="new-password"
                  disabled={isPending}
                  {...register("password")}
                />
              </FieldContent>
              {errors.password?.message && (
                <FieldError>{errors.password.message}</FieldError>
              )}
            </Field>

            <Field orientation="vertical">
              <FieldLabel htmlFor="password_confirmation">
                {t("auth.signup.passwordConfirmationLabel", "Confirm password")}
              </FieldLabel>
              <FieldContent>
                <Input
                  id="password_confirmation"
                  type="password"
                  placeholder={t(
                    "auth.signup.passwordConfirmationPlaceholder",
                    "Re-enter your password"
                  )}
                  autoComplete="new-password"
                  disabled={isPending}
                  {...register("password_confirmation")}
                />
              </FieldContent>
              {errors.password_confirmation?.message && (
                <FieldError>{errors.password_confirmation.message}</FieldError>
              )}
            </Field>

            <Button
              type="submit"
              className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
              disabled={isPending}
            >
              {isPending
                ? t("auth.signup.submitting", "Signing up...")
                : t("auth.signup.submit", "Create account")}
            </Button>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">
                {t("auth.signup.hasAccount", "Already have an account?")}{" "}
              </span>
              <Link
                to={ROUTERS.LOGIN}
                className="cursor-pointer font-medium text-primary hover:underline"
                tabIndex={0}
              >
                {t("auth.signup.loginLink", "Login")}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
