import { Suspense } from "react";
import PokemonTable from "../components/PokemonTable";
import { Skeleton } from "@/components/ui/skeleton";

export default function Gen1Page() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Generation I - Kanto</h1>
      <p className="text-center text-gray-600 mb-8">
        The original 151 Pokémon from the Kanto region
      </p>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <PokemonTable />
      </Suspense>
    </div>
  );
}

