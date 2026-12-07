"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { errorMessage } from "@/src/lib/api";
import { safeRedirectPath } from "@/src/utils/buildHref";
import { InfoStepValues, PasswordStepValues } from "../auth.types";
import { TextField, TextFieldProps } from "@/src/components/ui/textField";
import { PASSWORD_MIN_LENGTH, passwordStepSchema } from "../schemas";
import { useRegister } from "../hooks/useRegister";
import { FormButton } from "@/src/components/ui/formButton";

type FieldName = keyof PasswordStepValues;
type FieldConfig = Omit<TextFieldProps, "value" | "onChange" | "error"> & { name: FieldName };

const FIELDS: FieldConfig[] = [
  {
    name: "password",
    label: "Password",
    type: "password",
    autoComplete: "new-password",
    hint: `At least ${PASSWORD_MIN_LENGTH} characters`,
  },
  { name: "confirmPassword", label: "Confirm password", type: "password", autoComplete: "new-password" },
];

interface PasswordStepProps {
  info: InfoStepValues;
  verificationToken: string;
  onRestart: () => void;
}

export function PasswordStep({ info, verificationToken, onRestart }: PasswordStepProps) {
  const router = useRouter();
  const next = safeRedirectPath(useSearchParams().get("next"));
  const register = useRegister();
  const [values, setValues] = useState<PasswordStepValues>({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});

  const onChange = (field: FieldName) => (e: ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = passwordStepSchema.safeParse(values);
    if (!parsed.success) {
      const { fieldErrors } = parsed.error.flatten();
      setErrors({ password: fieldErrors.password?.[0], confirmPassword: fieldErrors.confirmPassword?.[0] });
      return;
    }
    register.mutate(
      { name: info.name, email: info.email, password: parsed.data.password, verificationToken },
      // Registering may or may not start a session: the login page handles both.
      { onSuccess: () => router.replace(`/login?registered=1&next=${encodeURIComponent(next)}`) },
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <p className="text-sm text-gray-600">Email verified. Choose a password to finish.</p>
      {register.isError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {errorMessage(register.error, { 409: "An account with this email already exists." })}
        </p>
      )}
      {FIELDS.map((field) => (
        <TextField
          key={field.name}
          {...field}
          value={values[field.name]}
          onChange={onChange(field.name)}
          error={errors[field.name]}
        />
      ))}
      <FormButton type="submit" className="w-full" loading={register.isPending} loadingText="Creating account...">
        Create account
      </FormButton>
      <button type="button" onClick={onRestart} className="block w-full text-center text-sm text-gray-500 hover:text-gray-900 hover:underline">
        Start over
      </button>
    </form>
  );
}