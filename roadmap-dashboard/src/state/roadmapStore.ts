import { arrayMove } from "@dnd-kit/sortable";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Card, RoadmapRoot, StairStep, ViewMode, YearBlock } from "../types/roadmap";
import { uid } from "../lib/ids";

const STORAGE_KEY = "roadmap-dashboard-v1";

function createYearBlock(label: string): YearBlock {
  const yearId = uid();
  const qLabels = ["Q1", "Q2", "Q3", "Q4"] as const;
  return {
    id: yearId,
    label,
    quarters: qLabels.map((ql, i) => ({
      id: `${yearId}-q${i + 1}`,
      label: ql,
      cycleNote: "Ciclo 12 semanas",
      cardIds: [],
    })),
  };
}

function defaultStaircase(): StairStep[] {
  return [
    { id: uid(), label: "METAS SEMANALES", completed: false },
    { id: uid(), label: "METAS MENSUALES", completed: false },
    { id: uid(), label: "METAS TRIMESTRALES", completed: false },
    { id: uid(), label: "ACCIONES HACIA LA META", completed: false },
    { id: uid(), label: "METAS DIFÍCILES / LARGO PLAZO", completed: false },
  ];
}

export function createInitialRoot(): RoadmapRoot {
  const y1 = createYearBlock("AÑO 1");
  return {
    version: 1,
    title: "El camino más claro hacia lo que quieres lograr (y no perderse en el intento)",
    cards: {},
    years: [y1],
    staircaseSteps: defaultStaircase(),
    viewMode: "columns",
  };
}

type RoadmapStore = RoadmapRoot & {
  setTitle: (title: string) => void;
  setViewMode: (mode: ViewMode) => void;
  setFromImport: (root: RoadmapRoot) => void;
  addYear: () => void;
  updateYearLabel: (yearId: string, label: string) => void;
  updateQuarterCycleNote: (quarterId: string, note: string) => void;
  setQuarterCardIds: (quarterId: string, cardIds: string[]) => void;
  addCard: (quarterId: string, title?: string) => void;
  updateCardTitle: (cardId: string, title: string) => void;
  updateStairLabel: (stepId: string, label: string) => void;
  toggleStairComplete: (stepId: string) => void;
  addStairStep: () => void;
  reorderStaircase: (oldIndex: number, newIndex: number) => void;
};

export const useRoadmapStore = create<RoadmapStore>()(
  persist(
    (set, get) => ({
      ...createInitialRoot(),

      setTitle: (title) => set({ title }),

      setViewMode: (viewMode) => set({ viewMode }),

      setFromImport: (root) =>
        set({
          version: root.version,
          title: root.title,
          cards: root.cards,
          years: root.years,
          staircaseSteps: root.staircaseSteps,
          viewMode: root.viewMode,
        }),

      addYear: () => {
        const n = get().years.length + 1;
        set((s) => ({
          years: [...s.years, createYearBlock(`AÑO ${n}`)],
        }));
      },

      updateYearLabel: (yearId, label) =>
        set((s) => ({
          years: s.years.map((y) => (y.id === yearId ? { ...y, label } : y)),
        })),

      updateQuarterCycleNote: (quarterId, note) =>
        set((s) => ({
          years: s.years.map((y) => ({
            ...y,
            quarters: y.quarters.map((q) => (q.id === quarterId ? { ...q, cycleNote: note } : q)),
          })),
        })),

      setQuarterCardIds: (quarterId, cardIds) =>
        set((s) => ({
          years: s.years.map((y) => ({
            ...y,
            quarters: y.quarters.map((q) => (q.id === quarterId ? { ...q, cardIds } : q)),
          })),
        })),

      addCard: (quarterId, title) => {
        const id = uid();
        const card: Card = { id, title: title ?? "Nueva meta" };
        set((s) => ({
          cards: { ...s.cards, [id]: card },
          years: s.years.map((y) => ({
            ...y,
            quarters: y.quarters.map((q) =>
              q.id === quarterId ? { ...q, cardIds: [...q.cardIds, id] } : q
            ),
          })),
        }));
      },

      updateCardTitle: (cardId, title) =>
        set((s) => {
          const c = s.cards[cardId];
          if (!c) return s;
          return { cards: { ...s.cards, [cardId]: { ...c, title } } };
        }),

      updateStairLabel: (stepId, label) =>
        set((s) => ({
          staircaseSteps: s.staircaseSteps.map((st) => (st.id === stepId ? { ...st, label } : st)),
        })),

      toggleStairComplete: (stepId) =>
        set((s) => ({
          staircaseSteps: s.staircaseSteps.map((st) =>
            st.id === stepId ? { ...st, completed: !st.completed } : st
          ),
        })),

      addStairStep: () =>
        set((s) => ({
          staircaseSteps: [...s.staircaseSteps, { id: uid(), label: "NUEVO NIVEL", completed: false }],
        })),

      reorderStaircase: (oldIndex, newIndex) =>
        set((s) => ({
          staircaseSteps: arrayMove(s.staircaseSteps, oldIndex, newIndex),
        })),
    }),
    {
      name: STORAGE_KEY,
      partialize: (s) => ({
        version: s.version,
        title: s.title,
        cards: s.cards,
        years: s.years,
        staircaseSteps: s.staircaseSteps,
        viewMode: s.viewMode,
      }),
    }
  )
);

export function getSnapshotForExport(): RoadmapRoot {
  const s = useRoadmapStore.getState();
  return {
    version: s.version,
    title: s.title,
    cards: s.cards,
    years: s.years,
    staircaseSteps: s.staircaseSteps,
    viewMode: s.viewMode,
  };
}
