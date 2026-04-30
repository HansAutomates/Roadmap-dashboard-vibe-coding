import type { Card, YearBlock } from "../types/roadmap";
import { QuarterColumn } from "./QuarterColumn";

type Props = {
  year: YearBlock;
  cards: Record<string, Card>;
  onYearLabelChange: (yearId: string, label: string) => void;
  onCycleNoteChange: (quarterId: string, note: string) => void;
  onCardTitleChange: (cardId: string, title: string) => void;
  onAddCard: (quarterId: string) => void;
  showArrowAfter: boolean;
};

export function YearColumn({
  year,
  cards,
  onYearLabelChange,
  onCycleNoteChange,
  onCardTitleChange,
  onAddCard,
  showArrowAfter,
}: Props) {
  return (
    <div className="flex shrink-0 items-start gap-3">
      <div className="flex flex-col gap-3">
        <input
          type="text"
          value={year.label}
          onChange={(e) => onYearLabelChange(year.id, e.target.value)}
          className="min-w-[180px] bg-transparent text-center text-xl font-bold uppercase tracking-wider text-white outline-none placeholder:text-white/30"
        />
        <div className="flex gap-2">
          {year.quarters.map((q) => (
            <QuarterColumn
              key={q.id}
              quarter={q}
              cards={cards}
              onCycleNoteChange={onCycleNoteChange}
              onCardTitleChange={onCardTitleChange}
              onAddCard={() => onAddCard(q.id)}
            />
          ))}
        </div>
      </div>

      {showArrowAfter && (
        <div
          className="hidden items-center self-center pt-16 text-cyan-400 sm:flex"
          aria-hidden
        >
          <svg width="40" height="24" viewBox="0 0 40 24" className="drop-shadow-glow">
            <defs>
              <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <path
              d="M0 12h28m0 0l-6-6m6 6l-6 6"
              stroke="url(#arrowGrad)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
