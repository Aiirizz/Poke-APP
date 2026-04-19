import { useEffect, useState } from "react";
import { fetchAllPokemon } from "../services/pokemonAPI";
import { Pokemon } from "../types/pokemon";

export const usePokemon = (limit: number = 151) => {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPokemon = async () => {
      setLoading(true);
      const data = await fetchAllPokemon(limit);
      setPokemon(data);
      setLoading(false);
    };

    loadPokemon();
  }, [limit]);

  return { pokemon, loading };
};
