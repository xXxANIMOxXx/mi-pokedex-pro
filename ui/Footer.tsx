// Asegúrate de que pone "export default"
export default function Footer() {
  return (
    <footer className="w-full py-6 mt-10 border-t border-white/10 bg-slate-950/50 text-center">
      <p className="text-xs font-mono text-slate-500">
        SYSTEM_STATUS: <span className="text-green-400">ONLINE</span>
      </p>
      <p className="text-[10px] text-slate-600 mt-2 uppercase tracking-widest">
        © 2026 PokedexPRO • IES Cura Valera
      </p>
    </footer>
  );
}