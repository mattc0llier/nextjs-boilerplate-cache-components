import { Skeleton } from "@/components/ui/skeleton";
import GamesListContent from "./GamesListContent";
import { Suspense } from "react";

export default function GamesList() {
  return (
    <div className="bg-gray-50 border-b border-gray-200 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<Skeleton className="h-8 w-24" />}>
          <GamesListContent />
        </Suspense>
      </div>
    </div>
  );
}

