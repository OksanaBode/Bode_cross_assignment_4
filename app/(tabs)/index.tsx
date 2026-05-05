import React from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import CategoryList from "../../components/CategoryList";
import CustomButton from "../../components/CustomButton";
import ProductCard from "../../components/ProductCard";
import SearchBar from "../../components/SearchBar";
import { COLORS, SIZES } from "../../constants/theme";

const products = [
  {
    id: "1",
    title: "Gourmet Coffee",
    price: "3.50",
    imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  },
  {
    id: "2",
    title: "Espresso Delight",
    price: "2.50",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd",
  },
  {
    id: "3",
    title: "Caffe Latte",
    price: "4.00",
    imageUrl: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f",
  },
  {
    id: "4",
    title: "Iced Coffee",
    price: "5.00",
    imageUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
  },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.screen}>
      {/* HERO IMAGE */}
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1447933601403-0c6688de566e",
        }}
        style={styles.hero}>
        <View style={styles.locationBox}>
          <Text style={styles.smallText}>CAFE</Text>
          <Text style={styles.location}>6 Katedralna Sq.</Text>
        </View>

        <SearchBar />

        <View style={styles.discountCard}>
          <Text style={styles.discount}>20%</Text>
          <Text style={styles.discountText}>DISCOUNT CAPPUCCINO</Text>
        </View>
      </ImageBackground>

      {/* CONTENT */}
      <View style={styles.content}>
        <CategoryList />

        <View style={styles.grid}>
          {products.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
            />
          ))}
        </View>

        <CustomButton title="Checkout" onPress={() => alert("Checkout")} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  hero: {
    height: 280,
    padding: SIZES.padding,
    justifyContent: "flex-end",
  },

  locationBox: {
    backgroundColor: "rgba(255,255,255,0.85)",
    padding: 14,
    borderRadius: 18,
    marginBottom: 12,
  },

  smallText: {
    fontSize: 12,
    color: COLORS.text,
  },

  location: {
    marginTop: 4,
    fontSize: 14,
    color: COLORS.text,
  },

  discountCard: {
    marginTop: 16,
    backgroundColor: "rgba(0,0,0,0.75)",
    borderRadius: 18,
    padding: 18,
    width: 220,
  },

  discount: {
    color: COLORS.white,
    fontSize: 42,
    fontWeight: "800",
  },

  discountText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
  },

  content: {
    padding: SIZES.padding,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
