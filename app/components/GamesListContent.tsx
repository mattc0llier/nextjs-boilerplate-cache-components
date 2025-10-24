interface Generation {
  id: number;
  name: string;
  version_groups: {
    name: string;
    url: string;
  }[];
}

async function getGenerationDetails(id: number) {
  const res = await fetch(`https://pokeapi.co/api/v2/generation/${id}`);
  const data = await res.json();
  return data as Generation;
}

export default async function GamesListContent() {
  // Fetch first 9 generations
  const generations = await Promise.all(
    Array.from({ length: 9 }, (_, i) => getGenerationDetails(i + 1))
  );

  return (
    <div className="flex items-center gap-2 text-sm text-gray-600 overflow-x-auto">
      <span className="font-semibold whitespace-nowrap">Games:</span>
      <div className="flex gap-2 flex-wrap">
        {generations.map((gen) => (
          <div key={gen.id} className="flex gap-1">
            {gen.version_groups.map((vg) => (
              <span
                key={vg.name}
                className="px-2 py-1 bg-white rounded border border-gray-300 text-xs whitespace-nowrap capitalize"
              >
                {vg.name.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

