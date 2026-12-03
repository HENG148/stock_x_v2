"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ApiError } from "@/src/lib/api";
import { safeRedirectPath } from "@/src/utils/buildHref";
import { LoginInput } from "../auth.types";
import { useSession } from "../hooks/useSession";
import { useLogin } from "../hooks/useLogin";
import { loginSchema } from "../schemas";
import { TextField } from "@/src/components/ui/textField";
import { FormButton } from "@/src/components/ui/formButton";

type FieldErrors = Partial<Record<keyof LoginInput, string>>;

// ASSUMPTION: 401 = wrong credentials, 429 = rate limited, errors carry { message }
function loginErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "Can't reach the server. Check your connection and try again.";
  if (error.status === 401) return "Invalid email or password.";
  if (error.status === 429) return "Too many attempts. Please wait a moment and try again.";
  if (error.status >= 500) return "Something went wrong on our side. Please try again.";
  return error.message;
}

export function LoginForm() {
  const router = useRouter();
  const next = safeRedirectPath(useSearchParams().get("next"));
  const { isLoggedIn } = useSession();
  const login = useLogin();

  const [values, setValues] = useState<LoginInput>({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});

  // Already logged in (e.g. opened /login by hand): go where they were headed.
  useEffect(() => {
    if (isLoggedIn) router.replace(next);
  }, [isLoggedIn, next, router]);

  const onChange = (field: keyof LoginInput) => (e: ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      const { fieldErrors } = parsed.error.flatten();
      setErrors({ email: fieldErrors.email?.[0], password: fieldErrors.password?.[0] });
      return;
    }
    login.mutate(parsed.data, { onSuccess: () => router.replace(next) });
  }

  if (isLoggedIn) return null; // redirecting

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {login.isError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {loginErrorMessage(login.error)}
        </p>
      )}
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={values.email}
        onChange={onChange("email")}
        error={errors.email}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="Enter your password"
        value={values.password}
        onChange={onChange("password")}
        error={errors.password}
      />
      <FormButton type="submit" className="w-full" loading={login.isPending} loadingText="Logging in...">
        Login
      </FormButton>
    </form>
  );
}