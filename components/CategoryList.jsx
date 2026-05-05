import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/theme";

const categories = ["ALL COFFEE", "ALTERNATIVE", "TEA", "SMOOTHIE"];

export default function CategoryList() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.list}>
      {categories.map((item, index) => (
        <TouchableOpacity
          key={item}
          style={[styles.pill, index === 0 && styles.activePill]}>
          <Text style={[styles.text, index === 0 && styles.activeText]}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {
    marginVertical: 18,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.lightPink,
    borderRadius: 20,
    marginRight: 10,
  },
  activePill: {
    backgroundColor: COLORS.darkRed,
  },
  text: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  activeText: {
    color: COLORS.white,
  },
});
