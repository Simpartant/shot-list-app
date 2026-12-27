import { howFor, needsStand, transitionsAt, type Crew } from "@/lib/shots/shooting";
import type { Shot } from "@/lib/shots/suggestions";

type Props = { shots: Shot[]; shot: Shot; crew: Crew; howFirst?: boolean };

export function ShotHow({ shots, shot, crew, howFirst }: Props) {
  const { start, out, nextNumber } = transitionsAt(shots, shot);
  return (
    <>
      <dl className="flex flex-col">
        <div>
          <dt className="mt-3 text-sm font-semibold text-muted">Quay gì</dt>
          <dd className="text-lg">{shot.what}</dd>
        </div>
        <div className={howFirst ? "order-first" : ""}>
          <dt className="mt-3 text-sm font-semibold text-muted">Cách quay</dt>
          <dd>{howFor(shot, crew)}</dd>
        </div>
      </dl>
      {crew === "solo" && needsStand(shot, crew) && (
        <p className="mt-2 inline-block rounded-md bg-gold px-2 py-0.5 text-sm font-semibold text-ink">Cần chỗ kê máy</p>
      )}
      {(start || out) && (
        <div className="mt-3 rounded-lg border-2 border-plum bg-white p-3 text-sm">
          <p className="font-semibold text-plum">Chuyển cảnh</p>
          {start && <p className="mt-1">Đầu cảnh: {start}</p>}
          {out?.end && <p className="mt-1">Cuối cảnh: {out.end}</p>}
          {out && (
            <p className="mt-1 text-muted">
              Sang cảnh {nextNumber}: {out.name}. {out.edit}
            </p>
          )}
        </div>
      )}
    </>
  );
}
