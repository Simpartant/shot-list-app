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

const Person = ({ x, y, s = 1, c = INK }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <circle cy="-52" r="7" />
    <path d="M-10-24v-10q0-10 10-10t10 10v10h-4V0H1v-20h-2V0h-5v-24z" />
  </g>
);

const Walker = ({ x, y, s = 1, c = INK }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="4" cy="-52" r="7" fill={c} />
    <path d="M2-40l-2 17" fill="none" stroke={c} strokeWidth="10" strokeLinecap="round" />
    <path d="M0-23L-10-2M0-23l10 9 2 13M2-39l-10 13M2-39l12 11" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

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

const High = ({ children }: { children: ReactNode }) => (
  <>
    <Bg c={SKY} />
    <svg x="0" y="46" width="320" height="134" viewBox="0 0 320 180" preserveAspectRatio="none">{children}</svg>
    <F c="#9db8d9" d="M0 46V34l40-8 34 14 52-18 46 20 60-16 44 12 44-10v18z" />
  </>
);

const Cross = ({ x, y, s = 1, c = BROWN }: { x: number; y: number; s?: number; c?: string }) => (
  <S c={c} w={4 * s} d={`M${x} ${y}v${22 * s}M${x - 7 * s} ${y + 7 * s}h${14 * s}`} />
);

const Chapel = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <F c={CREAM} d="M-70 0v-58l42-28v86zM70 0v-58l-42-28v86z" />
    <R x={-28} y={-112} w={56} h={112} c={TAN} />
    <F c={RED} d="M-34-112L0-150l34 38z" />
    <Cross x={0} y={-172} />
    <O x={0} y={-80} r={13} c={SEA} />
    <F c={INK} d="M-13 0v-26q0-14 13-18 13 4 13 18V0z" />
    <S c={SEA} w={9} d="M-48-20v-22M48-20v-22" />
  </g>
);

