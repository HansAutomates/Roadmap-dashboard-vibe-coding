import {
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useMemo } from "react";
import { useRoadmapStore } from "../state/roadmapStore";
import type { YearBlock } from "../types/roadmap";
import { YearColumn } from "./YearColumn";

function findContainer(cardOrQuarterId: string, years: YearBlock[]): string | null {
  for (const y of years) {
    for (const q of y.quarters) {
      if (q.id === cardOrQuarterId) return q.id;
      if (q.cardIds.includes(cardOrQuarterId)) return q.id;
    }
  }
  return null;
}

export function ColumnsView() {
  const years = useRoadmapStore((s) => s.years);
  const cards = useRoadmapStore((s) => s.cards);
  const setQuarterCardIds = useRoadmapStore((s) => s.setQuarterCardIds);
  const updateYearLabel = useRoadmapStore((s) => s.updateYearLabel);
  const updateQuarterCycleNote = useRoadmapStore((s) => s.updateQuarterCycleNote);
  const updateCardTitle = useRoadmapStore((s) => s.updateCardTitle);
  const addCard = useRoadmapStore((s) => s.addCard);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const quarterMap = useMemo(() => {
    const m = new Map<string, { cardIds: string[] }>();
    for (const y of years) {
      for (const q of y.quarters) {
        m.set(q.id, { cardIds: q.cardIds });
      }
    }
    return m;
  }, [years]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId === overId) return;

    const activeContainer = findContainer(activeId, years);
    const overContainer = findContainer(overId, years);
    if (!activeContainer || !overContainer) return;

    const sourceIds = quarterMap.get(activeContainer)?.cardIds ?? [];
    const destIds = quarterMap.get(overContainer)?.cardIds ?? [];

    if (activeContainer === overContainer) {
      const oldIndex = sourceIds.indexOf(activeId);
      const newIndex = sourceIds.indexOf(overId);
      if (oldIndex === -1 || newIndex === -1) return;
      setQuarterCardIds(activeContainer, arrayMove(sourceIds, oldIndex, newIndex));
      return;
    }

    const fromIndex = sourceIds.indexOf(activeId);
    if (fromIndex === -1) return;
    const newSource = sourceIds.filter((id) => id !== activeId);

    let insertIndex = destIds.length;
    if (overId !== overContainer && destIds.includes(overId)) {
      insertIndex = destIds.indexOf(overId);
    }

    const newDest = [...destIds];
    newDest.splice(insertIndex, 0, activeId);

    setQuarterCardIds(activeContainer, newSource);
    setQuarterCardIds(overContainer, newDest);
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-6 pt-2 [scrollbar-color:rgba(34,211,238,0.35)_transparent]">
        {years.map((y, i) => (
          <YearColumn
            key={y.id}
            year={y}
            cards={cards}
            onYearLabelChange={updateYearLabel}
            onCycleNoteChange={updateQuarterCycleNote}
            onCardTitleChange={updateCardTitle}
            onAddCard={addCard}
            showArrowAfter={i < years.length - 1}
          />
        ))}
      </div>
    </DndContext>
  );
}
