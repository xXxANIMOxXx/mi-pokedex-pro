// lib/pokeapi.ts

// Diccionario para traducir Región -> Rango de la API
const REGION_MAP: Record<string, { limit: number; offset: number }> = {
  kanto: { limit: 151, offset: 0 },
  johto: { limit: 100, offset: 151 },
  // hoenn: { limit: 135, offset: 251 }, <--- COMENTADO PARA QUE FALLE
  sinnoh: { limit: 107, offset: 386 },
};

export async function getPokemon(idOrName: string | number) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${idOrName}`);
  if (!res.ok) throw new Error('Pokemon no encontrado');
  return res.json();
}

// Nueva función inteligente: busca por nombre de región
export async function getPokemonByRegion(region: string) {
  // CAMBIO: Quitamos el fallback a Kanto. Si no existe, es undefined.
  const config = REGION_MAP[region.toLowerCase()];
  
  // CAMBIO: Si la configuración no existe (ej. Hoenn), devolvemos null
  if (!config) return null;
  
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${config.limit}&offset=${config.offset}`);
  const data = await res.json();
  
  // La lista simple no trae las imágenes, así que las "trucamos" con la ID
  return data.results.map((p: any) => {
    const urlParts = p.url.split('/');
    const id = urlParts[urlParts.length - 2];
    return {
      name: p.name,
      id: id,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
    };
  });
}