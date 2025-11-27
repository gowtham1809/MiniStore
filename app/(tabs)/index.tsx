import axios from "axios";
import { useRouter } from "expo-router";
import React, { use, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import ProductCard from "../../components/ProductCard";

export default function HomeScreen() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [fullData, setFullData] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchProducts = async () => {
    const res = await axios.get("https://fakestoreapi.com/products");
    setProducts(res.data.slice(0, 10)); // initial 10 items
    setFullData(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Pagination
  const loadMore = () => {
    let next = page + 1;
    let newData = filteredProducts().slice(0, next * 10);
    setProducts(newData);
    setPage(next);
  };

  // Search filter
  const filteredProducts = () =>
    fullData.filter((item: any) =>
      item.title.toLowerCase().includes(searchText.toLowerCase())
    );
  
  useEffect(() => {
    if (!searchText) return setProducts(fullData.slice(0, page * 10));
    setProducts(filteredProducts());
  }, [searchText]);

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        placeholder="Search products..."
        onChangeText={setSearchText}
        style={styles.search}
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={products}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          keyExtractor={(item: any) => item.id.toString()}
          renderItem={({ item }) => (
            <ProductCard
              item={item}
              onPress={() =>
                router.push({
                  pathname: "/details",
                  params: { item: JSON.stringify({ item, screen: "home" }) },
                })
              }
            />
          )}
          contentContainerStyle={{ paddingHorizontal: 10 }}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  search: {
    backgroundColor: "#eee",
    margin: 10,
    padding: 10,
    borderRadius: 8,
  },
});
