export type Card = {
  id: string;
  title: string;
  iconKey?: string;
};

export type QuarterBlock = {
  id: string;
  label: string;
  cycleNote: string;
  cardIds: string[];
};

export type YearBlock = {
  id: string;
  label: string;
  quarters: QuarterBlock[];
};

export type StairStep = {
  id: string;
  label: string;
  completed: boolean;
};

export type ViewMode = "columns" | "staircase";

export type RoadmapRoot = {
  version: 1;
  title: string;
  cards: Record<string, Card>;
  years: YearBlock[];
  staircaseSteps: StairStep[];
  viewMode: ViewMode;
};
