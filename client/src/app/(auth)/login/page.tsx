import { AuthLayout } from "@/src/components/layout/auth/authLayout";
import { LoginForm } from "@/src/features/auth/forms/loginForm";
import Link from "next/link";
import { Suspense } from "react";

export const metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <AuthLayout
      title="Login"
      footer={
        <>
          Dun't have an account yet?{" "}
          <Link href="/register" className="font-medium text-black hover:underline">
            Register
          </Link>
        </>
      }
    >
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthLayout>
  )
}