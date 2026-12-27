"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { ShootOrder } from "@/lib/shots/order";
import type { Crew } from "@/lib/shots/shooting";

const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum";

function Choice<Value extends string>({ name, legend, options, value, onChange }: {
  name: string;
  legend: string;
  options: [Value, string][];
  value: Value;
  onChange: (value: Value) => void;
}) {
  return (
    <fieldset className="mt-4">
      <legend className="mb-1.5 text-sm font-semibold text-muted">{legend}</legend>
      <div className="flex rounded-lg bg-ground p-0.5">
        {options.map(([option, label]) => (
          <label key={option} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-md px-2 text-center text-sm has-checked:bg-white has-checked:font-semibold has-checked:shadow has-focus-visible:outline-3 has-focus-visible:outline-plum">
            <input type="radio" name={name} checked={value === option} onChange={() => onChange(option)} className="sr-only" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type Props = {
  crew: Crew;
  onCrew: (crew: Crew) => void;
  order: ShootOrder;
  onOrder: (order: ShootOrder) => void;
  guides: boolean;
  onGuides: () => void;
  onClose: () => void;
  children?: ReactNode;
};

export function OptionsSheet({ crew, onCrew, order, onOrder, guides, onGuides, onClose, children }: Props) {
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
        <Choice name="crew" legend="Người quay" options={[["solo", "Một mình"], ["duo", "Có người quay giúp"]]} value={crew} onChange={onCrew} />
        <Choice name="order" legend="Thứ tự quay" options={[["video", "Theo video"], ["easy", "Đỡ mất công"]]} value={order} onChange={onOrder} />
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
