import { COMPOSITIONS } from "@/lib/shots/compositions";
import type { ShotSection } from "@/lib/shots/order";
import { howFor, needsStand, transitionsAt, type Crew } from "@/lib/shots/shooting";
import type { Group, Shot } from "@/lib/shots/suggestions";
import { CompositionOverlay } from "./composition-guide";
import { ShotFrame } from "./shot-frame";

const BADGE: Record<Group, string> = {
  intro: "bg-intro",
  wide: "bg-wide",
  medium: "bg-medium",
  close: "bg-close",
  special: "bg-special",
};

type Props = { location: string; story: string; shots: Shot[]; groups: ShotSection[]; crew: Crew; guides: boolean };

export function PrintSheet({ location, story, shots, groups, crew, guides }: Props) {
  const number = (shot: Shot) => shots.indexOf(shot) + 1;
  const stand = (shot: Shot) => crew === "solo" && needsStand(shot, crew);
  const badge = (shot: Shot) => (
    <span className={`${BADGE[shot.group]} inline-flex size-[7mm] shrink-0 items-center justify-center rounded-full text-[12pt] font-bold`}>{number(shot)}</span>
  );

  return (
    <div data-testid="print-sheet" className="hidden text-[11pt] leading-snug text-ink [-webkit-print-color-adjust:exact] [print-color-adjust:exact] print:block">
      <header className="rounded-[4mm] bg-plum p-[6mm] text-white">
        <h1 className="font-display text-[24pt] leading-tight font-extrabold">{story}</h1>
        <p className="text-[14pt] break-words">{location}</p>
        <p className="mt-[2mm] font-semibold text-gold">
          {shots.length} cảnh · Tổng khoảng {shots.reduce((sum, shot) => sum + shot.seconds, 0)} giây · {crew === "solo" ? "Một mình" : "Có người quay giúp"}
        </p>
      </header>

      <div className="break-after-page">
        {groups.map((group) => (
          <section key={group.title ?? "video"} className="mt-[6mm]">
            <p className="font-bold text-plum">{group.title ?? "Danh sách quay"}</p>
            <ul>
              {group.shots.map((shot) => (
                <li key={shot.id} className="flex break-inside-avoid items-center gap-[4mm] border-b border-muted/40 py-[2.5mm]">
                  <span aria-hidden="true" className="size-[6mm] shrink-0 rounded-[1mm] border-2 border-ink" />
                  {badge(shot)}
                  <span className="min-w-0 flex-1 text-[13pt] font-semibold">{shot.title}</span>
                  <span className="text-muted">
                    {shot.size} · {shot.seconds} giây{stand(shot) && " · Kê máy"}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {groups.flatMap((group) =>
        group.shots.map((shot, first) => {
          const { start, out, nextNumber } = transitionsAt(shots, shot);
          return (
            <article key={shot.id} className="mb-[3mm] break-inside-avoid rounded-[3mm] border border-muted/50 p-[3mm]">
              {first === 0 && group.title && <p className="mb-[2mm] font-bold text-plum">{group.title}</p>}
              <h2 className="flex items-center gap-[3mm] font-display text-[15pt] font-extrabold">
                {badge(shot)}
                <span className="sr-only">. </span>
                {shot.title}
              </h2>
              <p className="text-[10pt] text-muted">
                {shot.size} · {shot.angle} · {shot.seconds} giây
                {stand(shot) && <span className="ml-[2mm] rounded-[1mm] bg-gold px-[2mm] font-semibold text-ink">Cần chỗ kê máy</span>}
              </p>
              <div className="mt-[2mm] grid grid-cols-[66mm_minmax(0,1fr)] items-start gap-[4mm]">
                <div>
                  <div className="relative overflow-hidden rounded-[2mm]">
                    <ShotFrame id={shot.id} />
                    {guides && <CompositionOverlay shot={shot} />}
                  </div>
                  <p className="mt-[1.5mm] text-[9.5pt] text-muted">
                    Bố cục: {COMPOSITIONS[shot.layout].name}. {shot.composition}
                  </p>
                </div>
                <div>
                  <p className="text-[12pt] font-semibold">{shot.what}</p>
                  <p className="mt-[2mm]">{howFor(shot, crew)}</p>
                </div>
              </div>
              {(start || out) && (
                <div className="mt-[2mm] rounded-[2mm] bg-ground px-[3mm] py-[1mm] text-[9.5pt]">
                  {start && <p><span className="font-semibold">Đầu cảnh:</span> {start}</p>}
                  {out?.end && <p><span className="font-semibold">Cuối cảnh:</span> {out.end}</p>}
                  {out && (
                    <p>
                      <span className="font-semibold">Dựng sang cảnh {nextNumber}:</span> {out.name}. {out.edit}
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        }),
      )}
    </div>
  );
}
