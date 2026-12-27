"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Crew } from "@/lib/shots/shooting";
import { Choice } from "./choice";

const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum";

type Props = {
  crew: Crew;
  onCrew: (crew: Crew) => void;
  guides: boolean;
  onGuides: () => void;
  onClose: () => void;
  children?: ReactNode;
};

export function OptionsSheet({ crew, onCrew, guides, onGuides, onClose, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current!;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
  }, []);

  function dismiss() {
    const dialog = dialogRef.current!;
    if (dialog.close) dialog.close();
    else onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="options-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && dismiss()}
      className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[90dvh] w-full max-w-none rounded-t-3xl bg-white p-0 text-ink backdrop:bg-screen/60 lg:inset-0 lg:m-auto lg:h-fit lg:w-96 lg:rounded-3xl print:hidden"
    >
      <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between">
          <h2 id="options-title" className="font-display text-xl font-extrabold">
            Tùy chọn
          </h2>
          <button type="button" onClick={dismiss} className={`${focus} min-h-11 cursor-pointer rounded-lg px-3 font-semibold text-plum`}>
            Xong
          </button>
        </div>
        <div className="mt-4">
          <Choice name="crew" legend="Người quay" options={[["solo", "Một mình"], ["duo", "Có người quay giúp"]]} value={crew} onChange={onCrew} />
        </div>
        <button type="button" aria-pressed={guides} onClick={onGuides} className={`${focus} group mt-4 flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-lg text-left`}>
          Đường bố cục trên hình
          <span aria-hidden="true" className="flex h-6 w-10 shrink-0 items-center rounded-full bg-muted p-0.5 group-aria-pressed:justify-end group-aria-pressed:bg-plum">
            <span className="size-5 rounded-full bg-white" />
          </span>
        </button>
        {children}
      </div>
    </dialog>
  );
}
