import { useEffect, useState } from "react";

export function letterSectionId(letter: string): string {
  return `brands-${letter}`;
}

export function useActiveLetter(letters: readonly string[]) {
  const [active, setActive] = useState(letters[0] ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entires) => {
        for (const entry of entires) {
          const letter = entry.target.getAttribute("data-letter");
          if (entry.isIntersecting && letter) setActive(letter);
        }
      },
      { rootMargin: "-15% 0px -75% 0px" }
    );
    for (const letter of letters) {
      const element = document.getElementById(letterSectionId(letter));
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [letters]);
  return [active, setActive] as const;
}