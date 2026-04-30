import { ColumnsView } from "./components/ColumnsView";
import { HeaderBar } from "./components/HeaderBar";
import { StaircaseView } from "./components/StaircaseView";
import { useRoadmapStore } from "./state/roadmapStore";

export default function App() {
  const viewMode = useRoadmapStore((s) => s.viewMode);

  return (
    <div className="bg-dust min-h-screen">
      <HeaderBar />
      <main className="mx-auto max-w-[100vw] px-4 pb-16 pt-4 sm:px-8">
        {viewMode === "columns" ? <ColumnsView /> : <StaircaseView />}
      </main>
    </div>
  );
}
