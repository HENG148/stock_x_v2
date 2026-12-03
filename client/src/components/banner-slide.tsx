import Link from "next/link";

export interface Banner {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  bg: string;
  accent: string;
}

interface BannerSlideProps {
  banner: Banner;
}

export function BannerSlide({ banner }: BannerSlideProps) {
  const { bg, accent, tag, title, subtitle, cta, href } = banner;

  return (
    <div
      className="relative h-50 w-full overflow-hidden rounded-2xl transition-colors duration-500 sm:h-60 md:h-75"
      style={{ background: bg }}
    >
      <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-10" style={{ background: accent }} />
      <div aria-hidden className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full opacity-10" style={{ background: accent }} />

      <div aria-hidden className="absolute inset-y-0 right-0 flex w-6 flex-col items-center justify-around border-l border-white/10 py-4">
        {["STOCK", "X"].map((label) => (
          <span key={label} className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20" style={{ writingMode: "vertical-rl" }}>
            {label}
          </span>
        ))}
      </div>

      <div className="absolute inset-0 z-10 flex flex-col justify-center pl-8 pr-32 md:pl-12 md:pr-48">
        <span
          className="mb-3 w-fit rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest"
          style={{ background: `${accent}22`, color: accent }}
        >
          {tag}
        </span>
        <h2 className="mb-2 whitespace-pre-line text-2xl font-black leading-tight text-white sm:text-3xl md:text-4xl">
          {title}
        </h2>
        <p className="mb-5 text-sm font-medium text-white/60 md:text-base">{subtitle}</p>
        <Link href={href} className="group inline-flex w-fit items-center gap-2 text-sm font-bold text-white no-underline">
          <span className="underline decoration-white/40 underline-offset-4 transition-all group-hover:decoration-white">
            {cta}
          </span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}