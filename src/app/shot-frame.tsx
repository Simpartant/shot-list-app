// Hình minh họa cho từng gợi ý, khung 320×180. Vẽ đúng thứ cần quay, không phải ảnh của địa điểm.
import type { ReactNode } from "react";
import type { ShotId } from "@/lib/shots/suggestions";

const INK = "#10213f", BLUE = "#1b4fb8", RED = "#d9534f", GREEN = "#4c9a4c", DARKGREEN = "#2f6b45";
const ORANGE = "#e8872b", YELLOW = "#f2c531", BROWN = "#8a5a3b", TAN = "#c89b5b", SKIN = "#e0a981";
const SKY = "#cfe4fa", SEA = "#4d93c9", SAND = "#ecd9ac", CREAM = "#f6ead2", STONE = "#c9bfae", WHITE = "#ffffff";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Bg = ({ c }: { c: string }) => <rect width="320" height="180" fill={c} />;
const R = ({ x, y, w, h, c, r = 0, o = 1 }: { x: number; y: number; w: number; h: number; c: string; r?: number; o?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={c} opacity={o} />
);
const O = ({ x, y, r, c, o = 1 }: { x: number; y: number; r: number; c: string; o?: number }) => (
  <circle cx={x} cy={y} r={r} fill={c} opacity={o} />
);
const F = ({ d, c, o = 1 }: { d: string; c: string; o?: number }) => <path d={d} fill={c} opacity={o} />;
const S = ({ d, c, w = 3, o = 1 }: { d: string; c: string; w?: number; o?: number }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);

/** Người đứng; y là bàn chân. */
const Person = ({ x, y, s = 1, c = INK }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <circle cy="-52" r="7" />
    <path d="M-10-24v-10q0-10 10-10t10 10v10h-4V0H1v-20h-2V0h-5v-24z" />
  </g>
);

/** Đầu và vai nhìn từ sau, làm tiền cảnh. */
const Back = ({ x, c = INK }: { x: number; c?: string }) => (
  <g transform={`translate(${x} 180)`} fill={c}>
    <circle cy="-84" r="30" />
    <path d="M-62 0q4-52 40-56h44q36 4 40 56z" />
  </g>
);

const Tree = ({ x, y, s = 1, c = DARKGREEN }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-3" y="-22" width="6" height="22" fill={BROWN} />
    <circle cy="-36" r="18" fill={c} />
    <circle cx="-12" cy="-26" r="12" fill={c} />
    <circle cx="12" cy="-26" r="12" fill={c} />
  </g>
);

const Cup = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-18-30h36l-5 30h-26z" fill={WHITE} />
    <path d="M17-24q14 0 10 10t-14 8" fill="none" stroke={WHITE} strokeWidth="5" />
    <ellipse cy="-30" rx="18" ry="5" fill={BROWN} />
  </g>
);

const Sun = ({ x, y }: { x: number; y: number }) => <O x={x} y={y} r={16} c={YELLOW} />;

/** Mái đình chùa cong; y là mép mái. */
const Roof = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <F c={RED} d={`M${x - w / 2 - 14} ${y - 10}q14 12 30 10h${w - 32}q16 2 30-10q-10 16-20 20H${x - w / 2 + 6}q-10-4-20-20zM${x - w / 2 + 22} ${y}l14-22h${w - 72}l14 22z`} />
);

const Awning = ({ flip = false }: { flip?: boolean }) => (
  <g transform={flip ? "translate(320 0) scale(-1 1)" : undefined}>
    <F c={RED} d="M0 24L120 66v18L0 58z" />
    <S c={WHITE} w={9} o={0.7} d="M30 37v26M62 48v22M92 59v17" />
    <F c={BROWN} d="M0 112l124-14v40L0 180z" />
    {[[14, 112, 13], [38, 109, 12], [61, 106, 10], [82, 104, 8], [100, 102, 7], [114, 100, 5]].map(([x, y, r], i) => (
      <O key={x} x={x} y={y} r={r} c={[ORANGE, GREEN, RED, YELLOW][i % 4]} />
    ))}
  </g>
);

const Window = ({ x, y }: { x: number; y: number }) => (
  <>
    <R x={x} y={y} w={76} h={84} c={SKY} r={3} />
    <S c={WHITE} w={5} d={`M${x + 38} ${y}v84M${x} ${y + 42}h76`} />
  </>
);

