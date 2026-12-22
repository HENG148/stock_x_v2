export function ShipBadge() {
  return (
    <div className="mb-5 flex items-center gap-1.5 text-xs">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#08a05c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
      <span className="font-bold text-gray-800">Xpress Ship available.</span>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2">
        <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0" />
        <path d="M12 8v4l3 3" />
      </svg>
    </div>
  );
}