import type { Ref } from "react";
import type { Shot } from "@/lib/shots/suggestions";
import type { Crew } from "@/lib/shots/shooting";
import { CompositionNote, CompositionOverlay } from "./composition-guide";
import { ShotFrame } from "./shot-frame";
import { ShotHow } from "./shot-how";

const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum";

type Props = {
  shots: Shot[];
  shot: Shot;
  crew: Crew;
  number: number;
  guides: boolean;
  headingRef: Ref<HTMLHeadingElement>;
};

export function ShotDetail({ shots, shot, crew, number, guides, headingRef }: Props) {
  return (
    <article aria-labelledby="shot-title">
      <div className="rounded-xl bg-screen p-2 sm:p-3 lg:max-w-[max(24rem,calc((100dvh-28rem)*16/9))]">
        <div className="relative overflow-hidden rounded">
          <ShotFrame id={shot.id} />
          {guides && <CompositionOverlay shot={shot} />}
        </div>
      </div>
      <h3 id="shot-title" ref={headingRef} tabIndex={-1} className={`${focus} mt-3 font-display text-2xl font-extrabold text-balance max-lg:sr-only`}>
        {number}. {shot.title}
      </h3>
      <p className="mt-1 text-sm text-muted">
        {shot.size} · {shot.angle} · {shot.seconds} giây
      </p>
      <ShotHow shots={shots} shot={shot} crew={crew} />
      <CompositionNote id={shot.layout} note={shot.composition} />
    </article>
  );
}
