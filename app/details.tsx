import { FavoritesContext } from "@/context/FavoritesContext";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { Button, Image, Modal, StyleSheet, Text, View } from "react-native";

export default function DetailsScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { item, screen } = params ? JSON.parse(params.item as string) : null;
  const { addFavorite  , removeFavorite} = useContext(FavoritesContext);

  const [modalVisible, setModalVisible] = useState(false);

  // const addFavorite = async (item: any) => {
  //   const existing = await AsyncStorage.getItem("favorites");
  //   let favorites = existing ? JSON.parse(existing) : [];
  //   if (favorites.every((fav: any) => fav.id !== item.id)) {
  //     favorites.push(item);
  //     await AsyncStorage.setItem("favorites", JSON.stringify(favorites));
  //   }
  // };

  // const handleRemove = async () => {
  //   const existing = await AsyncStorage.getItem("favorites");
  //   let favorites = existing ? JSON.parse(existing) : [];
  //   favorites = favorites.filter((fav: any) => fav.id !== item.id);
  //   await AsyncStorage.setItem("favorites", JSON.stringify(favorites));
  //   setModalVisible(true);
  // }

  if (!item) {
    return (
      <View style={styles.container}>
        <Text>Product not found</Text>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    );
  }

  const handleAdd = () => {
    addFavorite(item);
    setModalVisible(true);
  };

  const handleRemove = () => {
    removeFavorite(item.id);
    setModalVisible(true);
  }

  const handleClose = () => {
    setModalVisible(false);
    router.push("/favorites");
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>₹ {item.price}</Text>
      <Text style={styles.desc}>{item.description}</Text>
      {screen === "favorites" ? (
        <Button title="Remove from Favorites" onPress={handleRemove} />
      ) : (
        <Button title="Add to Favorites" onPress={handleAdd} />
      )}
      <Modal visible={modalVisible} transparent={true}>
        <View style={styles.modal}>
          <View style={styles.modalBox}>
            <Text>
              {screen === "favorites"
                ? "Removed from Favorites!"
                : "Added to Favorites!"}
            </Text>
            <Button title="Close" onPress={handleClose} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  image: { height: 200, resizeMode: "contain" },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#fff",
  },
  price: { fontSize: 16, color: "green", marginVertical: 5 },
  desc: { fontSize: 14, marginVertical: 10, color: "#fff" },
  modal: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalBox: {
    margin: 40,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
  },
});
