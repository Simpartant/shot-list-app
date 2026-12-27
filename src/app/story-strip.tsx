import type { Group, Shot, ShotId } from "@/lib/shots/suggestions";
import type { Filter } from "@/lib/shots/view";

const GROUPS: [Group, string, string][] = [
  ["intro", "Giới thiệu", "bg-intro"],
  ["wide", "Toàn", "bg-wide"],
  ["medium", "Trung", "bg-medium"],
  ["close", "Cận", "bg-close"],
  ["special", "Đặc biệt", "bg-special"],
];
const color = Object.fromEntries(GROUPS.map(([group, , bg]) => [group, bg])) as Record<Group, string>;
const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white";

type Props = {
  shots: Shot[];
  done: ReadonlySet<ShotId>;
  selected: ShotId | null;
  filter: Filter;
  onSelect: (shot: Shot) => void;
  onFilter: (filter: Filter) => void;
};

/** Thanh thời lượng của câu chuyện: mỗi đoạn là một cảnh, rộng theo số giây. */
export function StoryStrip({ shots, done, selected, filter, onSelect, onFilter }: Props) {
  return (
    <>
      <div role="group" aria-label="Thanh câu chuyện" className="mt-3 flex gap-0.5">
        {shots.map((shot, i) => (
          <button
            key={shot.id}
            type="button"
            aria-current={shot.id === selected || undefined}
            aria-label={`Cảnh ${i + 1}: ${shot.title}, ${shot.seconds} giây${done.has(shot.id) ? ", đã quay" : ""}`}
            onClick={() => onSelect(shot)}
            style={{ flexGrow: shot.seconds }}
            className={`${color[shot.group]} ${focus} flex h-11 min-w-6 basis-0 cursor-pointer flex-col items-center justify-center rounded text-sm leading-none font-semibold text-ink aria-[current]:ring-3 aria-[current]:ring-white aria-[current]:ring-inset`}
          >
            {i + 1}
            {done.has(shot.id) && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Lọc theo nhóm cảnh" className="mt-3 flex flex-wrap gap-2">
        {GROUPS.map(([group, label, bg]) => (
          <button
            key={group}
            type="button"
            aria-pressed={filter === group}
            onClick={() => onFilter(filter === group ? "all" : group)}
            className={`${focus} flex min-h-8 cursor-pointer items-center gap-2 rounded-full border border-white/50 px-3 text-sm aria-pressed:border-white aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:text-ink`}
          >
            <span aria-hidden="true" className={`${bg} size-2.5 rounded-sm`} />
            {label}
            {filter === group && <span aria-hidden="true">✕</span>}
          </button>
        ))}
      </div>
    </>
  );
}
