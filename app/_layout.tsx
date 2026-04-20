import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="screens/index"
        options={{
          title: "Pokemon",
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="screens/details"
        options={{
          title: "Pokémon Details",
          headerBackButtonDisplayMode: "minimal",
          presentation: "formSheet",
          sheetAllowedDetents: [0.95],
          sheetCornerRadius: 20,
        }}
      />
    </Stack>
  );
}
