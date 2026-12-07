"use client"

import { TextField, TextFieldProps } from "@/src/components/ui/textField";
import { InfoStepValues } from "../auth.types";
import { useSendCode } from "../hooks/useSendCode";
import { ChangeEvent, FormEvent, useState } from "react";
import { infoStepSchema } from "../schemas";
import { errorMessage } from "@/src/lib/api";
import { FormButton } from "@/src/components/ui/formButton";

type FieldName = keyof InfoStepValues;
type FieldConfig = Omit<TextFieldProps, "value" | "onChange" | "error"> & { name: FieldName };

const FIELDS: FieldConfig[] = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", placeholder: "Donny" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "abcdefg@gmail.com" }
];

interface InfoStepProps {
  initialValues: InfoStepValues;
  onDone: (value: InfoStepValues, resendSeconds: number) => void;
}

export function InfoStep({ initialValues, onDone }: InfoStepProps) {
  const sendCode = useSendCode();
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState<Partial<Record<FieldName, string>>>({});

  const onChange = (field: FieldName) => (e: ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setError((prev) => ({ ...prev, [field]: undefined }));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = infoStepSchema.safeParse(values);

    if (!parsed.success) {
      const { fieldErrors } = parsed.error.flatten();
      setError({ name: fieldErrors.name?.[0], email: fieldErrors.email?.[0] });
      return;
    }
    const info = parsed.data;
    sendCode.mutate(
      { email: info.email },
      { onSuccess: (result) => onDone(info, result.resendAvailableInSeconds) }
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <p className="text-sm text-gray-600">Enter your details and we’ll email you a verification code.</p>
      {sendCode.isError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {errorMessage(sendCode.error, { 429: "Please wait before requesting another code." })}
        </p>
      )}
      {FIELDS.map((field) => (
        <TextField
          key={field.name}
          {...field}
          value={values[field.name]}
          onChange={onChange(field.name)}
          error={error[field.name]}
        />
      ))}
      <FormButton type="submit" className="w-full" loading={sendCode.isPending} loadingText="Sending code...">
        Send code
      </FormButton>
    </form>
  );
}