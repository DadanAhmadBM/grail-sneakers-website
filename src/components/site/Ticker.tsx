const items = [
  "TRENDING", "ARENAK COURT NOIR", "DUNKARD PANDA", "HAZE × GRAIL ACID",
  "COURTSIDE RED OG", "VORTEK RUNNER FOG", "KLASSICO COURT CREAM",
  "DROP THIS FRIDAY", "RAFFLE CLOSING", "NEW ARRIVAL",
];
export function Ticker() {
  const row = [...items, ...items];
  return (
    <div className="bg-acid text-ink h-9 flex items-center overflow-hidden border-y hairline">
      <div className="ticker-track label-sm">
        {row.map((t, i) => (
          <span key={i} className="px-6 inline-flex items-center gap-6">
            <span>◆</span>
            <span>{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
