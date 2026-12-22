interface AlphabetNavProps {
  letters: readonly string[];
  active: string;
  available: ReadonlySet<string>;
  onSelect: (letter: string) => void;
}

export function AlphabetNav({ letters, active, available, onSelect }: AlphabetNavProps) {
  return (
    <nav
      aria-label="Brands A to Z"
      className="sticky top-0 z-10 flex gap-1 overflow-x-auto bg-white py-2 md:top-24 md:grid md:h-fit md:w-30 md:shrink-0 md:grid-cols-3 md:overflow-visible md:py-0"
    >
      {letters.map((letter) => {
        const enabled = available.has(letter);
        const tone =
          letter === active
            ? "bg-gray-900 text-white"
            : enabled
              ? "text-gray-700 hover:bg-gray-100"
              : "cursor-default text-gray-300";
        return (
          <button
            key={letter}
            type="button"
            disabled={!enabled}
            aria-current={letter === active ? "true" : undefined}
            onClick={() => onSelect(letter)}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${tone}`}
          >
            {letter}
          </button>
        );
      })}
    </nav>
  );
}