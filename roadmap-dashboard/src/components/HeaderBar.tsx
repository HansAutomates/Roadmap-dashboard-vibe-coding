import { useRef, type ChangeEventHandler } from "react";
import { parseRoadmapJson, serializeRoadmap } from "../lib/exportImport";
import { getSnapshotForExport, useRoadmapStore } from "../state/roadmapStore";

export function HeaderBar() {
  const title = useRoadmapStore((s) => s.title);
  const viewMode = useRoadmapStore((s) => s.viewMode);
  const setTitle = useRoadmapStore((s) => s.setTitle);
  const setViewMode = useRoadmapStore((s) => s.setViewMode);
  const addYear = useRoadmapStore((s) => s.addYear);
  const setFromImport = useRoadmapStore((s) => s.setFromImport);

  const importRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const json = serializeRoadmap(getSnapshotForExport());
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roadmap-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => importRef.current?.click();

  const handleImportFile: ChangeEventHandler<HTMLInputElement> = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const result = parseRoadmapJson(text);
    if (!result.ok) {
      window.alert(result.error);
      return;
    }
    const ok = window.confirm("¿Reemplazar el roadmap actual con el archivo importado?");
    if (!ok) return;
    setFromImport(result.data);
  };

  return (
    <header className="border-b border-white/10 px-4 py-6 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full max-w-4xl bg-transparent text-2xl font-bold leading-tight text-white outline-none placeholder:text-white/30 sm:text-3xl"
          placeholder="Título del roadmap…"
          aria-label="Título del dashboard"
        />

        <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
          <div className="mr-2 flex rounded-lg border border-white/20 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("columns")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                viewMode === "columns" ? "bg-white/15 text-white" : "text-white/55 hover:text-white"
              }`}
            >
              Columnas
            </button>
            <button
              type="button"
              onClick={() => setViewMode("staircase")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                viewMode === "staircase" ? "bg-white/15 text-white" : "text-white/55 hover:text-white"
              }`}
            >
              Escalera
            </button>
          </div>

          <button
            type="button"
            onClick={addYear}
            className="rounded-lg border border-cyan-400/50 bg-cyan-500/10 px-3 py-2 text-sm font-semibold text-cyan-200 shadow-glow hover:bg-cyan-500/20"
          >
            + Año
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="rounded-lg border border-white/25 px-3 py-2 text-sm text-white/85 hover:border-white/45"
          >
            Exportar JSON
          </button>

          <button
            type="button"
            onClick={handleImportClick}
            className="rounded-lg border border-white/25 px-3 py-2 text-sm text-white/85 hover:border-white/45"
          >
            Importar JSON
          </button>
          <input
            ref={importRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImportFile}
          />
        </div>
      </div>
    </header>
  );
}
