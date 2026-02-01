import Link from 'next/link';

export default function Header() {
  const regions = ['kanto', 'johto', 'hoenn', 'sinnoh'];

  return (
    <header className="w-full h-20 border-b border-white/10 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50 flex items-center justify-between px-6">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="w-10 h-10 rounded-full border-2 border-[var(--color-neon-blue)] shadow-[0_0_15px_var(--color-neon-blue)] bg-slate-900 flex items-center justify-center">
          <span className="text-[var(--color-neon-blue)] font-bold text-xs">AI</span>
        </div>
        <h1 className="text-xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)]">
          Pokedex<span className="text-white text-xs align-top">PRO</span>
        </h1>
      </Link>

      {/* Menú de Regiones */}
      <nav className="flex gap-2 md:gap-4">
        {regions.map((region) => (
          <Link 
            key={region}
            href={`/region/${region}`} 
            className="px-3 py-1 rounded-full border border-white/10 text-[10px] md:text-xs font-mono uppercase text-slate-400 hover:text-cyan-200 hover:bg-white/5 hover:border-cyan-500/50 transition-all"
          >
            {region}
          </Link>
        ))}
      </nav>
    </header>
  );
}