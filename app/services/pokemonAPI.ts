import { Pokemon, PokemonDetails } from "../types/pokemon";

export const fetchAllPokemon = async (
  limit: number = 151,
): Promise<Pokemon[]> => {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}`,
    );
    const data = await response.json();

    const detailedPokemon = await Promise.all(
      data.results.map(async (poke: any) => {
        const res = await fetch(poke.url);
        const details = await res.json();
        return {
          pokeId: details.id,
          name: details.name,
          image: details.sprites.front_default,
          backImage: details.sprites.back_default,
          types: details.types,
        };
      }),
    );

    return detailedPokemon;
  } catch (error) {
    console.error("Error fetching Pokémon:", error);
    return [];
  }
};

export const fetchPokemonDetails = async (
  pokemonName: string,
): Promise<Partial<PokemonDetails>> => {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
    );
    const data = await response.json();

    const speciesResponse = await fetch(data.species.url);
    const speciesData = await speciesResponse.json();
    const flavorText = speciesData.flavor_text_entries?.find(
      (entry: any) => entry.language.name === "en",
    );

    const chainResponse = await fetch(speciesData.evolution_chain.url);
    const chainData = await chainResponse.json();
    const evolutionNames: string[] = [];
    let currentChain = chainData.chain;
    while (currentChain && evolutionNames.length < 3) {
      evolutionNames.push(currentChain.species.name);
      currentChain = currentChain.evolves_to?.[0];
    }

    const currentPokemonIndex = evolutionNames.indexOf(pokemonName);

    const evolutionImageUrls = await Promise.all(
      evolutionNames.map(async (name: string) => {
        const evolutionRes = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${name}`,
        );
        const evolutionData = await evolutionRes.json();
        return evolutionData.sprites.front_default;
      }),
    );

    return {
      description:
        flavorText?.flavor_text.replace(/\n|\f/g, " ") ||
        "No description available.",
      evolutionImages: evolutionImageUrls,
      currentEvolutionIndex: currentPokemonIndex,
      moves: data.moves.map((move: any) => move.move.name),
    };
  } catch (error) {
    console.error("Error fetching Pokémon details:", error);
    return {};
  }
};
