import { Skeleton } from "@/components/ui/skeleton";
import PokemonColorsContent from "./PokemonColorsContent";
import { Suspense } from "react";

export default function PokemonColors() {
  return (
    <div className="bg-white border-b border-gray-200 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<Skeleton className="h-8 w-32" />}>
          <PokemonColorsContent />
        </Suspense>
      </div>
    </div>
  );
}

