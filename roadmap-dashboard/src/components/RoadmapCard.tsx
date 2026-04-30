import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card } from "../types/roadmap";
import { WireIcon } from "./WireIcon";

type Props = {
  card: Card;
  onTitleChange: (title: string) => void;
};

export function RoadmapCard({ card, onTitleChange }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.55 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group flex items-center gap-3 rounded-xl border border-white/90 bg-black px-3 py-2.5 shadow-glow-sm"
      {...attributes}
    >
      <div
        className="cursor-grab touch-none active:cursor-grabbing"
        {...listeners}
        title="Arrastrar"
      >
        <WireIcon />
      </div>
      <input
        type="text"
        value={card.title}
        onChange={(e) => onTitleChange(e.target.value)}
        className="min-w-0 flex-1 bg-transparent text-sm font-medium text-white outline-none placeholder:text-white/40 focus:ring-0"
        placeholder="Escribe la meta…"
        aria-label="Texto de la meta"
      />
    </div>
  );
}
