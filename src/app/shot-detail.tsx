import type { Ref } from "react";
import type { Shot } from "@/lib/shots/suggestions";
import { CompositionNote, ThirdsGrid } from "./composition-guide";
import { ShotFrame } from "./shot-frame";

const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum";

type Props = {
  shot: Shot;
  number: number;
  done: boolean;
  grid: boolean;
  headingRef: Ref<HTMLHeadingElement>;
  onGrid: () => void;
  onToggle: () => void;
};

export function ShotDetail({ shot, number, done, grid, headingRef, onGrid, onToggle }: Props) {
  return (
    <article aria-labelledby="shot-title">
      {/* Màn thấp thì thu hình lại để tên và thông số vẫn nằm trong khung nhìn. */}
      <div className="rounded-xl bg-screen p-2 sm:p-3 lg:mx-auto lg:max-w-[max(24rem,calc((100dvh-28rem)*16/9))]">
        <div className="relative overflow-hidden rounded">
          <ShotFrame id={shot.id} />
          {grid && <ThirdsGrid />}
        </div>
      </div>
      <h3 id="shot-title" ref={headingRef} tabIndex={-1} className={`${focus} mt-3 font-display text-2xl font-extrabold text-balance max-lg:sr-only`}>
        {number}. {shot.title}
      </h3>
      <p className="mt-1 text-sm text-muted max-lg:sr-only">
        {shot.size} · {shot.angle} · {shot.seconds} giây
      </p>
      <dl>
        <dt className="mt-3 text-sm font-semibold text-muted">Quay gì</dt>
        <dd className="text-lg">{shot.what}</dd>
        <dt className="mt-3 text-sm font-semibold text-muted">Cách quay</dt>
        <dd>{shot.how}</dd>
      </dl>
      <CompositionNote id={shot.layout} note={shot.composition} />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" onClick={onToggle} className={`${focus} h-12 cursor-pointer rounded-lg px-5 font-semibold ${done ? "border-2 border-plum text-plum" : "bg-gold text-ink"}`}>
          {done ? "Bỏ dấu đã quay" : "Đánh dấu đã quay"}
        </button>
        <button type="button" aria-pressed={grid} onClick={onGrid} className={`${focus} group flex min-h-11 cursor-pointer items-center gap-2 rounded-lg text-sm font-medium`}>
          <span aria-hidden="true" className="flex h-6 w-10 shrink-0 items-center rounded-full bg-muted p-0.5 group-aria-pressed:justify-end group-aria-pressed:bg-plum">
            <span className="size-5 rounded-full bg-white" />
          </span>
          Lưới một phần ba trên mọi hình
        </button>
      </div>
    </article>
  );
}
