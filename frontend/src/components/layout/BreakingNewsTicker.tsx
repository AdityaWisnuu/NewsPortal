"use client";

export default function BreakingNewsTicker() {
  const newsItems = [
    "GLOBAL CYBER-SUMMIT REACHES DEADLOCK IN GENEVA",
    "NEW SATELLITE NETWORK 'STAR-LINK V4' GOES LIVE AT MIDNIGHT",
    "CRYPTO MARKETS STABILIZE AFTER QUANTUM DECRYPTION SCARE",
    "NEON SHORTAGE HITS DOWNTOWN SECTOR AFFECTING AD REVENUE",
    "WEATHER WARNING: ACID RAIN PREDICTED FOR SECTOR 7",
  ];

  return (
    <div className="bg-surface-dark border-b border-border-dark overflow-hidden py-2 relative flex items-center h-10">
      <div className="absolute left-0 top-0 bottom-0 bg-primary z-10 flex items-center px-4 font-bold text-background-dark text-xs uppercase tracking-wider">
        Breaking
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background-dark to-transparent z-10 pointer-events-none"></div>
      <div className="whitespace-nowrap overflow-hidden flex-1 ml-24">
        <div className="animate-ticker inline-block text-xs font-mono text-slate-300">
          {newsItems.map((item, index) => (
            <span key={index}>
              <span className="mx-4 text-primary">//</span> {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
