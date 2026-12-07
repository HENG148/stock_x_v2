"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { errorMessage } from "@/src/lib/api";
import { useVerify } from "../hooks/useVerify";
import { useSendCode } from "../hooks/useSendCode";
import { useCountdown } from "../hooks/useCountdown";
import { CODE_LENGTH, codeStepSchema } from "../schemas";
import { TextField } from "@/src/components/ui/textField";
import { FormButton } from "@/src/components/ui/formButton";

interface VerifyStepProps {
  email: string;
  initialCooldown: number;
  onVerified: (verificationToken: string) => void;
  onBack: () => void;
}

export function VerifyStep({ email, initialCooldown, onVerified, onBack }: VerifyStepProps) {
  const verify = useVerify();
  const resend = useSendCode();
  const { remaining, start } = useCountdown(initialCooldown);
  const [code, setCode] = useState("");
  const [fieldError, setFieldError] = useState<string>();

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCode(e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH));
    setFieldError(undefined);
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = codeStepSchema.safeParse({ code });
    if (!parsed.success) {
      setFieldError(parsed.error.flatten().fieldErrors.code?.[0]);
      return;
    }
    verify.mutate(
      { email, code: parsed.data.code },
      { onSuccess: (result) => onVerified(result.verificationToken) },
    );
  }

  function onResend() {
    resend.mutate(
      { email },
      {
        onSuccess: (result) => {
          start(result.resendAvailableInSeconds);
          setCode("");
          verify.reset();
        },
      },
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <p className="text-sm text-gray-600">
        We sent a {CODE_LENGTH}-digit code to <span className="font-medium text-gray-900">{email}</span>.
      </p>
      {verify.isError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {errorMessage(verify.error, { 429: "Too many incorrect attempts. Request a new code." })}
        </p>
      )}
      {resend.isSuccess && !verify.isError && (
        <p role="status" className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
          A new code has been sent.
        </p>
      )}
      {resend.isError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {errorMessage(resend.error, { 429: "Please wait before requesting another code." })}
        </p>
      )}
      <TextField
        label="Verification code"
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        placeholder={"•".repeat(CODE_LENGTH)}
        maxLength={CODE_LENGTH}
        className="text-center text-lg tracking-[0.5em]"
        value={code}
        onChange={onChange}
        error={fieldError}
      />
      <FormButton type="submit" className="w-full" loading={verify.isPending} loadingText="Verifying...">
        Verify
      </FormButton>
      <div className="flex items-center justify-between text-sm">
        <button type="button" onClick={onBack} className="text-gray-500 hover:text-gray-900 hover:underline">
          Use a different email
        </button>
        <button
          type="button"
          onClick={onResend}
          disabled={remaining > 0 || resend.isPending}
          className="font-medium text-black hover:underline disabled:cursor-not-allowed disabled:text-gray-400 disabled:no-underline"
        >
          {remaining > 0 ? `Resend code in ${remaining}s` : resend.isPending ? "Sending..." : "Resend code"}
        </button>
      </div>
    </form>
  );
}