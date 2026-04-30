import {
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useRoadmapStore } from "../state/roadmapStore";

function StairRow({
  id,
  label,
  completed,
  indexFromBottom,
  onLabelChange,
  onToggle,
}: {
  id: string;
  label: string;
  completed: boolean;
  indexFromBottom: number;
  onLabelChange: (v: string) => void;
  onToggle: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      className="flex items-center gap-3 py-3"
      style={{
        ...style,
        paddingLeft: `${indexFromBottom * 52}px`,
      }}
    >
      <div
        className="flex cursor-grab touch-none items-center justify-center rounded border border-white/25 px-1.5 py-3 text-white/50 hover:border-cyan-400/40 hover:text-cyan-200"
        {...attributes}
        {...listeners}
        title="Arrastrar nivel"
        aria-label="Arrastrar nivel"
      >
        <span className="text-lg leading-none">⋮⋮</span>
      </div>

      <button
        type="button"
        onClick={onToggle}
        className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border-2 border-white/90 shadow-[0_0_18px_rgba(255,255,255,0.12)] transition hover:shadow-glow ${
          completed ? "border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.45)]" : ""
        }`}
        aria-pressed={completed}
        title="Marcar completado"
      >
        {completed ? (
          <svg
            viewBox="0 0 24 24"
            className="h-8 w-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]"
            aria-hidden
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : (
          <span className="text-[10px] font-medium uppercase tracking-wide text-white/35">□</span>
        )}
      </button>

      <input
        type="text"
        value={label}
        onChange={(e) => onLabelChange(e.target.value)}
        className="min-w-0 flex-1 bg-transparent text-right text-sm font-semibold uppercase tracking-wide text-white outline-none placeholder:text-white/30 sm:text-base"
        placeholder="Etiqueta del nivel…"
      />
    </div>
  );
}

export function StaircaseView() {
  const steps = useRoadmapStore((s) => s.staircaseSteps);
  const updateStairLabel = useRoadmapStore((s) => s.updateStairLabel);
  const toggleStairComplete = useRoadmapStore((s) => s.toggleStairComplete);
  const reorderStaircase = useRoadmapStore((s) => s.reorderStaircase);
  const addStairStep = useRoadmapStore((s) => s.addStairStep);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = steps.findIndex((s) => s.id === active.id);
    const newIndex = steps.findIndex((s) => s.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    reorderStaircase(oldIndex, newIndex);
  };

  const ids = steps.map((s) => s.id);

  return (
    <div className="relative mx-auto max-w-2xl py-6">
      <div className="pointer-events-none absolute right-0 top-0 opacity-50">
        <svg width="40" height="40" viewBox="0 0 48 48" className="text-cyan-300 drop-shadow-glow">
          <path fill="currentColor" d="M24 4l6 14h14l-11 9 4 15-13-9-13 9 4-15-11-9h14z" opacity="0.85" />
        </svg>
      </div>

      <p className="mb-6 text-center text-sm text-white/45">
        Jerarquía de metas (abajo → arriba). Arrastra ⋮⋮ para reordenar.
      </p>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col-reverse gap-1">
            {steps.map((step, i) => (
              <StairRow
                key={step.id}
                id={step.id}
                label={step.label}
                completed={step.completed}
                indexFromBottom={i}
                onLabelChange={(v) => updateStairLabel(step.id, v)}
                onToggle={() => toggleStairComplete(step.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={addStairStep}
          className="rounded-lg border border-dashed border-white/35 px-6 py-2 text-sm text-white/70 hover:border-cyan-400/50 hover:text-cyan-200"
        >
          + Nivel en la escalera
        </button>
      </div>
    </div>
  );
}
