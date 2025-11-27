import React from "react";
import { Platform, Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={{ padding: 20, flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#000" }}>
      <Text style={{ fontSize: 20, color: "#fff" }}>Device Information</Text>
      <Text style={{ marginTop: 10, color: "#fff" }}>Platform: {Platform.OS}</Text>
      <Text style={{ color: "#fff" }}>Version: {Platform.Version}</Text>
    </View>
  );
}
