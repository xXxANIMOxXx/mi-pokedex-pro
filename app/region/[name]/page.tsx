import { getPokemonByRegion } from '../../../lib/pokeapi';
import Link from 'next/link';
import { notFound } from 'next/navigation'; // <--- NUEVO IMPORT

export default async function RegionPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params; 
  const pokemons = await getPokemonByRegion(name);

  // CAMBIO: Si la API devuelve null (porque la región no existe), forzamos el 404
  if (!pokemons) {
    notFound();
  }

  return (
    <main className="p-10">
      <h2 className="text-4xl font-bold text-white mb-8 uppercase">Región: {name}</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {pokemons.map((pokemon: any) => (
          <Link 
            key={pokemon.id} 
            href={`/pokemon/${pokemon.id}`}
            className="glass-panel p-4 flex flex-col items-center hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span className="text-xs font-mono text-slate-400">#{pokemon.id}</span>
            <img 
              src={pokemon.image} 
              alt={pokemon.name} 
              className="w-20 h-20 object-contain my-2"
            />
            <span className="text-sm font-bold uppercase">{pokemon.name}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}