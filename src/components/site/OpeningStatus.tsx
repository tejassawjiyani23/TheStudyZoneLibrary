import { useEffect, useMemo, useState } from "react";

const OPENING_MINUTES = 7 * 60 + 30;
const CLOSING_MINUTES = 22 * 60 + 30;

export function getLibraryOpeningStatus(now: Date = new Date()) {
  const minutes = now.getHours() * 60 + now.getMinutes();
  const isOpen = minutes >= OPENING_MINUTES && minutes <= CLOSING_MINUTES;

  return {
    isOpen,
    statusLabel: isOpen ? "Open now" : "Closed now",
  };
}

interface OpeningStatusProps {
  className?: string;
  openText?: string;
  closedText?: string;
}

export function OpeningStatus({
  className = "",
  openText = "Open now",
  closedText = "Closed now",
}: OpeningStatusProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const statusLabel = useMemo(() => {
    if (!now) {
      return "Checking hours...";
    }

    return getLibraryOpeningStatus(now).isOpen ? openText : closedText;
  }, [closedText, now, openText]);

  return (
    <span className={`inline-flex items-center gap-2 ${className}`.trim()}>
      <span
        className={`h-2.5 w-2.5 rounded-full ${statusLabel === openText ? "bg-green-500" : "bg-red-500"}`}
        aria-hidden="true"
      />
      <span>{statusLabel}</span>
    </span>
  );
}
