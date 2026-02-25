interface TrustBarProps {
  trust: {
    years: string;
    locations: string;
    sourcing: string;
    athletes: string;
  };
}

const TRUST_ITEMS = [
  { icon: "◆", key: "years" as const },
  { icon: "◆", key: "locations" as const },
  { icon: "◆", key: "sourcing" as const },
  { icon: "◆", key: "athletes" as const },
];

export default function TrustBar({ trust }: TrustBarProps) {
  return (
    <div className="bg-[#0d0d0d] border-y border-white/10 py-5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between gap-6 md:gap-4">
          {TRUST_ITEMS.map(({ icon, key }) => (
            <div
              key={key}
              className="flex items-center gap-3"
            >
              <span className="text-[#c9a84c] text-[8px]">{icon}</span>
              <span className="text-gray-300 text-xs font-bold tracking-[0.15em] uppercase">
                {trust[key]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
