import { getPokemon } from '../../../lib/pokeapi';
import Link from 'next/link';

export default async function PokemonDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pokemon = await getPokemon(id);

  // NUEVO: Calculamos los IDs para la navegación
  const currentId = Number(pokemon.id);
  const prevId = currentId > 1 ? currentId - 1 : null;
  const nextId = currentId + 1;

  // Colores para las barras de estadísticas
  const statsColors: any = {
    hp: "bg-red-500",
    attack: "bg-orange-500",
    defense: "bg-yellow-500",
    "special-attack": "bg-blue-500",
    "special-defense": "bg-indigo-500",
    speed: "bg-pink-500",
  };

  return (
    <main className="flex flex-col items-center justify-center p-10 min-h-[80vh]">
      <div className="glass-panel p-8 max-w-2xl w-full relative">
        {/* Botón Volver */}
        <Link href="/" className="absolute top-4 left-4 text-xs font-mono text-cyan-400 hover:text-white">
          &lt; VOLVER
        </Link>

        <div className="flex flex-col md:flex-row gap-8 items-center mt-6">
          {/* Imagen Holográfica */}
          <div className="relative group">
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full group-hover:bg-cyan-500/40 transition-all"></div>
            <img 
              src={pokemon.sprites.other['official-artwork'].front_default} 
              alt={pokemon.name}
              className="w-48 h-48 md:w-64 md:h-64 object-contain relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            />
          </div>

          {/* Datos */}
          <div className="w-full">
            <h1 className="text-3xl font-black uppercase mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
              {pokemon.name} <span className="text-xl text-cyan-500">#{pokemon.id}</span>
            </h1>

            {/* Tipos */}
            <div className="flex gap-2 mb-6">
              {pokemon.types.map((t: any) => (
                <span key={t.type.name} className="px-3 py-1 bg-white/10 rounded text-xs font-bold uppercase tracking-widest border border-white/20">
                  {t.type.name}
                </span>
              ))}
            </div>

            {/* Estadísticas (Barras de progreso) */}
            <div className="space-y-3">
              {pokemon.stats.map((s: any) => (
                <div key={s.stat.name}>
                  <div className="flex justify-between text-xs font-mono mb-1 text-slate-300">
                    <span className="uppercase">{s.stat.name.replace('-', ' ')}</span>
                    <span>{s.base_stat}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className={`h-full ${statsColors[s.stat.name] || 'bg-white'}`} 
                      style={{ width: `${Math.min(s.base_stat, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Botones de siguiente o anterior */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/10">
          {prevId ? (
            <Link 
              href={`/pokemon/${prevId}`}
              className="px-4 py-2 rounded bg-white/5 hover:bg-white/10 text-cyan-300 hover:text-white transition-all text-sm font-bold uppercase"
            >
              &lt; Anterior
            </Link>
          ) : (
            <div></div> /* Espacio vacío para mantener alineación si no hay anterior */
          )}

          <Link 
            href={`/pokemon/${nextId}`}
            className="px-4 py-2 rounded bg-white/5 hover:bg-white/10 text-cyan-300 hover:text-white transition-all text-sm font-bold uppercase"
          >
            Siguiente &gt;
          </Link>
        </div>

      </div>
    </main>
  );
}