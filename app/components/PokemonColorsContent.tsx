interface PokemonColor {
  id: number;
  name: string;
  names: {
    name: string;
    language: {
      name: string;
    };
  }[];
  pokemon_species: {
    name: string;
    url: string;
  }[];
}

async function getPokemonColors() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon-color/");
  const data = await res.json();
  return data.results;
}

async function getPokemonColorDetails(name: string) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon-color/${name}`);
  const data = await res.json();
  return data as PokemonColor;
}

export default async function PokemonColorsContent() {
  const colorsList = await getPokemonColors();
  
  const colors = await Promise.all(
    colorsList.map(async (color: { name: string; url: string }) => {
      const details = await getPokemonColorDetails(color.name);
      return details;
    })
  );

  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <span className="font-semibold whitespace-nowrap">Colors:</span>
      <div className="flex gap-2 flex-wrap">
        {colors.map((color) => (
          <span
            key={color.id}
            className="px-3 py-1 bg-white rounded-full border border-gray-300 text-xs capitalize hover:bg-gray-100 transition"
          >
            {color.name}
          </span>
        ))}
      </div>
    </div>
  );
}

