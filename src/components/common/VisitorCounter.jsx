import { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";

const SESSION_KEY = "webhead_visit_counted_v1";

const VisitorCounter = () => {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let active = true;

    const syncVisits = async () => {
      try {
        const alreadyCounted = sessionStorage.getItem(SESSION_KEY);
        const method = alreadyCounted ? "GET" : "POST";

        const res = await fetch("/api/visits", { method });
        if (!res.ok) return;

        const data = await res.json();
        if (!active || typeof data?.count !== "number") return;

        if (!alreadyCounted) {
          sessionStorage.setItem(SESSION_KEY, "1");
        }
        setCount(data.count);
      } catch {
        // Hide quietly if offline or running Vite locally without serverless API
      }
    };

    syncVisits();
    return () => {
      active = false;
    };
  }, []);

  if (count === null) return null;

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs"
      title="Total website visitors"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <FaUsers className="text-[11px] text-[#0369A1]" />
      <span>{count.toLocaleString("en-IN")} Visitors</span>
    </div>
  );
};

export default VisitorCounter;