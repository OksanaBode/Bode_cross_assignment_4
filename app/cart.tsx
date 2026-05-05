import { useFocusEffect } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback } from "react";
import { StyleSheet, Text, View } from "react-native";
import CustomButton from "../components/CustomButton";
import { COLORS, SIZES } from "../constants/theme";

export default function CartScreen() {
  const { title, price, size, quantity } = useLocalSearchParams();

  useFocusEffect(
    useCallback(() => {
      console.log("Cart screen opened");
    }, []),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Coffee Selection</Text>

      <Text style={styles.item}>
        {title} — €{price}
      </Text>
      <Text style={styles.item}>Size: {size}</Text>
      <Text style={styles.item}>Quantity: {quantity}</Text>

      <View style={styles.total}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalPrice}>€{price}</Text>
      </View>

      <CustomButton
        title="Checkout"
        onPress={() =>
          router.push({
            pathname: "/checkout",
            params: {
              totalPrice: price || "83.00",
            },
          } as any)
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.padding,
    backgroundColor: COLORS.background,
    paddingTop: 60,
  },

  title: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 30,
  },

  item: {
    fontSize: 16,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  total: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  totalText: {
    fontSize: 18,
    fontWeight: "700",
  },

  totalPrice: {
    fontSize: 18,
    fontWeight: "800",
  },
});