/** Nhìn chéo từ trên cao: còn một dải trời, mặt đất bị ép theo chiều dọc. */
const High = ({ children }: { children: ReactNode }) => (
  <>
    <Bg c={SKY} />
    <svg x="0" y="46" width="320" height="134" viewBox="0 0 320 180" preserveAspectRatio="none">{children}</svg>
    <F c="#9db8d9" d="M0 46V34l40-8 34 14 52-18 46 20 60-16 44 12 44-10v18z" />
  </>
);

const ART: Record<ShotId, ReactNode> = {
  "cafe-1": <><Bg c={SKY} /><R x={50} y={36} w={220} h={120} c={CREAM} /><R x={50} y={36} w={220} h={28} c={BROWN} /><Cup x={160} y={60} s={0.6} /><F c={RED} d="M50 64h220l8 22H42z" /><R x={140} y={96} w={40} h={60} c={INK} r={3} /><R x={66} y={96} w={58} h={40} c={SEA} r={3} /><R x={196} y={96} w={58} h={40} c={SEA} r={3} /><R x={0} y={156} w={320} h={24} c={STONE} /><S c={INK} w={4} d="M66 148h30M81 148v20M224 148h30M239 148v20" /></>,
  "cafe-2": <><Bg c={CREAM} /><F c={TAN} d="M0 180l60-68h200l60 68z" /><Window x={36} y={20} /><R x={186} y={60} w={104} h={52} c={BROWN} /><R x={200} y={44} w={22} h={16} c={INK} /><Cup x={250} y={60} s={0.45} />{[[96, 142], [220, 156]].map(([x, y]) => <g key={x}><R x={x - 26} y={y - 4} w={52} h={7} c={BROWN} r={3} /><S c={BROWN} w={4} d={`M${x} ${y}v24`} /><Cup x={x} y={y - 4} s={0.35} /></g>)}<Person x={60} y={152} s={0.8} /><S c={INK} w={2} d="M150 0v28" /><F c={YELLOW} d="M136 44q14-26 28 0z" /></>,
  "cafe-3": <><Bg c="#3b2a22" /><R x={0} y={146} w={320} h={34} c={BROWN} /><g transform="rotate(34 92 48)"><R x={52} y={30} w={74} h={42} c={STONE} r={10} /><F c={STONE} d="M120 36l36 8-36 14z" /><S c={STONE} w={8} d="M54 36q-28 14 0 30" /></g><S c={TAN} w={7} d="M160 80q22 20 20 56" /><Cup x={182} y={166} s={2} /><S c={WHITE} o={0.5} d="M222 92q-10-14 0-28M238 98q-10-14 0-28" /></>,
  "cafe-4": <><Bg c={TAN} /><S c={BROWN} w={2} o={0.5} d="M0 45h320M0 135h320" /><O x={92} y={70} r={40} c={WHITE} /><O x={92} y={70} r={27} c={BROWN} /><S c={WHITE} w={9} d="M128 58q20 12 0 26" /><g transform="rotate(-14 178 110)"><R x={146} y={66} w={66} h={88} c={BLUE} r={4} /><S c={WHITE} w={3} d="M158 86h42M158 100h42M158 114h28" /></g><g transform="rotate(16 260 122)"><R x={240} y={82} w={42} h={80} c={INK} r={7} /><R x={244} y={90} w={34} h={62} c={SEA} /></g></>,
  "cafe-5": <><Bg c={CREAM} /><Window x={196} y={22} /><F c={YELLOW} o={0.3} d="M196 22L96 180h120l56-74z" /><R x={0} y={142} w={320} h={38} c={BROWN} /><F c={BLUE} d="M66 142q0-54 36-54t36 54z" /><O x={106} y={66} r={22} c={SKIN} /><F c={INK} d="M82 66q4-32 34-26 16 6 12 20-20-12-46 6z" /><S c={SKIN} w={10} d="M128 122l30 6" /><Cup x={172} y={142} s={0.8} /></>,

  "beach-1": <><Bg c={SKY} /><Sun x={236} y={52} /><R x={0} y={120} w={320} h={36} c={SEA} /><R x={0} y={156} w={320} h={24} c={SAND} /><S c={WHITE} d="M40 136h36M150 144h50M260 132h28" /><S c={INK} w={2} d="M70 50q8-8 16 0 8-8 16 0M112 70q6-6 12 0 6-6 12 0" /></>,
  "beach-2": <High><Bg c={SAND} /><F c={SEA} d="M0 0h320v34Q180 40 170 90t-80 90H0z" /><S c={WHITE} w={8} d="M320 34Q180 40 170 90t-80 90" /><S c={WHITE} w={3} o={0.7} d="M286 20Q154 30 144 84T60 180" /><Person x={232} y={116} s={0.4} /><Person x={252} y={124} s={0.4} c={RED} /><Tree x={292} y={170} /></High>,
  "beach-3": <><Bg c={SAND} />{range(6).map((i) => <g key={i} transform={`translate(${44 + i * 46} ${160 - i * 27 + (i % 2) * 22}) rotate(58)`}><ellipse rx="11" ry="17" fill={TAN} /><ellipse cy="4" rx="8" ry="11" fill={BROWN} opacity="0.55" />{range(4).map((t) => <circle key={t} cx={-9 + t * 6} cy={-23} r="3" fill={TAN} />)}</g>)}<F c={SEA} d="M0 0h110Q70 40 0 52z" /><S c={WHITE} w={5} d="M110 0Q70 40 0 52" /></>,
  "beach-4": <><Bg c={SKY} /><R x={0} y={54} w={320} h={40} c={SEA} /><F c={SEA} d="M0 94q40-30 80 0t80 0 80 0 80 0v86H0z" /><F c={SAND} d="M0 150q90-18 180 4t140 0v26H0z" />{[[20, 148, 14], [50, 140, 20], [88, 150, 16], [130, 138, 24], [176, 152, 18], [214, 142, 22], [262, 150, 17], [298, 140, 21]].map(([x, y, r]) => <O key={x} x={x} y={y} r={r} c={WHITE} />)}</>,
  "beach-5": <><Bg c={SKY} /><R x={0} y={70} w={320} h={60} c={SEA} /><R x={0} y={130} w={320} h={50} c={SAND} /><S c={WHITE} w={6} d="M0 132q40-10 80 0t80 0 80 0 80 0" /><O x={112} y={62} r={13} c={INK} /><S c={INK} w={18} d="M108 86l2 32" /><S c={INK} w={10} d="M110 118l-22 44M110 118l20 22 4 24M108 90l-18 26M112 90l20 20" /><S c={BROWN} w={4} d="M24 170h8M48 172h8M70 166h8" /></>,

  "street-1": <><Bg c={SKY} /><F c="#6b6f7b" d="M100 180L114 88h8l198 62v30z" /><S c={WHITE} w={3} d="M121 100l8 10M140 122l14 14M180 154l26 18" /><F c={STONE} d="M0 180V140l114-52-14 92z" /><S c={WHITE} w={2} d="M0 164l110-72M40 180l72-86" /><F c={TAN} d="M0 10l114 78L0 140z" /><F c={BROWN} d="M320 20L122 88l198 62z" />{[0, 1, 2].map((i) => <g key={i}><R x={8 + i * 32} y={52 + i * 14} w={18 - i * 4} h={34 - i * 8} c={INK} /><R x={284 - i * 52} y={66 + i * 7} w={22 - i * 5} h={30 - i * 8} c={CREAM} /></g>)}</>,
  "street-2": <High><Bg c="#6b6f7b" /><S c={WHITE} w={5} d="M10 150L300 40" /><R x={0} y={0} w={90} h={62} c={TAN} /><R x={104} y={0} w={70} h={40} c={RED} /><R x={230} y={118} w={90} h={62} c={BROWN} />{range(5).map((i) => <R key={i} x={52 + i * 20} y={136} w={11} h={44} c={WHITE} />)}{[[140, 78, BLUE], [214, 46, YELLOW], [92, 116, GREEN]].map(([x, y, c]) => <g key={String(x)} transform={`rotate(-21 ${x} ${y})`}><R x={Number(x)} y={Number(y)} w={46} h={24} c={String(c)} r={8} /><R x={Number(x) + 24} y={Number(y) + 3} w={12} h={18} c={INK} r={3} /></g>)}<S c={INK} w={6} o={0.7} d="M0 180h88" /><R x={0} y={164} w={320} h={16} c={INK} /></High>,
  "street-3": <><Bg c={SKY} /><S c={INK} w={9} d="M74 180V46q0-22 30-22h10" /><F c={YELLOW} d="M100 24h30l-6 24h-18z" /><O x={115} y={50} r={24} c={YELLOW} o={0.3} /><R x={168} y={58} w={120} h={70} c={RED} r={6} /><R x={180} y={72} w={96} h={12} c={CREAM} /><R x={192} y={96} w={72} h={16} c={CREAM} /><S c={INK} d="M188 58V36M268 58V36M188 36H74" /><S c={INK} w={2} d="M0 150q160 40 320-10" /></>,
  "street-4": <><Bg c={STONE} />{range(8).flatMap((i) => range(5).map((j) => <R key={`${i}-${j}`} x={i * 40 + 2} y={j * 40 + 2} w={36} h={36} c={(i + j) % 2 ? TAN : RED} o={0.65} r={2} />))}<g transform="rotate(28 170 96)"><ellipse cx="170" cy="96" rx="26" ry="56" fill={INK} /><ellipse cx="170" cy="80" rx="15" ry="22" fill={BLUE} /><path d="M156 72h28M156 84h28" stroke={WHITE} strokeWidth="3" /></g></>,
  "street-5": <><Bg c={SKY} /><F c="#6b6f7b" d="M50 180L150 90h20l100 90z" /><F c={TAN} d="M0 20l146 66-96 94H0z" /><F c={BROWN} d="M320 20l-146 66 96 94h50z" /><Person x={150} y={128} s={0.65} c={BLUE} /><Person x={186} y={142} s={0.9} c={RED} /><Person x={216} y={172} s={1.4} /><Back x={66} /></>,

  "indoor-1": <><Bg c={CREAM} /><F c={TAN} d="M0 180l64-64h192l64 64z" /><S c={STONE} d="M64 0v116M256 0v116" /><Window x={90} y={20} /><R x={96} y={108} w={132} h={40} c={BLUE} r={12} /><R x={86} y={120} w={22} h={36} c={INK} r={8} /><R x={216} y={120} w={22} h={36} c={INK} r={8} /><S c={INK} d="M278 152V66" /><F c={YELLOW} d="M262 70l8-24h16l8 24z" /><Tree x={34} y={150} /></>,
  "indoor-2": <><Bg c={INK} /><R x={90} y={12} w={140} h={168} c={CREAM} /><Window x={122} y={34} /><F c={TAN} d="M90 180l24-42h92l24 42z" /><R x={126} y={126} w={68} h={24} c={BLUE} r={8} /><Tree x={208} y={146} s={0.8} /><S c={BROWN} w={10} d="M86 180V8h148v172" /></>,
  "indoor-3": <><Bg c={TAN} /><S c={BROWN} w={2} o={0.5} d="M0 30h320M0 90h320M0 150h320" /><O x={96} y={62} r={38} c={BROWN} />{range(6).map((i) => <ellipse key={i} cx="96" cy="38" rx="11" ry="24" fill={i % 2 ? GREEN : DARKGREEN} transform={`rotate(${i * 60} 96 62)`} />)}<g transform="rotate(-10 222 76)"><R x={184} y={48} w={78} h={58} c={BLUE} r={3} /><R x={184} y={48} w={12} h={58} c={INK} /></g><O x={160} y={136} r={28} c={WHITE} /><O x={160} y={136} r={19} c={BROWN} /></>,
  "indoor-4": <><Bg c="#8f8a80" /><F c={CREAM} d="M36 0h96l150 180h-96z" /><S c="#8f8a80" w={9} d="M84 0l150 180M62 84h160" /><R x={20} y={140} w={60} h={40} c={BROWN} /><Tree x={50} y={142} s={0.9} /></>,
  "indoor-5": <><Bg c={TAN} /><R x={70} y={22} w={180} h={84} c={INK} r={6} /><R x={78} y={30} w={164} h={68} c={SKY} /><S c={BLUE} d="M92 46h70M92 60h110M92 74h50" /><F c={STONE} d="M62 112h196l20 36H42z" /><S c={WHITE} w={5} d="M76 122h168M70 134h180" /><F c={SKIN} d="M92 180q4-48 34-50l16 6-8 14-12 30zM236 180q-2-40-34-48l-18 4 10 16 10 28z" /><Back x={20} c={BLUE} /></>,

  "nature-1": <><Bg c={SKY} /><Sun x={258} y={26} /><F c="#9db8d9" d="M0 62L50 30l44 28 56-36 60 42 50-28 60 30v114H0z" /><F c="#5f8f7a" d="M0 82q70-22 150 0t170-8v106H0z" /><F c={DARKGREEN} d="M0 112q80 30 170 6t150 8v54H0z" /><S c={SEA} w={8} d="M200 82q-60 24-20 40t-30 46" /><F c={BROWN} d="M0 180v-40l74 12 30 28z" /></>,
  "nature-2": <><Bg c="#dcead0" /><F c={TAN} d="M84 180q60-50 56-100h20q4 46 80 100z" /><Tree x={34} y={176} s={2.4} /><Tree x={292} y={178} s={2.5} c={GREEN} /><Tree x={90} y={128} s={1.4} c={GREEN} /><Tree x={222} y={130} s={1.5} /><Tree x={124} y={96} s={0.7} /><Tree x={182} y={96} s={0.8} c={GREEN} /></>,
  "nature-3": <><Bg c="#274b36" /><O x={60} y={40} r={26} c={GREEN} o={0.4} /><O x={270} y={140} r={34} c={GREEN} o={0.4} /><F c={GREEN} d="M20 160Q60 20 300 30Q260 170 20 160z" /><S c="#8cc47f" d="M20 160Q150 100 300 30M100 118l-6-46M150 96l-4-44M130 106l60 18M190 80l60 12" /><F c={SKY} d="M118 62q36 44 0 60-36-16 0-60z" /><O x={106} y={100} r={7} c={WHITE} /></>,
  "nature-4": <><Bg c={SKY} />{[[0, 0, 70], [80, -20, 56], [180, -26, 60], [300, 0, 72], [-10, 96, 60], [330, 96, 62], [20, 190, 70], [130, 206, 56], [240, 196, 66], [320, 180, 50]].map(([x, y, r], i) => <O key={`${x}-${y}`} x={x} y={y} r={r} c={i % 2 ? GREEN : DARKGREEN} />)}<S c={BROWN} w={9} d="M0 180L96 104M320 160l-86-58M40 0l56 50" /><O x={200} y={70} r={8} c={WHITE} /></>,
  "nature-5": <><Bg c={SKY} /><F c="#9db8d9" d="M0 130L90 20l60 70 60-80 110 130v40H0z" /><F c={WHITE} d="M72 42l18-22 16 20-18 6zM192 34l18-24 22 26-22 6z" /><F c={DARKGREEN} d="M0 150q100-26 180-4t140-4v38H0z" /><Person x={108} y={142} s={0.6} c={RED} /></>,

  "market-1": <><Bg c={CREAM} /><F c={STONE} d="M0 180l140-100h40l140 100z" /><Awning /><Awning flip /><Person x={158} y={112} s={0.55} /><Person x={146} y={136} s={0.8} c={BLUE} /><Person x={184} y={166} s={1.25} /></>,
  "market-2": <High><Bg c="#8f8a80" />{range(4).flatMap((i) => range(3).map((j) => <g key={`${i}-${j}`} transform={`translate(${i * 84 + (j % 2) * 26 - 20} ${j * 62 + 4})`}><R x={0} y={0} w={66} h={46} c={[RED, BLUE, YELLOW, GREEN][(i + j) % 4]} r={3} /><S c={WHITE} w={3} o={0.6} d="M16 0v46M33 0v46M50 0v46" /></g>))}{[[60, 58], [150, 120], [232, 56], [262, 122]].map(([x, y]) => <O key={x} x={x} y={y} r={6} c={INK} />)}</High>,
  "market-3": <><Bg c={BROWN} /><O x={160} y={92} r={88} c={TAN} /><S c="#7a5326" w={10} d="M72 92a88 88 0 1 0 176 0a88 88 0 1 0-176 0" />{[[60, 13, RED], [34, 8, ORANGE], [0, 1, GREEN]].flatMap(([ring, n, c]) => range(Number(n)).map((i) => { const a = (i / Number(n)) * Math.PI * 2; const x = Math.round(160 + Number(ring) * Math.cos(a)); const y = Math.round(92 + Number(ring) * Math.sin(a)); return <g key={`${ring}-${i}`}><O x={x} y={y} r={14} c={String(c)} /><O x={x - 5} y={y - 5} r={4} c={WHITE} o={0.45} /></g>; }))}</>,
  "market-4": <><Bg c="#dfe8d8" /><R x={0} y={118} w={320} h={62} c={BROWN} o={0.35} /><F c={SKIN} d="M-10 60l106 6q30 4 52 22l-6 14q-24-10-42-6L-10 124z" /><F c="#c98c63" d="M330 74l-98 2q-30 2-58 20l8 18q28-12 48-6l100 26z" /><g transform="rotate(-8 160 94)"><R x={124} y={76} w={74} h={36} c="#7bb37b" r={3} /><S c={DARKGREEN} d="M130 82h62v24h-62z" /><O x={161} y={94} r={9} c={DARKGREEN} /></g></>,
  "market-5": <><Bg c={CREAM} /><F c={RED} d="M30 0h260l16 34H14z" /><S c={WHITE} w={14} o={0.7} d="M76 0l-6 34M130 0l-2 34M190 0l2 34M244 0l6 34" /><F c={BLUE} d="M118 130q0-62 42-62t42 62z" /><O x={160} y={56} r={20} c={SKIN} /><F c={TAN} d="M134 48q26-34 52 0z" /><R x={24} y={122} w={272} h={58} c={BROWN} />{range(11).map((i) => <O key={i} x={40 + i * 24} y={122} r={13} c={[ORANGE, GREEN, RED, YELLOW][i % 4]} />)}</>,

  "temple-1": <><Bg c={SKY} /><R x={70} y={76} w={34} h={84} c={CREAM} /><R x={216} y={76} w={34} h={84} c={CREAM} /><R x={104} y={96} w={112} h={64} c={BROWN} /><R x={138} y={104} w={44} h={56} c={INK} r={22} /><Roof x={160} y={96} w={130} /><Roof x={160} y={58} w={84} /><R x={0} y={160} w={320} h={20} c={STONE} /><Tree x={30} y={162} /><Tree x={290} y={162} /></>,
  "temple-2": <><Bg c={SKY} /><Roof x={160} y={62} w={230} /><R x={66} y={72} w={188} h={38} c={CREAM} />{range(5).map((i) => <R key={i} x={82 + i * 36} y={72} w={10} h={38} c={RED} />)}<F c={STONE} d="M50 110h220l50 70H0z" /><S c={WHITE} w={2} o={0.7} d="M34 134h252M16 158h288M130 110l-22 70M190 110l22 70" /><R x={142} y={130} w={36} h={24} c={BROWN} r={8} /><S c={INK} w={2} d="M152 130v-16M160 130v-20M168 130v-16" /></>,
  "temple-3": <><Bg c={INK} />{[136, 154, 172, 188].map((x, i) => <g key={x}><S c={TAN} d={`M160 180L${x} ${92 + (i % 2) * 8}`} /><O x={x} y={92 + (i % 2) * 8} r={4} c={ORANGE} /></g>)}<S c={WHITE} w={6} o={0.45} d="M136 88q-24-18-6-36t-4-44M172 88q22-20 4-40t10-40M188 96q30-18 18-42" /><F c={TAN} d="M104 180q8-30 56-30t56 30z" /></>,
  "temple-4": <><Bg c={BROWN} /><S c={TAN} w={6} d="M14 12h292v156H14z" />{[80, 160, 240].map((x) => <g key={x} transform={`translate(${x} 90)`}>{range(8).map((i) => <ellipse key={i} cy="-22" rx="8" ry="18" fill={TAN} transform={`rotate(${i * 45})`} />)}<circle r="11" fill={YELLOW} /></g>)}<S c={TAN} d="M30 40q20-22 40 0t40 0 40 0 40 0 40 0 40 0 40 0M30 140q20 22 40 0t40 0 40 0 40 0 40 0 40 0 40 0" /></>,
  "temple-5": <><Bg c={SKY} /><R x={50} y={70} w={220} h={80} c={CREAM} />{range(5).map((i) => <R key={i} x={66 + i * 45} y={70} w={12} h={80} c={RED} />)}<R x={136} y={92} w={48} h={58} c={INK} /><Roof x={160} y={70} w={240} /><R x={0} y={150} w={320} h={30} c={STONE} /><Person x={160} y={168} s={0.7} c={BLUE} /></>,

  "lake-1": <><Bg c={SKY} /><R x={0} y={90} w={320} h={90} c={SEA} />{[[50, 1], [96, 0.7], [246, 1.2], [284, 0.8]].map(([x, s]) => <g key={x}><Tree x={x} y={90} s={s} /><g transform="translate(0 180) scale(1 -1)" opacity="0.4"><Tree x={x} y={90} s={s} /></g></g>)}<Sun x={166} y={46} /><O x={166} y={134} r={16} c={YELLOW} o={0.45} /><S c={WHITE} w={2} d="M24 112h60M132 154h70M238 124h50" /></>,
  "lake-2": <High><Bg c="#dcead0" /><F c={SEA} d="M0 0h320v40Q190 44 180 96T90 180H0z" /><S c={STONE} w={26} d="M320 62Q214 62 204 108t-84 82" /><Person x={222} y={98} s={0.45} c={RED} />{[[264, 110], [296, 148], [214, 164], [290, 36]].map(([x, y]) => <Tree key={x} x={x} y={y} s={0.8} />)}</High>,
  "lake-3": <><Bg c={SEA} />{[16, 34, 56, 82].map((r, i) => <ellipse key={r} cx="160" cy="90" rx={r * 1.5} ry={r} fill="none" stroke={WHITE} strokeWidth="4" opacity={0.9 - i * 0.18} />)}<g transform="rotate(-30 160 90)"><ellipse cx="160" cy="90" rx="18" ry="9" fill={YELLOW} /><path d="M142 90h36" stroke={BROWN} strokeWidth="2" /></g></>,
  "lake-4": <><Bg c={SKY} /><R x={0} y={116} w={320} h={64} c={SEA} />{[40, 84, 128, 176, 222].map((x, i) => <g key={x}><S c={BROWN} d={`M${x + 30} 0Q${x + 6} 40 ${x} ${92 + (i % 2) * 22}`} />{range(5).map((j) => <ellipse key={j} cx={x + 20 - j * 4} cy={22 + j * (15 + (i % 2) * 4)} rx="11" ry="5" fill={j % 2 ? GREEN : DARKGREEN} transform={`rotate(${j % 2 ? 35 : -35} ${x + 20 - j * 4} ${22 + j * (15 + (i % 2) * 4)})`} />)}</g>)}<S c={WHITE} w={2} d="M20 140h60M130 156h80M230 136h60" /></>,
  "lake-5": <><Bg c={SKY} /><R x={0} y={84} w={320} h={96} c={SEA} /><F c={DARKGREEN} d="M0 84q60-30 130-6t190-10v16z" /><S c={WHITE} w={2} d="M40 110h60M160 130h70M70 150h40" /><Back x={90} /></>,

  "landmark-1": <><Bg c={SKY} /><O x={60} y={40} r={14} c={WHITE} /><O x={80} y={42} r={18} c={WHITE} /><F c={BLUE} d="M92 164V58l14-20 14 20v106z" /><F c={INK} d="M104 38l2-28 2 28z" /><S c={WHITE} w={2} o={0.6} d="M92 76h28M92 94h28M92 112h28M92 130h28M106 58v106" /><R x={0} y={164} w={320} h={16} c={STONE} /><Tree x={180} y={164} s={0.7} /><Tree x={216} y={164} s={0.9} /></>,
  "landmark-2": <><Bg c={SKY} />{[[0, 110], [42, 92], [84, 122], [204, 100], [246, 124], [284, 88]].map(([x, y]) => <g key={x}><R x={x} y={y} w={36} h={160 - y} c={TAN} /><S c={BROWN} d={`M${x + 8} ${y + 14}h20M${x + 8} ${y + 30}h20`} /></g>)}<F c={BLUE} d="M132 160V44l26-28 26 28v116z" /><S c={WHITE} w={2} o={0.6} d="M132 64h52M132 86h52M132 108h52M132 130h52M158 44v116" /><R x={0} y={160} w={320} h={20} c="#6b6f7b" /><R x={60} y={164} w={28} h={12} c={RED} r={4} /><R x={214} y={164} w={28} h={12} c={YELLOW} r={4} /></>,
  "landmark-3": <><Bg c={INK} />{range(7).flatMap((i) => range(4).map((j) => <R key={`${i}-${j}`} x={i * 46 + 4} y={j * 46 + 4} w={38} h={38} c={(i * 3 + j) % 5 ? BLUE : SKY} r={2} />))}<S c={WHITE} w={3} o={0.35} d="M0 180L150 0M60 180L210 0" /></>,
  "landmark-4": <><Bg c={SKY} /><F c={BLUE} d="M50 180L132 16h56l82 164z" /><S c={WHITE} w={2} o={0.65} d="M132 16L106 180M160 16v164M188 16l26 164M120 40h80M104 72h112M88 104h144M70 140h180" /><F c={INK} d="M0 180V46l62 134zM320 180V70l-44 110z" /></>,
  "landmark-5": <><Bg c={SKY} /><R x={130} y={0} w={190} h={150} c={STONE} />{[150, 200, 250].map((x) => <R key={x} x={x} y={30} w={30} h={120} c={INK} r={15} />)}<R x={0} y={150} w={320} h={30} c={TAN} /><Person x={104} y={160} s={0.6} c={RED} /></>,

  "general-1": <><Bg c={SKY} /><Sun x={258} y={40} /><R x={0} y={116} w={320} h={64} c={STONE} /><R x={36} y={64} w={70} h={66} c={TAN} /><F c={RED} d="M28 66l43-30 43 30z" /><R x={130} y={82} w={56} h={48} c={CREAM} /><R x={146} y={102} w={22} h={28} c={BROWN} /><Tree x={222} y={132} s={1.3} /><Tree x={282} y={126} /><Person x={186} y={166} s={0.8} c={BLUE} /></>,
  "general-2": <High><Bg c="#dcead0" /><S c={STONE} w={30} d="M-10 140Q100 150 150 90T330 40" /><S c={WHITE} w={2} d="M-10 140Q100 150 150 90T330 40" />{[[40, 30], [78, 34], [58, 62]].map(([x, y]) => <O key={x} x={x} y={y} r={18} c={DARKGREEN} />)}<R x={190} y={104} w={52} h={40} c={RED} /><R x={254} y={120} w={44} h={44} c={BLUE} /><R x={120} y={24} w={52} h={34} c={TAN} /></High>,
  "general-3": <><Bg c="#6b7a94" /><O x={50} y={50} r={30} c={WHITE} o={0.2} /><O x={272} y={126} r={42} c={WHITE} o={0.15} /><R x={0} y={150} w={320} h={30} c={BROWN} /><S c={INK} d="M160 0v34" /><ellipse cx="160" cy="92" rx="54" ry="58" fill={RED} /><S c={YELLOW} w={2} d="M160 34v116M160 34q-44 58 0 116M160 34q44 58 0 116" /><R x={132} y={28} w={56} h={12} c={YELLOW} r={3} /><R x={132} y={144} w={56} h={12} c={YELLOW} r={3} /></>,
  "general-4": <><Bg c={TAN} />{range(9).flatMap((i) => range(6).map((j) => <g key={`${i}-${j}`} transform={`translate(${i * 40 + (j % 2) * 20} ${j * 34})`}><circle r="15" fill={j % 2 ? BROWN : CREAM} /><circle r="6" fill={YELLOW} /></g>))}</>,
  "general-5": <><Bg c={SKY} /><F c={STONE} d="M40 180L144 90h32l104 90z" /><Tree x={50} y={140} s={1.6} /><Tree x={280} y={144} s={1.8} c={GREEN} /><R x={130} y={56} w={60} h={40} c={TAN} /><F c={RED} d="M122 58l38-24 38 24z" /><Back x={110} /></>,
};

export function ShotFrame({ id }: { id: ShotId }) {
  return (
    <svg viewBox="0 0 320 180" aria-hidden="true" className="block aspect-video w-full">
      {ART[id]}
    </svg>
  );
}
