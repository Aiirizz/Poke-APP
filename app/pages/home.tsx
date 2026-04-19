import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { PokemonCard } from "../components/PokemonCard";
import { SearchBar } from "../components/SearchBar";
import { usePokemon } from "../hooks/usePokemon";

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 20,
  },
  headerContainer: {
    marginTop: 40,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    color: "#999",
    fontWeight: "500",
  },
  resultsText: {
    fontSize: 14,
    color: "#666",
    marginTop: 10,
    marginBottom: 15,
  },
});

export default function Index() {
  const { pokemon, loading } = usePokemon(151);
  const [searchText, setSearchText] = useState<string>("");

  const filteredPokemon = pokemon.filter(
    (poke) =>
      poke.name.toLowerCase().includes(searchText.toLowerCase()) ||
      poke.pokeId.toString().includes(searchText),
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>PokéApp</Text>
        <Text style={styles.subtitle}>Arizqi Project</Text>
      </View>

      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search by name or ID..."
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#EE8130" />
          <Text style={[styles.emptyText, { marginTop: 16 }]}>
            Loading Pokémon...
          </Text>
        </View>
      ) : filteredPokemon.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No Pokémon found for "{searchText}"
          </Text>
          <Text style={styles.resultsText}>
            Try searching with a different name or ID
          </Text>
        </View>
      ) : (
        <>
          {filteredPokemon.map((poke) => (
            <PokemonCard key={poke.name} pokemon={poke} />
          ))}
        </>
      )}
    </ScrollView>
  );
}
