import type { Card, RoadmapRoot } from "../types/roadmap";

const EXPECTED_VERSION = 1 as const;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string");
}

export function parseRoadmapJson(text: string): { ok: true; data: RoadmapRoot } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text) as unknown;
  } catch {
    return { ok: false, error: "JSON inválido" };
  }
  if (!isRecord(parsed)) {
    return { ok: false, error: "El archivo no es un objeto" };
  }
  if (parsed.version !== EXPECTED_VERSION) {
    return { ok: false, error: "Versión de datos no compatible" };
  }
  if (typeof parsed.title !== "string") {
    return { ok: false, error: "Falta title" };
  }
  if (!isRecord(parsed.cards)) {
    return { ok: false, error: "cards inválido" };
  }
  for (const [key, c] of Object.entries(parsed.cards)) {
    if (!isRecord(c) || typeof c.id !== "string" || c.id !== key) {
      return { ok: false, error: "Estructura de card inválida" };
    }
    if (typeof c.title !== "string") {
      return { ok: false, error: "Card sin título" };
    }
  }
  if (!Array.isArray(parsed.years)) {
    return { ok: false, error: "years inválido" };
  }
  for (const y of parsed.years) {
    if (!isRecord(y) || typeof y.id !== "string" || typeof y.label !== "string") {
      return { ok: false, error: "Año inválido" };
    }
    if (!Array.isArray(y.quarters) || y.quarters.length !== 4) {
      return { ok: false, error: "Cada año debe tener 4 trimestres" };
    }
    for (const q of y.quarters) {
      if (!isRecord(q) || typeof q.id !== "string" || typeof q.label !== "string") {
        return { ok: false, error: "Trimestre inválido" };
      }
      if (typeof q.cycleNote !== "string") {
        return { ok: false, error: "Trimestre sin ciclo 12 semanas" };
      }
      if (!isStringArray(q.cardIds)) {
        return { ok: false, error: "cardIds inválido" };
      }
    }
  }
  if (!Array.isArray(parsed.staircaseSteps)) {
    return { ok: false, error: "staircaseSteps inválido" };
  }
  for (const s of parsed.staircaseSteps) {
    if (!isRecord(s) || typeof s.id !== "string" || typeof s.label !== "string") {
      return { ok: false, error: "Peldaño inválido" };
    }
    if (typeof s.completed !== "boolean") {
      return { ok: false, error: "Peldaño sin completed" };
    }
  }
  if (parsed.viewMode !== "columns" && parsed.viewMode !== "staircase") {
    return { ok: false, error: "viewMode inválido" };
  }

  const data: RoadmapRoot = {
    version: 1,
    title: parsed.title,
    cards: parsed.cards as Record<string, Card>,
    years: parsed.years as RoadmapRoot["years"],
    staircaseSteps: parsed.staircaseSteps as RoadmapRoot["staircaseSteps"],
    viewMode: parsed.viewMode,
  };
  return { ok: true, data };
}

export function serializeRoadmap(root: RoadmapRoot): string {
  return JSON.stringify(root, null, 2);
}
