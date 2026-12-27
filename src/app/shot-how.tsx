import { howFor, needsStand, type Crew } from "@/lib/shots/shooting";
import type { Shot } from "@/lib/shots/suggestions";
import { TRANSITIONS } from "@/lib/shots/transitions";

export function ShotHow({ shots, shot, crew }: { shots: Shot[]; shot: Shot; crew: Crew }) {
  const at = shots.indexOf(shot);
  const before = shots[at - 1]?.next;
  const start = before && TRANSITIONS[before].start;
  const out = shot.next && TRANSITIONS[shot.next];
  return (
    <>
      <dl>
        <dt className="mt-3 text-sm font-semibold text-muted">Quay gì</dt>
        <dd className="text-lg">{shot.what}</dd>
        <dt className="mt-3 text-sm font-semibold text-muted">Cách quay</dt>
        <dd>{howFor(shot, crew)}</dd>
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
              Sang cảnh {at + 2}: {out.name}. {out.edit}
            </p>
          )}
        </div>
      )}
    </>
  );
}
