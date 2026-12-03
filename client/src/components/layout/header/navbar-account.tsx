import { getCurrentUser } from "@/src/lib/session";
import Link from "next/link";
import { BellButton } from "../../ui/bellButton";
import { AvatarMenu } from "../../avatarMenu";

export async function NavbarAccount() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <>
        <Link
          href="/login"
          className="px-4 py-1.5 rounded-full border-[1.5px] border-gray-800 text-[14px] font-semibold text-gray-900 no-underline hover:bg-gray-50 transition-colors"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="px-4 py-1.5 rounded-full bg-gray-900 text-[14px] font-semibold text-white no-underline hover:bg-gray-700 transition-colors"
        >
          Sign up
        </Link>
      </>
    )
  }

  return (
    <div className="gap-3 flex items-center shrink-0">
      <BellButton />
      <AvatarMenu name={user.name} email={user.email} role={user.role} />
    </div>
  )
}

export function NavbarAccountSkeleton() {
  return <div aria-hidden className="h-8 w-28 rounded-full bg-gray-100 animate-pulse" />;
}