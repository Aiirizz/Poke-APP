import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const styles = StyleSheet.create({
  name: {
    fontSize: 35,
    fontWeight: "bold",
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  Image: {
    width: 200,
    height: 200,
  },
  item: {
    padding: 30,
    paddingBottom: 10,
    borderRadius: 20,
    justifyContent: "center",
  },
});

const colorsbyType: { [key: string]: string } = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

interface Pokemon {
  pokeId: number;
  name: string;
  image: string;
  backImage: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

export default function Index() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [searchText, setSearchText] = useState<string>("");

  const filteredPokemon = pokemon.filter(
    (poke) =>
      poke.name.toLowerCase().includes(searchText.toLowerCase()) ||
      poke.pokeId.toString().includes(searchText),
  );

  useEffect(() => {
    fetchPokemon();
  });

  async function fetchPokemon() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=151",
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

      console.log(detailedPokemon);

      setPokemon(detailedPokemon);
    } catch (error) {
      console.error("Error fetching Pokémon:", error);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 20,
        gap: 20,
      }}
    >
      <View>
        <Text style={{ fontSize: 40, fontWeight: "bold", marginTop: 40 }}>
          Pokémon List
        </Text>
        <Text style={{ fontSize: 18, color: "#555" }}>
          Tap on a Pokémon to see details
        </Text>
      </View>

      <TextInput
        placeholder="Search Pokémon by name or ID..."
        placeholderTextColor="#999"
        value={searchText}
        onChangeText={setSearchText}
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 10,
          paddingHorizontal: 15,
          paddingVertical: 12,
          fontSize: 16,
          marginVertical: 10,
          backgroundColor: "#f5f5f5",
        }}
      />

      {filteredPokemon.map((poke: Pokemon) => (
        <Link
          key={poke.name}
          href={{ pathname: "/details", params: { name: poke.name } }}
          style={[
            styles.item,
            { backgroundColor: colorsbyType[poke.types[0].type.name] },
          ]}
        >
          <View>
            <Text>#{poke.pokeId.toString().padStart(3, "0")}</Text>
            <Text style={styles.name}>
              {poke.name.charAt(0).toUpperCase() + poke.name.slice(1)}
            </Text>
            <Text style={styles.type}>
              {poke.types
                .map(
                  (t) =>
                    t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1),
                )
                .join("/")}
            </Text>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <Image source={{ uri: poke.image }} style={styles.Image} />
              <Image source={{ uri: poke.backImage }} style={styles.Image} />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}
