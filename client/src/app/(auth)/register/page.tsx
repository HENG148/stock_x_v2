import { AuthLayout } from '@/src/components/layout/auth/authLayout';
import { RegisterForm } from '@/src/features/auth/forms/registerForm';
import Link from 'next/link';
import React, { Suspense } from 'react'

export const metadata = { title: "Create account" };

export default function Register() {
  return (
    <AuthLayout
      title='Create account'
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className='font-medium text-black hover:underline'>
            Login
          </Link>
        </>
      }
    >
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthLayout>
  )
}
