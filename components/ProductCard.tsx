import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProductCard({ item, onPress }: { item: any; onPress: (item: any) => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.title}>{item.title.substring(0, 30)}...</Text>
      <Text style={styles.price}>₹ {item.price}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#fff',
    marginVertical: 10,
    borderRadius: 10,
    padding: 10,
    elevation: 4,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  image: { height: 100, resizeMode: 'contain' },
  title: { fontSize: 14, fontWeight: 'bold', marginTop: 5 },
  price: { fontSize: 14, color: 'green', marginTop: 5 },
});
