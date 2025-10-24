import PokemonTable from "../components/PokemonTable";
import PokemonColors from "../components/PokemonColors";

export default async function HomePage() {

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">All pokemon</h1>
      <PokemonColors />
      <div className="mt-6">
        <PokemonTable />
      </div>
    </div>
  );
}

