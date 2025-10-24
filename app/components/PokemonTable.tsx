import Table, { TableHeader, TableBody, TableRow, TableHead, TableCell } from "./Table";

interface Pokemon {
  name: string;
  url: string;
}

interface PokemonDetails {
  id: number;
  name: string;
  types: {
    type: {
      name: string;
    };
  }[];
}

interface PokemonTableProps {
  limit?: number;
  offset?: number;
}

async function getPokemon(limit: number = 151, offset: number = 0) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
  const data = await res.json();
  return data.results as Pokemon[];
}

async function getPokemonDetails(url: string) {
  const res = await fetch(url);
  const data = await res.json();
  return data as PokemonDetails;
}

export default async function PokemonTable({ limit = 151, offset = 0 }: PokemonTableProps = {}) {
  "use cache";

  const pokemonList = await getPokemon(limit, offset);
  
  // Fetch details for all pokemon
  const pokemonWithDetails = await Promise.all(
    pokemonList.map(async (pokemon) => {
      const details = await getPokemonDetails(pokemon.url);
      return details;
    })
  );

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>#</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Type</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pokemonWithDetails.map((pokemon) => (
          <TableRow key={pokemon.id}>
            <TableCell>{String(pokemon.id).padStart(3, "0")}</TableCell>
            <TableCell className="capitalize">{pokemon.name}</TableCell>
            <TableCell className="capitalize">
              {pokemon.types.map((t) => t.type.name).join("/")}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

