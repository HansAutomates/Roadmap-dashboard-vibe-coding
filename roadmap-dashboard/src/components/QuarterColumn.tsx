import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Card, QuarterBlock } from "../types/roadmap";
import { RoadmapCard } from "./RoadmapCard";

type Props = {
  quarter: QuarterBlock;
  cards: Record<string, Card>;
  onCycleNoteChange: (quarterId: string, note: string) => void;
  onCardTitleChange: (cardId: string, title: string) => void;
  onAddCard: () => void;
};

export function QuarterColumn({
  quarter,
  cards,
  onCycleNoteChange,
  onCardTitleChange,
  onAddCard,
}: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: quarter.id });

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-[220px] w-[200px] shrink-0 flex-col rounded-xl border border-white/80 bg-black/40 p-2 shadow-[0_0_20px_rgba(255,255,255,0.06)] transition-colors ${
        isOver ? "ring-1 ring-cyan-400/60" : ""
      }`}
    >
      <div className="mb-2 border-b border-white/15 pb-2">
        <div className="text-center text-xs font-bold tracking-widest text-white">{quarter.label}</div>
        <label className="mt-1 block text-[10px] uppercase tracking-wide text-white/50">12 semanas</label>
        <input
          type="text"
          value={quarter.cycleNote}
          onChange={(e) => onCycleNoteChange(quarter.id, e.target.value)}
          className="mt-0.5 w-full rounded-md border border-white/20 bg-black/60 px-2 py-1 text-[11px] text-cyan-200/90 outline-none focus:border-cyan-400/50"
        />
      </div>

      <SortableContext items={quarter.cardIds} strategy={verticalListSortingStrategy}>
        <div className="flex flex-1 flex-col gap-2">
          {quarter.cardIds.map((id) => {
            const c = cards[id];
            if (!c) return null;
            return <RoadmapCard key={id} card={c} onTitleChange={(t) => onCardTitleChange(id, t)} />;
          })}
        </div>
      </SortableContext>

      <button
        type="button"
        onClick={onAddCard}
        className="mt-2 rounded-lg border border-dashed border-white/35 py-2 text-xs font-medium text-white/70 transition hover:border-cyan-400/50 hover:text-cyan-200"
      >
        + Meta
      </button>
    </div>
  );
}
