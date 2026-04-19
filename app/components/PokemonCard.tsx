import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { colorsbyType } from "../constants/typeColors";
import { Pokemon } from "../types/pokemon";

interface PokemonCardProps {
  pokemon: Pokemon;
}

const styles = StyleSheet.create({
  card: {
    padding: 30,
    borderRadius: 20,
    justifyContent: "center",
  },
  pokemonId: {
    fontSize: 14,
    fontWeight: "600",
    color: "rgba(0,0,0,0.6)",
  },
  name: {
    fontSize: 35,
    fontWeight: "bold",
  },
  types: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginVertical: 8,
  },
  imageContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  image: {
    width: 200,
    height: 200,
  },
});

export const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon }) => {
  const typeNames = pokemon.types
    .map((t) => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1))
    .join("/");

  return (
    <Link
      href={{ pathname: "/screens/details", params: { name: pokemon.name } }}
      style={[
        styles.card,
        { backgroundColor: colorsbyType[pokemon.types[0].type.name] },
      ]}
    >
      <View>
        <Text style={styles.pokemonId}>
          #{pokemon.pokeId.toString().padStart(3, "0")}
        </Text>
        <Text style={styles.name}>
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </Text>
        <Text style={styles.types}>{typeNames}</Text>
        <View style={styles.imageContainer}>
          <Image source={{ uri: pokemon.image }} style={styles.image} />
          <Image source={{ uri: pokemon.backImage }} style={styles.image} />
        </View>
      </View>
    </Link>
  );
};
