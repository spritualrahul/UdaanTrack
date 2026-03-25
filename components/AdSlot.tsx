"use client";

export default function AdSlot({
  id,
  className = "",
  size = "banner",
}: {
  id: string;
  className?: string;
  size?: "banner" | "rect";
}) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
  const isBanner = size === "banner";

  return (
    <div className={`flex justify-center my-8 ${className}`}>
      <div
        className={`relative ${
          isBanner ? "w-full max-w-[728px]" : "w-full max-w-[300px]"
        }`}
        style={{ minHeight: isBanner ? 90 : 250 }}
      >
        <p className="font-poppins text-[10px] text-text-light text-center mb-1">
          Sponsored
        </p>
        {adsenseId ? (
          <ins
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client={adsenseId}
            data-ad-slot={id}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        ) : (
          <div
            className={`flex items-center justify-center rounded-card ${
              isBanner ? "h-[90px]" : "h-[250px]"
            } border-2 border-dashed border-peacock-light bg-white/50`}
          >
            <span className="font-poppins text-xs text-text-light">
              Advertisement
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
