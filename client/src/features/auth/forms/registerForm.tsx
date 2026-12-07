"use client"

import { useState } from "react";
import { InfoStepValues } from "../auth.types";
import { InfoStep } from "../components/infoStep";
import { VerifyStep } from "../components/verifyStep";
import { PasswordStep } from "../components/passwordStep";

const STEPS = ["info", "verify", "password"] as const;
type Step = (typeof STEPS)[number];

export function RegisterForm(){
  const [step, setStep] = useState<Step>("info");
  const [info, setInfo] = useState<InfoStepValues>({ name: "", email: "" });
  const [cooldown, setCooldown] = useState(0);
  const [token, setToken] = useState("");

  return (
    <>
      <div>
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-wide text-gray-400">
          Step {STEPS.indexOf(step) + 1} of{ STEPS.length}
        </p>
        {step === "info" && (
          <InfoStep
            initialValues={info}
            onDone={(values, resendSeconds) => {
              setInfo(values);
              setCooldown(resendSeconds);
              setStep("verify");
            }}
          />
        )}
        {step === "verify" && (
          <VerifyStep
            email={info.email}
            initialCooldown={cooldown}
            onBack={() => setStep("info")}
            onVerified={(verificationToken) => {
              setToken(verificationToken);
              setStep("password");
            }}
          />
        )}
        {step === "password" && (
          <PasswordStep
            info={info}
            verificationToken={token}
            onRestart={() => {
              setToken("");
              setStep("info");
            }}
          />
        )}
      </div>
    </>
  )
}