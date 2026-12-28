interface UnavailablePanelProps {
  title: string;
  reason: string | undefined;
  isLoading: boolean;
  isError: boolean;
}

export function UnavailablePanel({ title, reason, isLoading, isError }: UnavailablePanelProps) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
      <p className="mt-2 text-sm text-gray-500">
        {isLoading ? "Loading…" : isError ? "Couldn't load this section." : reason}
      </p>
    </section>
  );
}