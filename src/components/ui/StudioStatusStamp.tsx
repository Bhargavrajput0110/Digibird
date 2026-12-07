"use client";

import { useEffect, useState } from "react";

export default function StudioStatusStamp({
  className = "",
}: {
  className?: string;
}) {
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-2 type-mono-small text-[#F4EFE9]/75 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#F4EFE9]/85" />
      <span>
        INDIA · {istTime ? `IST ${istTime}` : "IST"} · ACCEPTING NEW BRIEFS
      </span>
    </div>
  );
}

