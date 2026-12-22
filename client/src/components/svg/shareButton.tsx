export function ShareButton() {
  return (
    <button
      type="button"
      aria-label="Share"
      className="cursor-pointer rounded-full border-none bg-transparent p-2 transition-colors hover:bg-gray-100"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <polyline points="16 6 12 2 8 6" />
        <line x1="12" y1="2" x2="12" y2="15" />
      </svg>
    </button>
  );
}