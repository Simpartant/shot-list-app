// Sơ đồ khung hình: cỡ người theo cỡ cảnh, đường chân trời theo góc máy.
const SCALE: Record<string, number> = { "Toàn cảnh": 0.55, "Trung cảnh": 1.15, "Cận cảnh": 2, "Đặc tả": 3.6 };
const HORIZON: Record<string, number> = { "Góc thấp": 66, "Góc cao": 24 };

export function ShotFrame({ size, angle }: { size: string; angle: string }) {
  const scale = SCALE[size] ?? 1;
  const topDown = angle === "Từ trên xuống";
  const horizon = HORIZON[angle] ?? 45;

  return (
    <svg viewBox="0 0 160 90" aria-hidden="true" className="block aspect-video w-full rounded-sm border-2 border-pencil bg-wash text-pencil">
      <path d="M53.3 0V90M106.7 0V90M0 30H160M0 60H160" stroke="currentColor" strokeOpacity="0.25" fill="none" />
      {topDown ? (
        <g transform={`translate(80 45) scale(${scale})`} fill="currentColor">
          <ellipse rx="15" ry="7" fillOpacity="0.45" />
          <circle r="6" />
        </g>
      ) : (
        <>
          <path d={`M0 ${horizon}H160`} stroke="currentColor" strokeWidth="1.5" />
          {/* Đầu đặt ở một phần ba trên; khung càng chặt thì thân càng ra ngoài. */}
          <g transform={`translate(80 34) scale(${scale})`} fill="currentColor">
            <circle r="7" />
            <path d="M-11 34V19a11 10 0 0 1 22 0v15z" />
          </g>
        </>
      )}
      {angle === "Qua vai" && <path d="M0 90V52q4-14 18-14t18 16q22 8 26 36z" className="text-ink" fill="currentColor" />}
    </svg>
  );
}
