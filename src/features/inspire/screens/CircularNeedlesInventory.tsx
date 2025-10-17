import React, { useState } from "react";
import {
  TextInput,
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import Block from "../components/Block";
import Text from "../components/Text";
import Button from "../components/Button";
import Modal from "../components/Modal"; // <- your themed TSX modal

const needleTypes = ["Circular", "DPN", "Straight"];
const sizes = Array.from({ length: 21 }, (_, i) => `US ${i}`);

type CellData = { hasNeedle: boolean; comments: string[] };
type Inventory = Record<string, Record<string, CellData>>;

const makeEmptyInventory = (): Inventory =>
  Object.fromEntries(
    needleTypes.map((type) => [
      type,
      Object.fromEntries(
        sizes.map((size) => [size, { hasNeedle: false, comments: [] }])
      ),
    ])
  ) as Inventory;

const CircularNeedlesInventory: React.FC = () => {
  const [inventory, setInventory] = useState<Inventory>(makeEmptyInventory());
  const [selected, setSelected] = useState<{ type: string; size: string } | null>(null);
  const [note, setNote] = useState("");

  const openEditor = (type: string, size: string) => {
    setSelected({ type, size });
    const existing = inventory[type][size];
    setNote(existing.comments[0] ?? ""); // preload first note (or blank)
  };

  const closeEditor = () => {
    setSelected(null);
    setNote("");
  };

  const saveNote = () => {
    if (!selected) return;
    const { type, size } = selected;

    // immutably update the nested structure
    const nextType = {
      ...inventory[type],
      [size]: {
        hasNeedle: note.trim().length > 0 ? true : inventory[type][size].hasNeedle,
        comments: note.trim().length ? [note.trim()] : [],
      },
    };
    setInventory({
      ...inventory,
      [type]: nextType,
    });

    closeEditor();
  };

  return (
    <Block padding={16} flex>
      <ScrollView horizontal>
        <View>
          {/* Header row */}
          <View style={styles.row}>
            <View style={[styles.cell, styles.headerCell]}>
              <Text style={styles.cellText}>Type / Size</Text>
            </View>
            {sizes.map((size) => (
              <View key={size} style={[styles.cell, styles.headerCell]}>
                <Text style={styles.cellText}>{size}</Text>
              </View>
            ))}
          </View>

          {/* Inventory grid */}
          {needleTypes.map((type) => (
            <View key={type} style={styles.row}>
              <View style={[styles.cell, styles.labelCell]}>
                <Text style={styles.cellText}>{type}</Text>
              </View>
              {sizes.map((size) => {
                const entry = inventory[type][size];
                return (
                  <TouchableOpacity
                    key={size}
                    style={[
                      styles.cell,
                      {
                        backgroundColor: entry.hasNeedle ? "#4CAF50" : "#f1f1f1",
                      },
                    ]}
                    onPress={() => openEditor(type, size)} // open modal instead of toggling directly
                  >
                    <Text style={styles.cellText}>
                      {entry.hasNeedle ? "✔" : ""}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Modal appears when a cell is selected */}
      {selected && (
        <Modal
          id="NeedleEditor"
          title={`${selected.type} – ${selected.size}`}
          visible={!!selected}
          onRequestClose={closeEditor}
          closeOnBackdropPress
        >
          <Block>
            <Text style={{ marginBottom: 8, color: "#fff" }}>Add a note</Text>
            <Block row justify="flex-end">
              <Button onPress={closeEditor} style={{ marginRight: 8 }}>
                <Text>Cancel</Text>
              </Button>
              <Button onPress={saveNote}>
                <Text>Save</Text>
              </Button>
            </Block>
          </Block>
        </Modal>
      )}
    </Block>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  cell: {
    width: 80,
    height: 60,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },
  headerCell: {
    backgroundColor: "#eee",
  },
  labelCell: {
    backgroundColor: "#ddd",
  },
  cellText: {
    fontSize: 12,
  },
});

export default CircularNeedlesInventory;
