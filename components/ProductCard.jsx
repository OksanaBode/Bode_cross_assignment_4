import { router } from "expo-router";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { COLORS, SIZES } from "../constants/theme";

export default function ProductCard({ id, title, price, imageUrl }) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 60) / 2;

  return (
    <TouchableOpacity
      style={[styles.card, { width: cardWidth }]}
      onPress={() =>
        router.push({
          pathname: "/product/id",
          params: {
            id,
            title,
            price,
            imageUrl,
          },
        })
      }>
      <Image source={{ uri: imageUrl }} style={styles.image} />

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.price}>€ {price}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.lightPink,
    borderRadius: SIZES.radius,
    padding: 12,
    marginBottom: 16,
  },

  image: {
    width: "100%",
    height: 110,
    borderRadius: 12,
    resizeMode: "cover",
  },

  title: {
    marginTop: 10,
    fontSize: 13,
    color: COLORS.text,
  },

  price: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },
});
