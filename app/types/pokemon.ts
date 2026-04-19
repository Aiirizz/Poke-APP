export interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

export interface Pokemon {
  pokeId: number;
  name: string;
  image: string;
  backImage: string;
  types: PokemonType[];
}

export interface PokemonDetails extends Pokemon {
  description: string;
  evolutionImages: string[];
  currentEvolutionIndex: number;
  moves: string[];
}
