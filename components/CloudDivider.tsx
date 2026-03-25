"use client";

export default function CloudDivider({
  from = "#FFFFFF",
  to = "#FFF5E6",
  flip = false,
}: {
  from?: string;
  to?: string;
  flip?: boolean;
}) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="w-full h-[60px] md:h-[80px]"
      >
        <defs>
          <linearGradient id={`cloud-grad-${from}-${to}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <path
          d="M0,60 C150,20 300,80 450,50 C600,20 750,90 900,55 C1050,20 1150,70 1200,45 L1200,120 L0,120 Z"
          fill={to}
        />
        <path
          d="M0,80 C200,40 400,95 600,65 C800,35 1000,85 1200,60 L1200,120 L0,120 Z"
          fill={to}
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
