import { useEffect, useState } from "react";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms / 3600000) % 24);
  const m = Math.floor((ms / 60000) % 60);
  const s = Math.floor((ms / 1000) % 60);
  return { d, h, m, s };
}
const pad = (n: number) => n.toString().padStart(2, "0");

export function Countdown({ iso }: { iso: string }) {
  const target = new Date(iso).getTime();
  const [t, setT] = useState(() => diff(target));
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  return (
    <div className="font-mono text-2xl md:text-3xl tracking-tight">
      {pad(t.d)}<span className="text-mid">:</span>
      {pad(t.h)}<span className="text-mid">:</span>
      {pad(t.m)}<span className="text-mid">:</span>
      {pad(t.s)}
    </div>
  );
}
