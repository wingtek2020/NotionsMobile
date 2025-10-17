import React from "react";
import { View } from "react-native";
import { Text } from "../../../shared/components";
console.log('InventoryScreen loaded', Text);

export default function InventoryScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Inventory Screen</Text>
    </View>
  );
}
