"use client"

import { useRouter } from "next/navigation";
import { useSession } from "../../auth/hooks/useSession";
import { useWatchlist } from "../hooks/useWatchlist";
import { useAddToWatchlist } from "../hooks/useAddToWatchlist";
import { useRemoveFromWatchlist } from "../hooks/useRemoveWatchlist";

interface WatchButtonProps {
  productId: string;
}

export function WatchButton({ productId }: WatchButtonProps) {
  const router = useRouter();
  const { isLoggedIn } = useSession();
  const { data: watchedIds = [] } = useWatchlist();
  const add = useAddToWatchlist();
  const remove = useRemoveFromWatchlist();

  const watched = watchedIds.includes(productId);
  const busy = add.isPending || remove.isPending;
  const color = watched ? "#e11d48" : "currentColor";

  function toggle() {
    if (!isLoggedIn) return router.push("/login");
    if (watched) remove.mutate(productId);
    else add.mutate(productId);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-pressed={watched}
      aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white/90 hover:bg-white disabled:opacity-60"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={watched ? color : "none"}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    </button>
  );
}