const ART: Record<ShotId, ReactNode> = {
  "cafe-1": <><Bg c={SKY} /><R x={50} y={36} w={220} h={120} c={CREAM} /><R x={50} y={36} w={220} h={28} c={BROWN} /><Cup x={160} y={60} s={0.6} /><F c={RED} d="M50 64h220l8 22H42z" /><R x={140} y={96} w={40} h={60} c={INK} r={3} /><R x={66} y={96} w={58} h={40} c={SEA} r={3} /><R x={196} y={96} w={58} h={40} c={SEA} r={3} /><R x={0} y={156} w={320} h={24} c={STONE} /><S c={INK} w={4} d="M66 148h30M81 148v20M224 148h30M239 148v20" /></>,
  "cafe-2": <><Bg c={CREAM} /><F c={TAN} d="M0 180l60-84h200l60 84z" /><Window x={36} y={12} /><R x={196} y={50} w={96} h={46} c={BROWN} /><R x={208} y={34} w={22} h={16} c={INK} /><Cup x={262} y={50} s={0.4} /><R x={196} y={126} w={60} h={7} c={BROWN} r={3} /><S c={BROWN} w={4} d="M226 130v24" /><Cup x={226} y={126} s={0.35} /><Person x={172} y={134} s={0.8} /><S c={INK} w={2} d="M150 0v28" /><F c={YELLOW} d="M136 44q14-26 28 0z" /><R x={-12} y={148} w={172} h={44} c="#3b2a22" r={8} /><Cup x={62} y={154} s={1.9} /></>,
  "cafe-3": <><Bg c="#3b2a22" /><R x={0} y={146} w={320} h={34} c={BROWN} /><g transform="translate(66 -11) rotate(34 92 48)"><R x={52} y={30} w={74} h={42} c={STONE} r={10} /><F c={STONE} d="M120 36l36 8-36 14z" /><S c={STONE} w={8} d="M54 36q-28 14 0 30" /></g><S c={TAN} w={7} d="M213 70v38" /><Cup x={213} y={166} s={2} /><S c={WHITE} o={0.5} d="M253 92q-10-14 0-28M269 98q-10-14 0-28" /></>,
  "cafe-4": <><Bg c={TAN} /><S c={BROWN} w={2} o={0.5} d="M0 45h320M0 135h320" /><O x={58} y={42} r={36} c={WHITE} /><O x={58} y={42} r={24} c={BROWN} /><S c={WHITE} w={8} d="M88 30q20 6 4 26" /><g transform="rotate(-61 160 92)"><R x={130} y={52} w={60} h={80} c={BLUE} r={4} /><S c={WHITE} w={3} d="M142 72h36M142 86h36M142 100h24" /></g><g transform="rotate(-61 262 142)"><R x={244} y={106} w={36} h={72} c={INK} r={7} /><R x={248} y={114} w={28} h={54} c={SEA} /></g></>,
  "cafe-5": <><Bg c={CREAM} /><Window x={196} y={22} /><F c={YELLOW} o={0.3} d="M196 22L96 180h120l56-74z" /><R x={0} y={142} w={320} h={38} c={BROWN} /><F c={BLUE} d="M66 142q0-54 36-54t36 54z" /><O x={106} y={66} r={22} c={SKIN} /><F c={INK} d="M82 66q4-32 34-26 16 6 12 20-20-12-46 6z" /><S c={SKIN} w={10} d="M128 122l30 6" /><Cup x={172} y={142} s={0.8} /></>,

  "beach-1": <><Bg c={SKY} /><Sun x={236} y={52} /><R x={0} y={120} w={320} h={36} c={SEA} /><R x={0} y={156} w={320} h={24} c={SAND} /><S c={WHITE} d="M40 136h36M150 144h50M260 132h28" /><S c={INK} w={2} d="M70 50q8-8 16 0 8-8 16 0M112 70q6-6 12 0 6-6 12 0" /></>,
  "beach-2": <><High><Bg c={SAND} /><F c={SEA} d="M0 0h320Q230 46 170 94T0 180z" /><S c={WHITE} w={9} d="M320 0Q230 46 170 94T0 180" /><S c={WHITE} w={3} o={0.7} d="M284 0Q204 42 146 84T0 156" /><Person x={232} y={124} s={0.4} /><Person x={252} y={134} s={0.4} c={RED} /><Tree x={292} y={176} /></High></>,
  "beach-3": <><Bg c={SAND} />{range(6).map((i) => <g key={i} transform={`translate(${44 + i * 46} ${160 - i * 27 + (i % 2) * 22}) rotate(58)`}><ellipse rx="11" ry="17" fill={TAN} /><ellipse cy="4" rx="8" ry="11" fill={BROWN} opacity="0.55" />{range(4).map((t) => <circle key={t} cx={-9 + t * 6} cy={-23} r="3" fill={TAN} />)}</g>)}<F c={SEA} d="M0 0h110Q70 40 0 52z" /><S c={WHITE} w={5} d="M110 0Q70 40 0 52" /></>,
  "beach-4": <><Bg c={SKY} /><R x={0} y={54} w={320} h={40} c={SEA} /><F c={SEA} d="M0 94q40-30 80 0t80 0 80 0 80 0v86H0z" /><F c={SAND} d="M0 136q90-18 180 4t140 0v40H0z" />{[[6, 176, 32], [54, 160, 24], [98, 180, 36], [148, 158, 22], [190, 182, 34], [238, 162, 26], [280, 180, 32], [318, 154, 22]].map(([x, y, r]) => <O key={x} x={x} y={y} r={r} c={WHITE} />)}</>,
  "beach-5": <><Bg c={SKY} /><R x={0} y={70} w={320} h={60} c={SEA} /><R x={0} y={130} w={320} h={50} c={SAND} /><S c={WHITE} w={6} d="M0 132q40-10 80 0t80 0 80 0 80 0" /><Walker x={80} y={164} s={1.8} /><S c={BROWN} w={4} d="M8 172h8M28 176h8M46 170h8" /></>,

  "street-1": <><Bg c={SKY} /><F c="#6b6f7b" d="M100 180L114 88h8l198 62v30z" /><S c={WHITE} w={3} d="M121 100l8 10M140 122l14 14M180 154l26 18" /><F c={STONE} d="M0 180V140l114-52-14 92z" /><S c={WHITE} w={2} d="M0 164l110-72M40 180l72-86" /><F c={TAN} d="M0 10l114 78L0 140z" /><F c={BROWN} d="M320 20L122 88l198 62z" />{[0, 1, 2].map((i) => <g key={i}><R x={8 + i * 32} y={52 + i * 14} w={18 - i * 4} h={34 - i * 8} c={INK} /><R x={284 - i * 52} y={66 + i * 7} w={22 - i * 5} h={30 - i * 8} c={CREAM} /></g>)}</>,
  "street-2": <><High><Bg c="#6b6f7b" /><S c={WHITE} w={6} d="M0 180L320 0" /><R x={0} y={0} w={90} h={62} c={TAN} /><R x={104} y={0} w={70} h={40} c={RED} /><R x={230} y={118} w={90} h={62} c={BROWN} />{[[80, 135, GREEN], [160, 90, BLUE], [240, 45, YELLOW]].map(([x, y, c]) => <g key={String(x)} transform={`rotate(-29 ${x} ${y})`}><R x={Number(x) - 23} y={Number(y) - 12} w={46} h={24} c={String(c)} r={8} /><R x={Number(x) + 1} y={Number(y) - 9} w={12} h={18} c={INK} r={3} /></g>)}</High></>,
  "street-3": <><Bg c={SKY} /><g transform="translate(-15 0)"><S c={INK} w={9} d="M74 180V46q0-22 30-22h10" /><F c={YELLOW} d="M100 24h30l-6 24h-18z" /><O x={115} y={50} r={24} c={YELLOW} o={0.3} /><R x={168} y={58} w={120} h={70} c={RED} r={6} /><R x={180} y={72} w={96} h={12} c={CREAM} /><R x={192} y={96} w={72} h={16} c={CREAM} /><S c={INK} d="M188 58V36M268 58V36M188 36H74" /></g><S c={INK} w={2} d="M0 150q160 40 320-10" /></>,
  "street-4": <><Bg c={STONE} />{range(8).flatMap((i) => range(5).map((j) => <R key={`${i}-${j}`} x={i * 40 + 2} y={j * 40 + 2} w={36} h={36} c={(i + j) % 2 ? TAN : RED} o={0.65} r={2} />))}<g transform="rotate(28 170 96)"><ellipse cx="170" cy="96" rx="26" ry="56" fill={INK} /><ellipse cx="170" cy="80" rx="15" ry="22" fill={BLUE} /><path d="M156 72h28M156 84h28" stroke={WHITE} strokeWidth="3" /></g></>,
  "street-5": <><Bg c={SKY} /><F c="#6b6f7b" d="M50 180L150 90h20l100 90z" /><F c={TAN} d="M0 20l146 66-96 94H0z" /><F c={BROWN} d="M320 20l-146 66 96 94h50z" /><Person x={150} y={128} s={0.65} c={BLUE} /><Person x={186} y={142} s={0.9} c={RED} /><Person x={216} y={172} s={1.4} /><Back x={66} /></>,

  "indoor-1": <><Bg c={CREAM} /><F c={TAN} d="M0 180l64-64h192l64 64z" /><S c={STONE} d="M64 0v116M256 0v116" /><Window x={90} y={20} /><R x={96} y={108} w={132} h={40} c={BLUE} r={12} /><R x={86} y={120} w={22} h={36} c={INK} r={8} /><R x={216} y={120} w={22} h={36} c={INK} r={8} /><S c={INK} d="M278 152V66" /><F c={YELLOW} d="M262 70l8-24h16l8 24z" /><Tree x={34} y={150} /></>,
  "indoor-2": <><Bg c={INK} /><R x={90} y={12} w={140} h={168} c={CREAM} /><Window x={122} y={34} /><F c={TAN} d="M90 180l24-42h92l24 42z" /><R x={126} y={126} w={68} h={24} c={BLUE} r={8} /><Tree x={208} y={146} s={0.8} /><S c={BROWN} w={10} d="M86 180V8h148v172" /></>,
  "indoor-3": <><Bg c={TAN} /><S c={BROWN} w={2} o={0.5} d="M0 30h320M0 90h320M0 150h320" /><O x={96} y={62} r={38} c={BROWN} />{range(6).map((i) => <ellipse key={i} cx="96" cy="38" rx="11" ry="24" fill={i % 2 ? GREEN : DARKGREEN} transform={`rotate(${i * 60} 96 62)`} />)}<g transform="rotate(-10 222 76)"><R x={184} y={48} w={78} h={58} c={BLUE} r={3} /><R x={184} y={48} w={12} h={58} c={INK} /></g><O x={160} y={136} r={28} c={WHITE} /><O x={160} y={136} r={19} c={BROWN} /></>,
  "indoor-4": <><Bg c="#8f8a80" /><F c={CREAM} d="M36 0h96l150 180h-96z" /><S c="#8f8a80" w={9} d="M84 0l150 180M62 84h160" /><R x={20} y={140} w={60} h={40} c={BROWN} /><Tree x={50} y={142} s={0.9} /></>,
  "indoor-5": <><Bg c={TAN} /><Window x={236} y={4} /><R x={130} y={46} w={140} h={74} c={INK} r={6} /><R x={137} y={53} w={126} h={60} c={SKY} /><S c={BLUE} d="M150 68h56M150 82h90M150 96h40" /><F c={STONE} d="M122 122h156l18 24H104z" /><S c={WHITE} w={4} d="M134 130h132M126 139h148" /><g transform="translate(56 180) scale(1.2) translate(-56 -180)"><Back x={44} c={BLUE} /></g><S c={BLUE} w={20} d="M92 160l28 6" /><S c={SKIN} w={13} d="M122 166l44-28" /></>,

  "nature-1": <><Bg c={SKY} /><Sun x={258} y={26} /><F c="#9db8d9" d="M0 62L50 30l44 28 56-36 60 42 50-28 60 30v114H0z" /><F c="#5f8f7a" d="M0 82q70-22 150 0t170-8v106H0z" /><F c={DARKGREEN} d="M0 112q80 30 170 6t150 8v54H0z" /><S c={SEA} w={8} d="M200 82q-60 24-20 40t-30 46" /><F c={BROWN} d="M0 180v-40l74 12 30 28z" /></>,
  "nature-2": <><Bg c="#dcead0" /><F c={TAN} d="M84 180q60-50 56-100h20q4 46 80 100z" /><Tree x={34} y={176} s={2.4} /><Tree x={292} y={178} s={2.5} c={GREEN} /><Tree x={90} y={128} s={1.4} c={GREEN} /><Tree x={222} y={130} s={1.5} /><Tree x={124} y={96} s={0.7} /><Tree x={182} y={96} s={0.8} c={GREEN} /></>,
  "nature-3": <><Bg c="#274b36" /><O x={60} y={40} r={26} c={GREEN} o={0.4} /><O x={270} y={140} r={34} c={GREEN} o={0.4} /><F c={GREEN} d="M20 160Q60 20 300 30Q260 170 20 160z" /><S c="#8cc47f" d="M20 160Q150 100 300 30M100 118l-6-46M150 96l-4-44M130 106l60 18M190 80l60 12" /><F c={SKY} d="M107 32q36 44 0 60-36-16 0-60z" /><O x={95} y={70} r={7} c={WHITE} /></>,
  "nature-4": <><Bg c={SKY} />{[[0, 0, 70], [80, -20, 56], [180, -26, 60], [300, 0, 72], [-10, 96, 60], [330, 96, 62], [20, 190, 70], [130, 206, 56], [240, 196, 66], [320, 180, 50]].map(([x, y, r], i) => <O key={`${x}-${y}`} x={x} y={y} r={r} c={i % 2 ? GREEN : DARKGREEN} />)}<S c={BROWN} w={9} d="M0 180L96 104M320 160l-86-58M40 0l56 50" /><O x={200} y={70} r={8} c={WHITE} /></>,
  "nature-5": <><Bg c={SKY} /><F c="#9db8d9" d="M0 130L90 20l60 70 60-80 110 130v40H0z" /><F c={WHITE} d="M72 42l18-22 16 20-18 6zM192 34l18-24 22 26-22 6z" /><F c={DARKGREEN} d="M0 150q100-26 180-4t140-4v38H0z" /><Person x={108} y={142} s={0.6} c={RED} /></>,

  "market-1": <><Bg c={CREAM} /><F c={STONE} d="M0 180l140-100h40l140 100z" /><Awning /><Awning flip /><Person x={158} y={112} s={0.55} /><Person x={146} y={136} s={0.8} c={BLUE} /><Person x={184} y={166} s={1.25} /></>,
  "market-2": <><Bg c="#8f8a80" />{range(6).flatMap((i) => range(4).map((j) => <g key={`${i}-${j}`} transform={`translate(${i * 70 + (j % 2) * 34 - 48} ${j * 48 - 6})`}><R x={0} y={0} w={64} h={42} c={[RED, BLUE, YELLOW, GREEN][(i + j) % 4]} r={3} /><S c={WHITE} w={3} o={0.6} d="M16 0v42M32 0v42M48 0v42" /></g>))}{[[88, 39], [200, 87], [126, 135], [268, 39]].map(([x, y]) => <O key={x} x={x} y={y} r={5} c={INK} />)}</>,
  "market-3": <><Bg c={BROWN} /><g transform="translate(160 90) scale(1.9) translate(-160 -92)"><O x={160} y={92} r={90} c={TAN} /><S c="#7a5326" w={8} d="M70 92a90 90 0 1 0 180 0a90 90 0 1 0-180 0" />{[[80, 19, ORANGE], [56, 13, RED], [32, 8, ORANGE], [0, 1, GREEN]].flatMap(([ring, n, c]) => range(Number(n)).map((i) => { const a = (i / Number(n)) * Math.PI * 2; const x = Math.round(160 + Number(ring) * Math.cos(a)); const y = Math.round(92 + Number(ring) * Math.sin(a)); return <g key={`${ring}-${i}`}><O x={x} y={y} r={13} c={String(c)} /><O x={x - 5} y={y - 5} r={3} c={WHITE} o={0.45} /></g>; }))}</g></>,
  "market-4": <><Bg c="#dfe8d8" /><R x={0} y={118} w={320} h={62} c={BROWN} o={0.35} /><F c={SKIN} d="M-10 60l106 6q30 4 52 22l-6 14q-24-10-42-6L-10 124z" /><F c="#c98c63" d="M330 74l-98 2q-30 2-58 20l8 18q28-12 48-6l100 26z" /><g transform="rotate(-8 160 94)"><R x={124} y={76} w={74} h={36} c="#7bb37b" r={3} /><S c={DARKGREEN} d="M130 82h62v24h-62z" /><O x={161} y={94} r={9} c={DARKGREEN} /></g></>,
  "market-5": <><Bg c={CREAM} /><F c={RED} d="M30 0h260l16 34H14z" /><S c={WHITE} w={14} o={0.7} d="M76 0l-6 34M130 0l-2 34M190 0l2 34M244 0l6 34" /><F c={BLUE} d="M118 130q0-62 42-62t42 62z" /><O x={160} y={56} r={20} c={SKIN} /><F c={TAN} d="M134 48q26-34 52 0z" /><R x={24} y={122} w={272} h={58} c={BROWN} />{range(11).map((i) => <O key={i} x={40 + i * 24} y={122} r={13} c={[ORANGE, GREEN, RED, YELLOW][i % 4]} />)}</>,

  "temple-1": <><Bg c={SKY} /><R x={70} y={76} w={34} h={84} c={CREAM} /><R x={216} y={76} w={34} h={84} c={CREAM} /><R x={104} y={96} w={112} h={64} c={BROWN} /><R x={138} y={104} w={44} h={56} c={INK} r={22} /><Roof x={160} y={96} w={130} /><Roof x={160} y={58} w={84} /><R x={0} y={160} w={320} h={20} c={STONE} /><Tree x={30} y={162} /><Tree x={290} y={162} /></>,
  "temple-2": <><Bg c={SKY} /><Roof x={160} y={62} w={230} /><R x={66} y={72} w={188} h={38} c={CREAM} />{range(5).map((i) => <R key={i} x={82 + i * 36} y={72} w={10} h={38} c={RED} />)}<F c={STONE} d="M50 110h220l50 70H0z" /><S c={WHITE} w={2} o={0.7} d="M34 134h252M16 158h288M130 110l-22 70M190 110l22 70" /><R x={142} y={130} w={36} h={24} c={BROWN} r={8} /><S c={INK} w={2} d="M152 130v-16M160 130v-20M168 130v-16" /></>,
  "temple-3": <><Bg c={INK} /><g transform="translate(78 180) scale(0.68) translate(-160 -180)">{[136, 154, 172, 188].map((x, i) => <g key={x}><S c={TAN} d={`M160 180L${x} ${92 + (i % 2) * 8}`} /><O x={x} y={92 + (i % 2) * 8} r={5} c={ORANGE} /></g>)}<S c={WHITE} w={7} o={0.45} d="M136 88q-24-18-6-36t-4-44M172 88q22-20 4-40t10-40M188 96q30-18 18-42" /><F c={TAN} d="M104 180q8-30 56-30t56 30z" /></g><S c={WHITE} w={4} o={0.3} d="M80 70q-18-18 2-32t2-28M100 72q24-14 14-32t12-30" /></>,
  "temple-4": <><Bg c={BROWN} />{[10, 110, 210, 310].flatMap((x) => [42, 138].map((y) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>{range(8).map((i) => <ellipse key={i} cy="-28" rx="11" ry="23" fill={TAN} transform={`rotate(${i * 45})`} />)}<circle r="14" fill={YELLOW} /></g>))}<S c={TAN} w={5} d="M-20 90q20-22 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" />{[60, 160, 260].map((x) => <g key={x}><O x={x} y={2} r={14} c={TAN} /><O x={x} y={178} r={14} c={TAN} /></g>)}</>,
  "temple-5": <><Bg c={SKY} /><R x={50} y={70} w={220} h={80} c={CREAM} />{range(5).map((i) => <R key={i} x={66 + i * 45} y={70} w={12} h={80} c={RED} />)}<R x={136} y={92} w={48} h={58} c={INK} /><Roof x={160} y={70} w={240} /><R x={0} y={150} w={320} h={30} c={STONE} /><Person x={160} y={168} s={0.7} c={BLUE} /></>,

  "lake-1": <><Bg c={SKY} /><R x={0} y={90} w={320} h={90} c={SEA} />{[[46, 1.2], [96, 0.75], [224, 0.75], [274, 1.2]].map(([x, s]) => <g key={x}><Tree x={x} y={90} s={s} /><g transform="translate(0 180) scale(1 -1)" opacity="0.4"><Tree x={x} y={90} s={s} /></g></g>)}<Sun x={160} y={46} /><O x={160} y={134} r={16} c={YELLOW} o={0.45} /><S c={WHITE} w={2} d="M30 112h56M125 156h70M234 112h56" /></>,
  "lake-2": <><High><Bg c="#dcead0" /><F c={SEA} d="M0 0h222Q200 96 40 180H0z" /><F c={STONE} d="M56 180Q214 96 226 0h8Q252 100 176 180z" /><Person x={188} y={108} s={0.45} c={RED} />{[[264, 76], [292, 130], [236, 168], [286, 40]].map(([x, y]) => <Tree key={x} x={x} y={y} s={0.8} />)}</High></>,
  "lake-3": <><Bg c={SEA} />{[16, 34, 56, 82].map((r, i) => <ellipse key={r} cx="160" cy="90" rx={r * 1.5} ry={r} fill="none" stroke={WHITE} strokeWidth="4" opacity={0.9 - i * 0.18} />)}<g transform="rotate(-30 160 90)"><ellipse cx="160" cy="90" rx="18" ry="9" fill={YELLOW} /><path d="M142 90h36" stroke={BROWN} strokeWidth="2" /></g></>,
  "lake-4": <><Bg c={SKY} /><R x={0} y={116} w={320} h={64} c={SEA} /><F c="#9db8d9" d="M0 116q50-34 120-12t200-18v30z" /><R x={246} y={100} w={20} h={16} c={CREAM} /><F c={RED} d="M242 102l14-10 14 10z" />{[30, 82, 134, 190, 244].map((x, i) => <g key={x}><S c={BROWN} w={4} d={`M${x + 34} 0Q${x + 6} 44 ${x} ${112 + (i % 2) * 30}`} />{range(5).map((j) => <ellipse key={j} cx={x + 24 - j * 5} cy={20 + j * (20 + (i % 2) * 5)} rx="17" ry="8" fill={j % 2 ? GREEN : DARKGREEN} transform={`rotate(${j % 2 ? 35 : -35} ${x + 24 - j * 5} ${20 + j * (20 + (i % 2) * 5)})`} />)}</g>)}<S c={WHITE} w={2} d="M20 150h60M130 166h80M230 146h60" /></>,
  "lake-5": <><Bg c={SKY} /><R x={0} y={84} w={320} h={96} c={SEA} /><F c={DARKGREEN} d="M0 84q60-30 130-6t190-10v16z" /><S c={WHITE} w={2} d="M40 110h60M160 130h70M70 150h40" /><Back x={90} /></>,

  "landmark-1": <><Bg c={SKY} /><O x={60} y={40} r={14} c={WHITE} /><O x={80} y={42} r={18} c={WHITE} /><F c={BLUE} d="M92 164V58l14-20 14 20v106z" /><F c={INK} d="M104 38l2-28 2 28z" /><S c={WHITE} w={2} o={0.6} d="M92 76h28M92 94h28M92 112h28M92 130h28M106 58v106" /><R x={0} y={164} w={320} h={16} c={STONE} /><Tree x={180} y={164} s={0.7} /><Tree x={216} y={164} s={0.9} /></>,
  "landmark-2": <><Bg c={SKY} />{[[0, 100], [42, 86], [84, 120], [200, 120], [242, 86], [284, 100]].map(([x, y]) => <g key={x}><R x={x} y={y} w={36} h={160 - y} c={TAN} /><S c={BROWN} d={`M${x + 8} ${y + 14}h20M${x + 8} ${y + 30}h20`} /></g>)}<F c={BLUE} d="M134 160V44l26-28 26 28v116z" /><S c={WHITE} w={2} o={0.6} d="M134 64h52M134 86h52M134 108h52M134 130h52M160 44v116" /><R x={0} y={160} w={320} h={20} c="#6b6f7b" /><R x={60} y={164} w={28} h={12} c={RED} r={4} /><R x={232} y={164} w={28} h={12} c={YELLOW} r={4} /></>,
  "landmark-3": <><Bg c={INK} />{range(7).flatMap((i) => range(4).map((j) => <R key={`${i}-${j}`} x={i * 46 + 4} y={j * 46 + 4} w={38} h={38} c={(i * 3 + j) % 5 ? BLUE : SKY} r={2} />))}<S c={WHITE} w={3} o={0.35} d="M0 180L150 0M60 180L210 0" /></>,
  "landmark-4": <><Bg c={SKY} /><F c={BLUE} d="M50 180L132 16h56l82 164z" /><S c={WHITE} w={2} o={0.65} d="M132 16L106 180M160 16v164M188 16l26 164M120 40h80M104 72h112M88 104h144M70 140h180" /><F c={INK} d="M0 180V46l62 134zM320 180V70l-44 110z" /></>,
  "landmark-5": <><Bg c={SKY} /><R x={130} y={0} w={190} h={150} c={STONE} />{[150, 200, 250].map((x) => <R key={x} x={x} y={30} w={30} h={120} c={INK} r={15} />)}<R x={0} y={150} w={320} h={30} c={TAN} /><Person x={104} y={160} s={0.6} c={RED} /></>,

  "general-1": <><Bg c={SKY} /><Sun x={258} y={40} /><R x={0} y={116} w={320} h={64} c={STONE} /><R x={36} y={64} w={70} h={66} c={TAN} /><F c={RED} d="M28 66l43-30 43 30z" /><R x={130} y={82} w={56} h={48} c={CREAM} /><R x={146} y={102} w={22} h={28} c={BROWN} /><Tree x={222} y={132} s={1.3} /><Tree x={282} y={126} /><Person x={213} y={166} s={0.8} c={BLUE} /></>,
  "general-2": <><High><Bg c="#dcead0" /><F c={STONE} d="M70 180Q200 112 150 46h16Q262 112 178 180z" /><R x={128} y={6} w={60} h={40} c={TAN} />{[[40, 30], [78, 34], [58, 62]].map(([x, y]) => <O key={x} x={x} y={y} r={18} c={DARKGREEN} />)}<R x={238} y={54} w={52} h={40} c={RED} /><R x={254} y={120} w={44} h={44} c={BLUE} /><R x={36} y={108} w={44} h={40} c={BROWN} /></High></>,
  "general-3": <><Bg c="#6b7a94" /><O x={50} y={50} r={30} c={WHITE} o={0.2} /><O x={272} y={126} r={42} c={WHITE} o={0.15} /><R x={0} y={150} w={320} h={30} c={BROWN} /><S c={INK} d="M160 0v34" /><ellipse cx="160" cy="92" rx="54" ry="58" fill={RED} /><S c={YELLOW} w={2} d="M160 34v116M160 34q-44 58 0 116M160 34q44 58 0 116" /><R x={132} y={28} w={56} h={12} c={YELLOW} r={3} /><R x={132} y={144} w={56} h={12} c={YELLOW} r={3} /></>,
  "general-4": <><Bg c={TAN} />{range(9).flatMap((i) => range(6).map((j) => <g key={`${i}-${j}`} transform={`translate(${i * 40 + (j % 2) * 20} ${j * 34})`}><circle r="15" fill={j % 2 ? BROWN : CREAM} /><circle r="6" fill={YELLOW} /></g>))}</>,
  "general-5": <><Bg c={SKY} /><F c={STONE} d="M40 180L144 90h32l104 90z" /><Tree x={50} y={140} s={1.6} /><Tree x={280} y={144} s={1.8} c={GREEN} /><R x={130} y={56} w={60} h={40} c={TAN} /><F c={RED} d="M122 58l38-24 38 24z" /><Back x={110} /></>,
  "cafe-6": <><Bg c="#3b2a22" /><R x={96} y={14} w={128} h={154} c={SKY} /><R x={96} y={132} w={128} h={36} c={STONE} /><R x={0} y={168} w={320} h={12} c={BROWN} /><Person x={160} y={164} s={1.7} c={BLUE} /><S c={BROWN} w={11} d="M92 172V12h136v160" /></>,
  "cafe-7": <><Bg c={CREAM} /><F c={TAN} o={1} d="M0 180l60-64h200l60 64z" /><Window x={34} y={20} /><R x={176} y={110} w={90} h={9} c={BROWN} r={4} o={1} /><S c={BROWN} w={6} o={1} d="M221 119v46" /><S c={INK} w={6} o={1} d="M278 96v70M278 130h-26v36" /><Person x={107} y={166} s={1.6} c={BLUE} /><Cup x={206} y={110} s={0.6} /></>,
  "cafe-8": <><Bg c={CREAM} /><R x={125} y={40} w={70} h={64} c={INK} r={4} /><O x={160} y={72} r={14} c={STONE} /><Person x={68} y={150} s={1.6} c={BLUE} /><Person x={252} y={150} s={1.6} c={RED} /><R x={0} y={132} w={320} h={48} c={BROWN} /><Cup x={160} y={132} s={0.8} /></>,
  "cafe-9": <><Bg c={INK} /><O x={160} y={90} r={86} c={WHITE} o={1} /><O x={160} y={90} r={74} c={BROWN} o={1} /><O x={160} y={96} r={42.0} c={SKIN} o={1} /><F c={INK} o={1} d="M118.0 92q5.6 -47.599999999999994 47.599999999999994 -42.0q36.4 2.8 36.4 42.0q-36.4 -25.2 -84.0 0z" /><O x={144.6} y={98} r={4.199999999999999} c={INK} o={1} /><O x={175.4} y={98} r={4.199999999999999} c={INK} o={1} /><S c={INK} w={2.5} o={1} d="M146.0 115.6q14.0 11.2 28.0 0" /><O x={160} y={90} r={74} c={BROWN} o={0.18} /></>,
  "beach-6": <><Bg c={SKY} /><R x={0} y={72} w={320} h={44} c={SEA} /><R x={0} y={116} w={320} h={64} c={SAND} /><S c={WHITE} w={6} d="M0 118q40-8 80 0t80 0 80 0 80 0" /><Walker x={82} y={154} s={1.1} c={RED} />{range(4).map((i) => <O key={i} x={16 + i * 14} y={176 - i * 6} r={3.5} c={TAN} />)}</>,
  "beach-7": <><Bg c={SKY} /><R x={0} y={96} w={320} h={34} c={SEA} /><R x={0} y={130} w={320} h={50} c={SAND} /><g transform="translate(-60 0)"><O x={130} y={106} r={9} c={INK} /><F c={INK} d="M119 152v-28q0-10 11-10t11 10v14h18v24h-9v-16h-31z" /></g></>,
  "beach-8": <><Bg c={SKY} /><R x={0} y={96} w={320} h={50} c={SEA} /><R x={0} y={146} w={320} h={34} c={SAND} /><R x={48} y={148} w={118} h={32} c={BLUE} /><g transform="translate(-32 -30)"><F c={BLUE} d="M80 180q4-56 44-58h30q40 2 44 58z" /><O x={139} y={88} r={36} c={SKIN} /><F c={INK} d="M103 84q5-41 41-36q31 2 31 36q-31-22-72 0z" /><O x={126} y={90} r={3.6} c={INK} /><O x={152} y={90} r={3.6} c={INK} /><S c={INK} w={2.5} d="M127 105q12 10 24 0" /><S c={INK} w={4} d="M106 62q-34-8-52 6M110 82q-30 2-42 18M112 50q-24-18-46-12" /></g></>,
  "beach-9": <><Bg c={SKY} /><R x={0} y={132} w={320} h={48} c={SEA} /><O x={160} y={90} r={28} c={YELLOW} /><O x={160} y={90} r={42} c={YELLOW} o={0.3} /><S c={SKIN} w={17} d="M148 164Q108 136 110 100q2-20 16-14M172 164q40-28 38-64-2-20-16-14" /><F c={SKIN} d="M136 180v-18q0-14 24-14t24 14v18z" /></>,
  "street-6": <><Bg c={TAN} /><R x={6} y={34} w={66} h={96} c={CREAM} /><R x={14} y={56} w={50} h={74} c={SEA} /><F c={RED} d="M0 56h78l-8-22H8z" /><R x={84} y={34} w={62} h={96} c={BROWN} /><R x={94} y={58} w={42} h={72} c={INK} /><R x={0} y={130} w={320} h={50} c={STONE} /><Walker x={84} y={170} s={1.8} c={BLUE} /></>,
  "street-7": <><Bg c={SKY} /><R x={0} y={46} w={120} h={60} c={TAN} /><R x={200} y={46} w={120} h={60} c={BROWN} /><F c="#6b6f7b" d="M0 104h320v76H0z" />{[-2, -1, 0, 1, 2].map((i) => <F key={i} c={WHITE} d={`M${160 + i * 24 - 5} 104h10L${160 + i * 74 + 18} 164h-36z`} />)}<R x={214} y={82} w={70} h={30} c={YELLOW} r={10} /><O x={230} y={112} r={9} c={INK} /><O x={268} y={112} r={9} c={INK} /><R x={0} y={164} w={320} h={16} c={STONE} /><Person x={160} y={176} s={1.4} c={BLUE} /></>,
  "street-8": <><Bg c={CREAM} />{[[6, 62, 40], [52, 76, 32], [90, 56, 44], [140, 72, 36]].map(([x, y, w]) => <R key={x} x={x} y={y} w={w} h={122 - y} c={STONE} />)}<R x={0} y={120} w={320} h={60} c={TAN} /><Person x={104} y={156} s={1.3} c={BLUE} /><S c={SKIN} w={7} d="M118 108h62" /><S c={INK} w={5} d="M190 112V34M308 112V34" /><F c={RED} d="M182 18h138v34H164z" /><R x={164} y={112} w={170} h={80} c={SEA} r={8} /><R x={160} y={106} w={170} h={12} c={BROWN} /><R x={176} y={84} w={24} h={30} c={ORANGE} r={4} /><O x={214} y={180} r={24} c={INK} /></>,
  "street-9": <><Bg c={SEA} /><R x={44} y={0} w={78} h={124} c={TAN} o={0.85} /><R x={142} y={0} w={96} h={154} c={BROWN} o={0.85} />{[[60, 40], [92, 80], [160, 36], [204, 36], [160, 90], [204, 118]].map(([x, y]) => <R key={`${x}-${y}`} x={x} y={y} w={18} h={22} c={YELLOW} />)}<O x={276} y={126} r={22} c={YELLOW} o={0.8} /><F c={STONE} d="M0 0h42Q14 10 0 36zM320 0v30q-10-22-44-30zM0 180v-28q10 20 40 28zM320 180h-36q24-8 36-30z" /><S c={WHITE} w={3} d="M26 142h90M168 168h90M250 62h52M20 82h40" /></>,
  "indoor-6": <><Bg c={INK} /><R x={98} y={16} w={124} h={150} c={SKY} /><R x={98} y={134} w={124} h={32} c={STONE} /><F c={TAN} d="M98 166h124l40 14H58z" /><Person x={150} y={162} s={1.7} c={BLUE} /><S c={BROWN} w={10} d="M94 168V12h132v156" /><F c={BROWN} d="M222 16l34-10v174l-34-14z" /><O x={249} y={94} r={4} c={YELLOW} /></>,
  "indoor-7": <><Bg c={CREAM} /><F c={TAN} d="M0 180l60-64h200l60 64z" /><Window x={122} y={14} /><R x={90} y={104} w={140} h={42} c={BLUE} r={12} /><R x={80} y={116} w={22} h={38} c={INK} r={8} /><R x={218} y={116} w={22} h={38} c={INK} r={8} /><O x={160} y={94} r={9} c={INK} /><F c={RED} d="M149 140v-28q0-10 11-10t11 10v14h18v24h-9v-16h-31z" /></>,
  "indoor-8": <><Bg c={CREAM} /><R x={30} y={20} w={90} h={50} c={TAN} r={3} o={1} /><R x={196} y={20} w={100} h={50} c={TAN} r={3} o={1} /><Person x={107} y={158} s={2} c={BLUE} /><R x={0} y={124} w={320} h={56} c={BROWN} r={0} o={1} /><R x={161} y={96} w={18} h={28} c={SKY} r={3} o={1} /><R x={123} y={58} w={16} h={34} c={SEA} r={5} o={1} /><S c={SEA} w={4} o={1} d="M133 92q20 4 34 6" /></>,
  "indoor-9": <><Bg c={INK} /><R x={36} y={8} w={248} h={172} c={SKY} r={8} o={1} /><O x={160} y={70} r={33.0} c={SKIN} o={1} /><F c={INK} o={1} d="M127.0 66q4.4 -37.400000000000006 37.400000000000006 -33.0q28.6 2.2 28.6 33.0q-28.6 -19.8 -66.0 0z" /><O x={147.9} y={72} r={3.3000000000000003} c={INK} o={1} /><O x={172.1} y={72} r={3.3000000000000003} c={INK} o={1} /><S c={INK} w={2.5} o={1} d="M149.0 85.4q11.0 8.8 22.0 0" /><S c={WHITE} w={6} o={1} d="M36 112h248M36 160h248" /><R x={56} y={80} w={30} h={32} c={ORANGE} r={6} o={1} /><R x={96} y={70} w={18} h={42} c={GREEN} r={6} o={1} /><R x={222} y={84} w={40} h={28} c={RED} r={6} o={1} /><O x={120} y={140} r={18} c={YELLOW} o={1} /><F c={SKIN} o={1} d="M150 112q-6-18 8-30l22 4-6 30z" /></>,
  "nature-6": <><Bg c="#dcead0" /><F c={TAN} o={1} d="M60 180q70-50 82-96h16q6 46 90 96z" /><Tree x={40} y={170} s={2.2} c={DARKGREEN} /><Tree x={286} y={174} s={2.3} c={GREEN} /><Tree x={96} y={112} s={1} c={GREEN} /><Tree x={226} y={114} s={1.1} c={DARKGREEN} /><Person x={156} y={140} s={1} c={BLUE} /><R x={148} y={96} w={16} h={20} c={RED} r={6} o={1} /></>,
  "nature-7": <><Bg c="#dcead0" /><Tree x={56} y={160} s={2.4} c={DARKGREEN} /><Tree x={280} y={150} s={1.8} c={GREEN} /><R x={0} y={150} w={320} h={30} c={TAN} r={0} o={1} /><F c={STONE} o={1} d="M67 180q0-40 50-40t60 40z" /><O x={107} y={100} r={9} c={INK} o={1} /><F c={BLUE} o={1} d="M96 146v-28q0-10 11-10t11 10v14h18v24h-9v-16h-31z" /><R x={139} y={128} w={10} h={24} c={SEA} r={3} o={1} /></>,
  "nature-8": <><Bg c="#dcead0" /><F c="#9db8d9" d="M0 92l70-50 60 40 66-48 124 66v20H0z" /><F c="#5f8f7a" d="M0 108q90-22 180 0t140-6v78H0z" /><O x={288} y={48} r={52} c={DARKGREEN} /><O x={244} y={108} r={40} c={GREEN} /><O x={306} y={140} r={52} c={DARKGREEN} /><g transform="translate(62 180) scale(1.2) translate(-62 -180)"><Back x={62} c={BLUE} /></g><S c={BLUE} w={20} d="M104 152l40-14" /><S c={SKIN} w={14} d="M146 137l62-24" /><S c={SKIN} w={6} d="M208 113l24-18M210 114l30-6M208 118l26 6" /></>,
  "nature-9": <><Bg c={TAN} /><g transform="translate(160 100) scale(1.35) translate(-160 -112)"><F c={BLUE} d="M36 96L48 -10h96l-38 106zM214 -10h90v118q-62-8-90-118z" /><F c={BROWN} d="M36 180V92q30-10 70 0l24 34 116 16q34 8 30 38z" /><R x={30} y={162} w={252} h={18} c={INK} r={9} /><S c={CREAM} w={6} d="M110 108l60 30M104 130l66-22M132 106q-34-34 6-30t2 34" /><F c={SKIN} d="M190 20q-36 40-40 86l22 6q10-40 40-80zM96 16q28 40 34 74l-22 8q-4-38-34-66z" /></g></>,
  "market-6": <><Bg c={CREAM} /><R x={0} y={128} w={320} h={52} c={STONE} /><R x={16} y={88} w={88} h={42} c={BROWN} /><R x={216} y={88} w={88} h={42} c={BROWN} />{[60, 260].map((x) => <g key={x}>{[RED, ORANGE, GREEN, YELLOW, RED].map((c, i) => <O key={i} x={x - 24 + i * 12} y={86 - (i % 2) * 6} r={10} c={c} />)}</g>)}<F c={RED} d="M8 48h104l-12-30H20zM208 48h104l-12-30h-80z" /><Person x={160} y={146} s={1.3} c={BLUE} /><R x={172} y={112} w={22} h={18} c={TAN} r={5} />{[[18, 140, ORANGE], [56, 134, GREEN], [96, 144, RED], [132, 162, YELLOW]].map(([x, y, c]) => <O key={String(x)} x={Number(x)} y={Number(y)} r={24} c={String(c)} />)}<R x={-12} y={148} w={172} h={44} c={BROWN} r={10} /></>,
  "market-7": <><Bg c={CREAM} /><F c={RED} d="M20 0h280l12 32H8z" /><R x={0} y={152} w={320} h={28} c={STONE} /><Person x={55} y={166} s={1.7} c={BLUE} /><Person x={265} y={166} s={1.7} c={RED} /><R x={90} y={118} w={140} h={50} c={BROWN} />{range(6).map((i) => <O key={i} x={105 + i * 22} y={118} r={12} c={[ORANGE, GREEN, RED, YELLOW][i % 4]} />)}</>,
  "market-8": <><Bg c={CREAM} /><F c={RED} d="M148 12h152l12 26H136z" /><S c={BROWN} w={4} d="M152 38v82M296 38v82" /><Person x={232} y={104} s={0.9} /><R x={0} y={120} w={320} h={60} c={BROWN} />{range(7).map((i) => <O key={i} x={150 + i * 26} y={120} r={14} c={[ORANGE, GREEN, RED, YELLOW][i % 4]} />)}{range(5).map((i) => <O key={i} x={166 + i * 26} y={100} r={14} c={[RED, ORANGE, GREEN][i % 3]} />)}<F c={SKIN} d="M92 134q34-20 70-42l14 4-6 14-20 14 2 12-48 14z" /><O x={182} y={86} r={18} c={RED} /><Back x={56} c={BLUE} /></>,
  "market-9": <><Bg c={SKY} /><O x={160} y={92} r={45.0} c={SKIN} o={1} /><F c={INK} o={1} d="M115.0 88q6.0 -51.0 51.0 -45.0q39.0 3.0 39.0 45.0q-39.0 -27.0 -90.0 0z" /><O x={143.5} y={94} r={4.5} c={INK} o={1} /><O x={176.5} y={94} r={4.5} c={INK} o={1} /><S c={INK} w={2.5} o={1} d="M145.0 113.0q15.0 12.0 30.0 0" /><F c={RED} o={1} d="M80 0h60l-10 20z" /><O x={286} y={92} r={27} c={RED} o={1} /><O x={276} y={124} r={27} c={ORANGE} o={1} /><O x={249} y={151} r={27} c={GREEN} o={1} /><O x={208} y={170} r={27} c={YELLOW} o={1} /><O x={160} y={176} r={27} c={RED} o={1} /><O x={112} y={170} r={27} c={ORANGE} o={1} /><O x={71} y={151} r={27} c={GREEN} o={1} /><O x={44} y={124} r={27} c={YELLOW} o={1} /><O x={34} y={92} r={27} c={RED} o={1} /><O x={44} y={60} r={27} c={ORANGE} o={1} /><O x={71} y={33} r={27} c={GREEN} o={1} /><O x={112} y={14} r={27} c={YELLOW} o={1} /><O x={160} y={8} r={27} c={RED} o={1} /><O x={208} y={14} r={27} c={ORANGE} o={1} /><O x={249} y={33} r={27} c={GREEN} o={1} /><O x={276} y={60} r={27} c={YELLOW} o={1} /><O x={322} y={92} r={27} c={RED} o={1} /><O x={314} y={125} r={27} c={ORANGE} o={1} /><O x={291} y={155} r={27} c={GREEN} o={1} /><O x={255} y={179} r={27} c={YELLOW} o={1} /><O x={210} y={195} r={27} c={RED} o={1} /><O x={160} y={200} r={27} c={ORANGE} o={1} /><O x={110} y={195} r={27} c={GREEN} o={1} /><O x={65} y={179} r={27} c={YELLOW} o={1} /><O x={29} y={155} r={27} c={RED} o={1} /><O x={6} y={125} r={27} c={ORANGE} o={1} /><O x={-2} y={92} r={27} c={GREEN} o={1} /><O x={6} y={59} r={27} c={YELLOW} o={1} /><O x={29} y={29} r={27} c={RED} o={1} /><O x={65} y={5} r={27} c={ORANGE} o={1} /><O x={110} y={-11} r={27} c={GREEN} o={1} /><O x={160} y={-16} r={27} c={YELLOW} o={1} /><O x={210} y={-11} r={27} c={RED} o={1} /><O x={255} y={5} r={27} c={ORANGE} o={1} /><O x={291} y={29} r={27} c={GREEN} o={1} /><O x={314} y={59} r={27} c={YELLOW} o={1} /></>,
  "temple-6": <><Bg c="#3b2a22" /><R x={96} y={44} w={128} h={116} c={SKY} /><R x={118} y={96} w={84} h={40} c={CREAM} /><Roof x={160} y={96} w={84} /><R x={96} y={134} w={128} h={26} c={STONE} /><R x={82} y={44} w={16} h={116} c={RED} /><R x={222} y={44} w={16} h={116} c={RED} /><Roof x={160} y={44} w={196} /><R x={0} y={160} w={320} h={20} c={STONE} /><Person x={160} y={166} s={1.5} c={BLUE} /></>,
  "temple-7": <><Bg c={CREAM} /><R x={16} y={0} w={22} h={180} c={RED} r={0} o={1} /><R x={282} y={0} w={22} h={180} c={RED} r={0} o={1} /><F c={TAN} o={1} d="M180 180q6-46 46-46t46 46z" /><S c={BROWN} w={3} o={1} d="M214 134V98M226 134V90M238 134V100" /><O x={214} y={98} r={4} c={ORANGE} o={1} /><O x={226} y={90} r={4} c={ORANGE} o={1} /><O x={238} y={100} r={4} c={ORANGE} o={1} /><S c={STONE} w={6} o={1} d="M226 82q-18-18 0-32t-4-30" /><Person x={108} y={170} s={2} c={BLUE} /><S c={SKIN} w={9} o={1} d="M126 108l52-4" /><S c={BROWN} w={3} o={1} d="M178 104l36-6" /></>,
  "temple-8": <><Bg c={SKY} /><R x={60} y={44} w={200} h={76} c={CREAM} />{range(5).map((i) => <R key={i} x={72 + i * 42} y={44} w={10} h={76} c={RED} />)}<Roof x={160} y={44} w={220} /><R x={0} y={120} w={320} h={60} c={STONE} /><F c={BLUE} d="M94 180q4-72 66-74t66 74z" /><O x={160} y={82} r={24} c={SKIN} /><F c={INK} d="M136 78q4-28 24-26t24 26q-24-16-48 0z" /><F c={SKIN} d="M159 112q-18 12-16 46h16zM161 112q18 12 16 46h-16z" /><S c={BROWN} w={2} d="M160 116v40" /><O x={278} y={70} r={34} c={YELLOW} o={0.3} /><R x={260} y={92} w={36} h={92} c={RED} r={4} /><F c={YELLOW} d="M278 50q18 24 0 40-18-16 0-40z" /></>,
  "temple-9": <><Bg c={STONE} /><O x={160} y={96} r={88} c={BROWN} /><O x={160} y={96} r={76} c={SEA} o={1} /><g transform="translate(160 62) scale(1 -1)" opacity="0.85"><Roof x={0} y={-50} w={90} /></g><S c={WHITE} w={2} o={0.7} d="M110 130h60M150 146h70M104 108h30" /><O x={206} y={128} r={9} c={GREEN} o={1} /></>,
  "church-1": <><Bg c={SKY} /><Chapel x={160} y={176} s={0.94} /><R x={0} y={174} w={320} h={6} c={STONE} /></>,
  "church-2": <><Bg c={SKY} /><R x={0} y={112} w={320} h={68} c={STONE} /><S c={WHITE} w={2} o={0.7} d="M20 180l90-68M110 180l50-68M200 180l8-68M0 146h320" /><Chapel x={220} y={132} s={0.66} /><Tree x={44} y={128} s={1.2} /><Tree x={96} y={118} c={GREEN} /></>,
  "church-3": <><Bg c={STONE} /><S c={TAN} w={3} d="M0 44h80M240 44h80M0 92h80M240 92h80M0 140h80M240 140h80" /><F c={BROWN} d="M96 164V76q0-48 64-62 64 14 64 62v88z" /><S c={INK} w={4} d="M160 20v144" /><Cross x={160} y={34} c={CREAM} /><R x={0} y={164} w={320} h={16} c={TAN} /><Person x={160} y={170} s={1} c={BLUE} /></>,
  "church-4": <><Bg c="#3b2a22" /><F c={SKY} d="M96 160V88q0-52 64-68 64 16 64 68v72z" /><Chapel x={160} y={136} s={0.5} /><R x={96} y={136} w={128} h={24} c={STONE} /><R x={0} y={160} w={320} h={20} c={STONE} /><Walker x={146} y={168} s={1.4} c={BLUE} /></>,
  "church-5": <><Bg c={SKY} /><F c={CREAM} d="M0 8l262 90v18L0 176z" /><F c={STONE} d="M0 176l262-60h58v64H0z" />{[[30, 50, 86], [92, 70, 66], [146, 84, 48], [190, 93, 34], [226, 99, 22]].map(([x, y, h]) => <F key={x} c={SEA} d={`M${x} ${y + h}v${-h * 0.7}q0-${h * 0.3} ${h * 0.18}-${h * 0.3}q${h * 0.18} 4 ${h * 0.18} ${h * 0.34}v${h * 0.6}z`} />)}<Walker x={206} y={142} s={1.1} c={BLUE} /></>,
  "church-6": <><Bg c={SKY} /><R x={0} y={136} w={320} h={44} c={STONE} /><Chapel x={232} y={152} s={0.85} /><R x={62} y={134} w={96} h={8} c={BROWN} r={3} /><S c={BROWN} w={5} d="M72 142v24M148 142v24M66 134v-30" /><O x={108} y={84} r={11} c={INK} /><F c={BLUE} d="M92 134v-22q0-14 14-14t14 14v10h24v34h-10v-22z" /></>,
  "church-7": <><Bg c={INK} />{range(7).flatMap((column) => range(4).map((row) => <R key={`${column}-${row}`} x={8 + column * 44} y={8 + row * 42} w={40} h={38} c={[RED, SEA, YELLOW, GREEN, ORANGE][(column + row * 2) % 5]} r={4} />))}<O x={160} y={90} r={50} c={INK} /><O x={160} y={90} r={44} c={YELLOW} />{range(8).map((i) => <ellipse key={i} cx="160" cy="68" rx="10" ry="22" fill={i % 2 ? RED : SEA} transform={`rotate(${i * 45} 160 90)`} />)}<O x={160} y={90} r={10} c={CREAM} /></>,
  "church-8": <><Bg c={BROWN} /><S c={TAN} w={4} d="M30 12h120v156H30zM170 12h120v156H170zM48 30h84v52H48zM188 30h84v52h-84zM48 100h84v50H48zM188 100h84v50h-84z" /><S c={INK} w={5} d="M160 0v180" /><O x={160} y={84} r={14} c={YELLOW} /><S c={YELLOW} w={7} d="M160 94a20 20 0 1 0 0.1 0" />{[[18, 168, 34], [58, 150, 24], [16, 122, 22], [70, 182, 28]].map(([x, y, r]) => <O key={x} x={x} y={y} r={r} c={x % 4 ? GREEN : DARKGREEN} />)}</>,
  "church-9": <><Bg c={SEA} /><O x={232} y={50} r={20} c={WHITE} o={0.35} /><O x={256} y={56} r={14} c={WHITE} o={0.35} /><F c={INK} d="M36 180v-44l32-46 32 46v44z" /><Cross x={68} y={58} s={1.6} c={INK} /><O x={68} y={140} r={10} c={CREAM} /></>,
  "lake-6": <><Bg c={SKY} /><R x={0} y={78} w={320} h={62} c={SEA} r={0} o={1} /><R x={0} y={140} w={320} h={40} c={STONE} r={0} o={1} /><Tree x={30} y={142} s={1.3} c={DARKGREEN} /><Tree x={292} y={142} s={1.4} c={GREEN} /><Person x={107} y={170} s={1.3} c={BLUE} /></>,
  "lake-7": <><Bg c={SKY} /><R x={0} y={60} w={320} h={70} c={SEA} /><F c={DARKGREEN} d="M0 60q70-30 150-6t170-6v12z" /><R x={0} y={130} w={320} h={50} c="#dcead0" /><g transform="translate(-82 20) scale(0.95)"><R x={118} y={142} w={84} h={8} c={BROWN} r={3} /><S c={BROWN} w={5} d="M126 150v16M194 150v16M118 130h84" /><O x={154} y={96} r={9} c={INK} /><F c={RED} d="M143 142v-28q0-10 11-10t11 10v14h18v24h-9v-16h-31z" /></g></>,
  "lake-8": <><Bg c={SKY} /><R x={0} y={116} w={320} h={64} c={SEA} r={0} o={1} /><R x={0} y={150} w={320} h={30} c={TAN} r={0} o={1} /><R x={0} y={150} w={190} h={30} c={SEA} r={0} o={1} /><F c={BLUE} o={1} d="M196 150l6-44q-30-6-58 8l-6-8q34-28 70-20 30 8 26 34l-6 30z" /><O x={214} y={76} r={12} c={INK} o={1} /><F c={YELLOW} o={1} d="M118 122q14-10 22 0-10 10-22 0z" /></>,
  "lake-9": <><Bg c={SEA} /><g opacity="0.8"><O x={160} y={62} r={24} c={INK} o={1} /><F c={INK} o={1} d="M112 180q0-84 48-84t48 84z" /></g><S c={WHITE} w={4} o={0.6} d="M70 70q30-10 60 0t60 0 60 0M50 108q30-10 60 0t60 0 60 0 30 0M80 146q30-10 60 0t60 0 40 0" /></>,
  "landmark-6": <><Bg c={SKY} /><F c={BLUE} o={1} d="M126 130V36l34-30 34 30v94z" /><S c={WHITE} w={2} o={0.5} d="M126 56h68M126 80h68M126 104h68M160 36v94" /><R x={0} y={130} w={320} h={50} c={STONE} r={0} o={1} /><F c={TAN} o={1} d="M100 180l44-50h32l44 50z" /><Person x={160} y={168} s={1} c={RED} /></>,
  "landmark-7": <><Bg c={SKY} /><F c={BLUE} d="M262 164V34l29-24 29 24v130z" /><S c={WHITE} w={2} o={0.5} d="M262 60h58M262 94h58M262 128h58M291 34v130" /><R x={0} y={164} w={320} h={16} c={STONE} /><Person x={62} y={172} s={1.2} /><S c={INK} w={2} o={0.6} d="M76 106l18-12M110 84l18-12M144 62l18-12" /></>,
  "landmark-8": <><Bg c={SKY} /><g transform="translate(160 134) scale(0.7) translate(-160 -150)"><F c={BLUE} d="M126 150V52l34-28 34 28v98z" /><S c={WHITE} w={2} o={0.5} d="M126 74h68M126 100h68M126 126h68M160 26v124" /></g><R x={0} y={134} w={320} h={46} c={STONE} /><S c={SKIN} w={18} d="M92 180V30h56" /><S c={SKIN} w={18} d="M228 0v146h-56" /></>,
  "landmark-9": <><Bg c={STONE} /><S c={TAN} w={3} o={1} d="M0 36h320" /><S c={TAN} w={3} o={1} d="M0 84h320" /><S c={TAN} w={3} o={1} d="M0 132h320" /><S c={TAN} w={3} o={1} d="M60 36v48M100 84v48" /><S c={TAN} w={3} o={1} d="M150 36v48M190 84v48" /><S c={TAN} w={3} o={1} d="M240 36v48M280 84v48" /><g transform="translate(52 -10)"><F c={SKIN} o={1} d="M330 130l-96-14q-24-2-44-18l-34-16q-8-10 4-12l38 8-30-24q-2-12 12-8l42 24q20 4 34 2l80 12z" /></g></>,
  "general-6": <><Bg c={SKY} /><R x={0} y={120} w={320} h={60} c={STONE} r={0} o={1} /><R x={20} y={44} w={60} h={86} c={TAN} r={0} o={1} /><R x={240} y={44} w={60} h={86} c={TAN} r={0} o={1} /><F c={RED} o={1} d="M12 46l38-28 38 28zM232 46l38-28 38 28z" /><F c={TAN} d="M80 180l66-60h28l66 60z" /><Person x={160} y={156} s={1.2} c={BLUE} /><O x={160} y={180} r={3} c={BROWN} o={1} /><O x={160} y={173} r={3} c={BROWN} o={1} /><O x={160} y={166} r={3} c={BROWN} o={1} /></>,
  "general-7": <><Bg c={SKY} /><R x={0} y={128} w={320} h={52} c="#dcead0" /><Tree x={52} y={134} s={1.6} /><Tree x={268} y={134} s={1.6} c={GREEN} /><Person x={160} y={162} s={1.5} c={BLUE} /><S c={INK} w={4} d="M118 150q42 30 84 0M196 142l8 10-13 2" /></>,
  "general-8": <><Bg c={CREAM} /><R x={0} y={140} w={320} h={40} c={TAN} r={0} o={1} /><R x={176} y={106} w={110} h={40} c={BROWN} r={4} o={1} /><Cup x={206} y={106} s={0.7} /><O x={248} y={94} r={14} c={RED} o={1} /><Person x={108} y={168} s={1.9} c={BLUE} /><S c={SKIN} w={8} o={1} d="M126 108h58" /></>,
  "general-9": <><Bg c={SKY} /><R x={0} y={130} w={320} h={50} c={STONE} /><R x={120} y={66} w={80} h={66} c={TAN} /><F c={RED} d="M110 68l50-32 50 32z" /><Person x={170} y={154} s={0.9} c={BLUE} />{[[10, 20, 66], [30, 110, 50], [0, 180, 60], [310, 14, 58], [304, 108, 46], [330, 180, 66], [96, -14, 44], [172, -24, 46], [246, -12, 44], [92, 196, 40], [164, 206, 44], [240, 196, 40]].map(([x, y, r], i) => <O key={`${x}-${y}`} x={x} y={y} r={r} c={i % 2 ? GREEN : DARKGREEN} />)}</>,
};

export function ShotFrame({ id }: { id: ShotId }) {
  return (
    <svg viewBox="0 0 320 180" aria-hidden="true" className="block aspect-video w-full">
      {ART[id]}
    </svg>
  );
}
