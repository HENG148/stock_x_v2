interface InfoTooltipProps {
  text: string;
}

export function InfoTooltip({ text }: InfoTooltipProps) {
  return (
    <div className="relative">
      <button
        type="button"
        aria-label={text}
        className="peer flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-transparent text-[11px] font-bold text-gray-400 transition-colors hover:border-gray-500 hover:text-gray-600"
      >
        ?
      </button>
      <div
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-60 -translate-x-1/2 opacity-0 transition-opacity duration-200 peer-hover:visible peer-hover:opacity-100 peer-focus-visible:visible peer-focus-visible:opacity-100"
      >
        <div className="rounded-lg bg-gray-900 px-4 py-2.5 text-center text-[13px] font-medium leading-snug text-white shadow-lg">
          {text}
        </div>
        <div className="flex justify-center">
          <div className="h-0 w-0 border-x-[6px] border-t-[6px] border-x-transparent border-t-gray-900" />
        </div>
      </div>
    </div>
  );
}