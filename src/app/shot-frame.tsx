// Sơ đồ khung hình 160×90: cỡ người theo cỡ cảnh, đường chân trời theo góc máy.
type Props = { size: string; angle: string; composition: string };

export function ShotFrame({ size, angle, composition }: Props) {
  const x = composition.includes("một phần ba") ? 53.3 : 80;
  const lowSubject = composition.includes("một phần ba dưới");

  return (
    <svg viewBox="0 0 160 90" aria-hidden="true" className="block aspect-video w-full rounded-sm border-2 border-pencil bg-wash text-pencil">
      <path d="M53.3 0V90M106.7 0V90M0 30H160M0 60H160" stroke="currentColor" strokeOpacity="0.25" fill="none" />
      {angle === "Từ trên xuống" ? (
        <TopDown x={x} size={size} />
      ) : (
        <Standing x={x} size={size} angle={angle} lowSubject={lowSubject} />
      )}
      {angle === "Qua vai" && <path d="M0 90V52q4-14 18-14t18 16q22 8 26 36z" className="text-ink" fill="currentColor" />}
    </svg>
  );
}

function Standing({ x, size, angle, lowSubject }: { x: number; size: string; angle: string; lowSubject: boolean }) {
  const full = size === "Toàn cảnh";
  const height = lowSubject ? 26 : 42;
  const feet = lowSubject ? 82 : 76;
  // [tâm đầu theo chiều dọc, bán kính đầu]
  const [headY, r] = full
    ? [feet - height * 0.85, height * 0.15]
    : size === "Trung cảnh" ? [34, 11] : size === "Cận cảnh" ? [36, 20] : [50, 70];
  // Ngang tầm mắt: chân trời đi qua mắt. Góc thấp: chân trời thấp, vẫn ở trên bàn chân.
  const horizon = angle === "Góc thấp" ? feet - 6 : angle === "Góc cao" ? 14 : headY;

  return (
    <>
      <path d={`M0 ${horizon}H160`} stroke="currentColor" strokeWidth="1.5" />
      <g transform={`translate(${x} 0)`} fill="currentColor">
        <circle cy={headY} r={r} />
        {full ? (
          <>
            <path d={`M${-height * 0.2} ${headY + height * 0.55}v${-height * 0.18}a${height * 0.2} ${height * 0.18} 0 0 1 ${height * 0.4} 0v${height * 0.18}z`} />
            <path d={`M${-height * 0.09} ${headY + height * 0.5}V${feet}M${height * 0.09} ${headY + height * 0.5}V${feet}`} stroke="currentColor" strokeWidth={height * 0.11} />
            <path d={`M${-height * 0.4} ${feet}h${height * 0.8}`} stroke="currentColor" strokeWidth="1.5" />
          </>
        ) : size === "Đặc tả" ? (
          // Đặc tả: vật tràn khung, chỉ còn một chi tiết.
          <circle cy={headY} r={r * 0.45} className="text-wash" fill="none" stroke="currentColor" strokeWidth="4" />
        ) : (
          // Thân chạm mép dưới: khung cắt ngang người.
          <path d={`M${-r * 1.8} 90V${headY + r * 2.6}a${r * 1.8} ${r * 1.5} 0 0 1 ${r * 3.6} 0V90z`} />
        )}
      </g>
    </>
  );
}

function TopDown({ x, size }: { x: number; size: string }) {
  const scale = size === "Toàn cảnh" ? 0.6 : size === "Trung cảnh" ? 1 : size === "Cận cảnh" ? 1.6 : 6;

  return (
    <>
      {/* Mặt sàn nhìn thẳng từ trên: ô vuông, không có chân trời. */}
      <path d="M17.8 0V90M35.5 0V90M71.1 0V90M88.9 0V90M124.4 0V90M142.2 0V90M0 15H160M0 45H160M0 75H160" stroke="currentColor" strokeOpacity="0.18" fill="none" />
      <g transform={`translate(${x} 45) scale(${scale})`} fill="currentColor">
        <rect x="-17" y="-7" width="34" height="14" rx="7" fillOpacity="0.55" />
        <path d="M-6 7v4M6 7v4" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle r="8" />
      </g>
    </>
  );
}
