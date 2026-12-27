import { useId, useState, type ReactNode } from "react";
import { COMPOSITIONS, type CompositionId } from "@/lib/shots/compositions";
import { guideFor } from "@/lib/shots/guides";
import type { Shot } from "@/lib/shots/suggestions";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2 } as const;
const dot = (x: number, y: number, r = 5) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="currentColor" />;

const DIAGRAMS: Record<CompositionId, ReactNode> = {
  thirds: <><path {...line} strokeWidth={1} d="M32 0v54M64 0v54M0 18h96M0 36h96" />{dot(64, 18)}</>,
  center: <><path {...line} strokeDasharray="3 3" d="M48 0v54" />{dot(48, 27, 9)}<path {...line} d="M14 12v30M82 12v30" /></>,
  leading: <><path {...line} d="M8 54L44 20M88 54L52 20" />{dot(48, 14)}</>,
  diagonal: <><path {...line} d="M8 48L88 6" />{dot(24, 40)}{dot(48, 27)}{dot(72, 14)}</>,
  frame: <><path {...line} strokeWidth={6} d="M22 54V14q26-16 52 0v40" />{dot(48, 32, 7)}</>,
  layers: <><path {...line} d="M0 20l24-10 30 12 42-14" />{dot(54, 30, 7)}<path fill="currentColor" d="M0 54V34q22-6 34 20z" /></>,
  space: <>{dot(20, 34, 7)}<path {...line} d="M34 34h22m-6-5l6 5-6 5" /></>,
  fill: <path fill="currentColor" d="M4 4h26v21H4zm31 0h26v21H35zm31 0h26v21H66zM4 29h26v21H4zm31 0h26v21H35zm31 0h26v21H66z" />,
  triangle: <><path {...line} strokeDasharray="3 3" d="M48 12L76 42H20z" />{dot(48, 12)}{dot(76, 42)}{dot(20, 42)}</>,
};

const GUIDE_STROKES = [["#ffffff", 4], ["#1d0f2b", 1.5]] as const;

export function CompositionOverlay({ shot, thumbnail = false }: { shot: Pick<Shot, "id" | "layout">; thumbnail?: boolean }) {
  const { path, areas } = guideFor(shot.id, shot.layout);
  const stroke = thumbnail ? undefined : "non-scaling-stroke";
  return (
    <>
      <svg data-testid="composition-overlay" data-layout={shot.layout} viewBox="0 0 320 180" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        {GUIDE_STROKES.map(([color, width]) => (
          <g key={color} stroke={color} strokeWidth={width} fill="none">
            {path && <path d={path} vectorEffect={stroke} />}
            {areas.map(({ label, x, y, w, h }) => (
              <rect key={label} x={x} y={y} width={w} height={h} rx="6" strokeDasharray="7 5" vectorEffect={stroke} />
            ))}
          </g>
        ))}
      </svg>
      {!thumbnail &&
        areas.map(({ label, x, y }) => (
          <span key={label} aria-hidden="true" style={{ left: `${x / 3.2}%`, top: `${y / 1.8}%` }} className="pointer-events-none absolute m-0.5 rounded bg-white px-1 text-[11px] leading-4 font-bold text-ink">
            {label}
          </span>
        ))}
    </>
  );
}

export function CompositionNote({ id, note }: { id: CompositionId; note: string }) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  const { name, what, how } = COMPOSITIONS[id];
  return (
    <div className="mt-2 text-sm">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? panel : undefined}
        onClick={() => setOpen(!open)}
        className="min-h-11 text-left font-semibold text-plum underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum"
      >
        Bố cục: {name}
      </button>
      <p className="-mt-2 text-muted">{note}</p>
      {open && (
        <div id={panel} className="mt-2 rounded-lg border-2 border-plum bg-white p-3">
          <svg viewBox="0 0 96 54" aria-hidden="true" className="aspect-video w-32 rounded border border-plum bg-white text-ink">
            {DIAGRAMS[id]}
          </svg>
          <p className="mt-2">{what}</p>
          <p className="mt-2 text-xs font-bold text-muted">Cách làm trên điện thoại</p>
          <p>{how}</p>
        </div>
      )}
    </div>
  );
}
