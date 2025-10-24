import Link from "next/link";

export default function Nav() {
  const pokemonEras = [
    { name: "Gen I - Kanto", path: "/gen1" },
    { name: "Gen II - Johto", path: "/gen2" },
    { name: "Gen III - Hoenn", path: "/gen3" },
    { name: "Gen IV - Sinnoh", path: "/gen4" },
    { name: "Gen V - Unova", path: "/gen5" },
    { name: "Gen VI - Kalos", path: "/gen6" },
    { name: "Gen VII - Alola", path: "/gen7" },
    { name: "Gen VIII - Galar", path: "/gen8" },
    { name: "Gen IX - Paldea", path: "/gen9" },
  ];

  return (
    <nav className="bg-gradient-to-r from-red-600 to-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold hover:text-yellow-300 transition">
            PokéDex
          </Link>
          <div className="flex space-x-4 overflow-x-auto">
            {pokemonEras.map((era) => (
              <Link
                key={era.path}
                href={era.path}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white hover:text-red-600 transition whitespace-nowrap"
              >
                {era.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

