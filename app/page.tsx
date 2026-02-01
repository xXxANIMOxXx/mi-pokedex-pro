// CAMBIO: Usamos ".." para salir de la carpeta app y buscar en la raíz
import { getPokemon } from '../lib/pokeapi';

// El resto del archivo se queda igual...
export default async function Home() {
  const randomId = Math.floor(Math.random() * 151) + 1;
  const pokemon = await getPokemon(randomId);

  return (
    <main className="min-h-screen flex flex-col">
      
      <div className="flex-1 flex flex-col items-center justify-center p-10">
        <div className="glass-panel p-10 max-w-md w-full text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400/50 shadow-[0_0_15px_#22d3ee] animate-[scan_2s_ease-in-out_infinite]" />
          
          <h2 className="text-2xl font-mono text-cyan-300 mb-6">target_acquired: {pokemon.name}</h2>
          
          <div className="relative w-48 h-48 mx-auto mb-6">
            <img 
              src={pokemon.sprites.other['official-artwork'].front_default} 
              alt={pokemon.name}
              className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(0,243,255,0.5)]"
            />
          </div>

          <div className="flex gap-2 justify-center">
            {pokemon.types.map((t: any) => (
              <span key={t.type.name} className="px-3 py-1 rounded border border-white/20 text-xs font-bold uppercase tracking-widest hover:bg-white/10">
                {t.type.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}