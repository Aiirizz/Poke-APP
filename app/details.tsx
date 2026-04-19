import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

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

const styles = StyleSheet.create({
  name: {
    fontSize: 35,
    fontWeight: "bold",
  },
  pokeId: {
    fontSize: 20,
    fontWeight: "bold",
  },
  image: {
    width: 250,
    height: 250,
    alignSelf: "center",
  },
  imageContainer: {
    width: 350,
    height: 400,
    alignSelf: "center",
    marginVertical: 20,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.9,
  },
  detailsHeader: {
    padding: 50,
    paddingBottom: 20,
    flexDirection: "column",
    alignItems: "flex-start",
  },
  tabRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 10,
    marginBottom: 20,
    marginLeft: 20,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: "#ececec",
  },
  tabButtonActive: {
    backgroundColor: "#333",
  },
  tabButtonText: {
    color: "#333",
    fontWeight: "bold",
  },
  tabButtonTextActive: {
    color: "white",
  },
  description: {
    fontSize: 18,
    lineHeight: 24,
    paddingHorizontal: 20,
    textAlign: "left",
    marginBottom: 30,
    color: "#333",
  },
  evolutionRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  evolutionImage: {
    width: 100,
    height: 100,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.6)",
  },
});

export default function Details() {
  const params = useLocalSearchParams();
  const [image, setImage] = useState<string>("");
  const [type, setType] = useState<string[]>([]);
  const [pokeId, setPokeId] = useState<number | null>(null);
  const [description, setDescription] = useState<string>("");
  const [evolutionImages, setEvolutionImages] = useState<string[]>([]);
  const [currentEvolutionIndex, setCurrentEvolutionIndex] =
    useState<number>(-1);
  const [moves, setMoves] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"description" | "moves" | "more">(
    "description",
  );

  useEffect(() => {
    console.log(params.name);
  }, [params.name]);

  async function fetchPokemonDetails() {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${params.name}`,
      );
      const data = await response.json();
      setImage(data.sprites.front_default);
      setType(data.types.map((typeData: any) => typeData.type.name));
      setPokeId(data.id);

      const speciesResponse = await fetch(data.species.url);
      const speciesData = await speciesResponse.json();
      const flavorText = speciesData.flavor_text_entries?.find(
        (entry: any) => entry.language.name === "en",
      );
      setDescription(
        flavorText?.flavor_text.replace(/\n|\f/g, " ") ||
          "No description available.",
      );

      const chainResponse = await fetch(speciesData.evolution_chain.url);
      const chainData = await chainResponse.json();
      const evolutionNames: string[] = [];
      let currentChain = chainData.chain;
      while (currentChain && evolutionNames.length < 3) {
        evolutionNames.push(currentChain.species.name);
        currentChain = currentChain.evolves_to?.[0];
      }

      const currentPokemonIndex = evolutionNames.indexOf(params.name as string);

      const evolutionImageUrls = await Promise.all(
        evolutionNames.map(async (name: string) => {
          const evolutionRes = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name}`,
          );
          const evolutionData = await evolutionRes.json();
          return evolutionData.sprites.front_default;
        }),
      );
      setEvolutionImages(evolutionImageUrls);
      setCurrentEvolutionIndex(currentPokemonIndex);
      setMoves(data.moves.map((move: any) => move.move.name));
      console.log(data);
    } catch (error) {
      console.error("Error fetching Pokémon details:", error);
    }
  }

  useEffect(() => {
    fetchPokemonDetails();
  }, [params.name]);

  return (
    <>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.detailsHeader}>
          <Text style={styles.pokeId}>
            #{pokeId?.toString().padStart(3, "0")}
          </Text>
          <Text style={styles.name}>
            {params.name
              ? (params.name as string).charAt(0).toUpperCase() +
                (params.name as string).slice(1)
              : "Details"}
          </Text>
          <Text style={{ fontSize: 18, color: "#555" }}>
            A{" "}
            {type.map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join("/")}{" "}
            Type Pokemon
          </Text>
        </View>
        <View
          style={[
            styles.imageContainer,
            { backgroundColor: colorsbyType[type[0]] || "#f0f0f0" },
          ]}
        >
          <Image source={{ uri: image }} style={styles.image} />
        </View>

        <View style={styles.tabRow}>
          <Pressable
            style={[
              styles.tabButton,
              activeTab === "description" && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab("description")}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === "description" && styles.tabButtonTextActive,
              ]}
            >
              Description
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.tabButton,
              activeTab === "moves" && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab("moves")}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === "moves" && styles.tabButtonTextActive,
              ]}
            >
              Moves
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.tabButton,
              activeTab === "more" && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab("more")}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === "more" && styles.tabButtonTextActive,
              ]}
            >
              More
            </Text>
          </Pressable>
        </View>

        {activeTab === "description" ? (
          <>
            <Text style={styles.description}>{description}</Text>
            {evolutionImages.length > 0 && (
              <View style={styles.evolutionRow}>
                {evolutionImages.map((uri, index) => (
                  <Image
                    key={index}
                    source={{ uri }}
                    style={[
                      styles.evolutionImage,
                      index !== currentEvolutionIndex && { opacity: 0.4 },
                    ]}
                  />
                ))}
              </View>
            )}
          </>
        ) : activeTab === "moves" ? (
          <View style={{ paddingHorizontal: 20 }}>
            <Text
              style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}
            >
              All Moves ({moves.length}):
            </Text>
            {moves.length > 0 ? (
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {moves.map((move, index) => (
                  <View
                    key={index}
                    style={{
                      width: "50%",
                      paddingVertical: 5,
                      paddingHorizontal: 10,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 16,
                        textAlign: "left",
                      }}
                    >
                      • {move.charAt(0).toUpperCase() + move.slice(1)}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text>No moves available.</Text>
            )}
          </View>
        ) : (
          <Text style={styles.description}>
            More content will be available later.
          </Text>
        )}
      </ScrollView>
    </>
  );
}
