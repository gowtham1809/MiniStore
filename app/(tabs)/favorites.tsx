import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import { FlatList, Text, View } from "react-native";
import ProductCard from "../../components/ProductCard";
import { FavoritesContext } from "../../context/FavoritesContext";

export default function FavoritesScreen() {
  const router = useRouter();
  const { favorites, load } = useContext(FavoritesContext);

  useFocusEffect(
    React.useCallback(() => {
      load();
    }, [load])
  );

  if (favorites?.length === 0)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "#fff" }}>No favorites added</Text>
      </View>
    );

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={favorites}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() =>
              router.push({
                pathname: "/details",
                params: { item: JSON.stringify({ item, screen: "favorites" }) },
              })
            }
          />
        )}
      />
    </View>
  );
}
