import { COMPOSITIONS } from "@/lib/shots/compositions";
import type { ShotSection } from "@/lib/shots/order";
import type { Crew } from "@/lib/shots/shooting";
import type { Shot } from "@/lib/shots/suggestions";
import { CompositionOverlay } from "./composition-guide";
import { ShotFrame } from "./shot-frame";
import { ShotHow } from "./shot-how";

type Props = { location: string; story: string; shots: Shot[]; groups: ShotSection[]; crew: Crew; guides: boolean };

export function PrintSheet({ location, story, shots, groups, crew, guides }: Props) {
  return (
    <div data-testid="print-sheet" className="hidden text-ink [-webkit-print-color-adjust:exact] [print-color-adjust:exact] print:block">
      <h1 className="font-display text-2xl font-extrabold">{story}</h1>
      <p className="break-words">{location}</p>
      <p className="text-sm">
        {shots.length} cảnh · Tổng khoảng {shots.reduce((sum, shot) => sum + shot.seconds, 0)} giây · {crew === "solo" ? "Một mình" : "Có người quay giúp"}
      </p>
      {groups.flatMap((group) => group.shots.map((shot, first) => (
        <article key={shot.id} className="mt-2 break-inside-avoid border-t border-muted pt-2 text-xs [&_.mt-3]:mt-1 [&_.p-3]:p-1.5 [&_.text-sm]:text-xs [&_dd]:text-xs">
          {first === 0 && group.title && <h3 className="mb-1 text-sm font-semibold text-plum">{group.title}</h3>}
          <div className="grid grid-cols-[minmax(0,1fr)_14rem] items-start gap-3">
            <div>
              <h2 className="flex items-center gap-2 font-display text-base font-extrabold">
                <span aria-hidden="true" className="inline-block size-3.5 shrink-0 rounded-sm border-2 border-ink" />
                {shots.indexOf(shot) + 1}. {shot.title}
              </h2>
              <p className="text-muted">
                {shot.size} · {shot.angle} · {shot.seconds} giây
              </p>
              <ShotHow shots={shots} shot={shot} crew={crew} />
            </div>
            <div>
              <div className="relative overflow-hidden rounded">
                <ShotFrame id={shot.id} />
                {guides && <CompositionOverlay shot={shot} />}
              </div>
              <p className="mt-1">
                <span className="font-semibold">Bố cục: {COMPOSITIONS[shot.layout].name}.</span> {shot.composition}
              </p>
            </div>
          </div>
        </article>
      )))}
    </div>
  );
}
