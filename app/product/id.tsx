import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import CustomButton from '../../components/CustomButton';
import { COLORS, SIZES } from '../../constants/theme';

export default function ProductDetailsScreen() {
  const { id, title, price, imageUrl } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>‹</Text>
      </TouchableOpacity>

      <Image source={{ uri: String(imageUrl) }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.rating}>★ 4.8</Text>

        <Text style={styles.description}>
          Introducing the Espresso Delight coffee, a perfect blend of comfort
          and style for coffee lovers.
        </Text>

        <Text style={styles.label}>Size</Text>

        <View style={styles.sizes}>
          <Text style={styles.activeSize}>S (50ml)</Text>
          <Text style={styles.size}>M (200ml)</Text>
          <Text style={styles.size}>L (400ml)</Text>
        </View>

        <View style={styles.bottom}>
          <View>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.price}>€ {price}</Text>
          </View>

          <CustomButton
            title="+ Add to cart"
            onPress={() =>
              router.push({
                pathname: '/cart',
                params: {
                  id,
                  title,
                  price,
                  imageUrl,
                  size: 'S (50ml)',
                  quantity: '1',
                },
              } as any)
            }
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 50,
  },

  back: {
    fontSize: 40,
    marginLeft: 20,
    color: COLORS.text,
  },

  image: {
    width: '100%',
    height: 330,
    resizeMode: 'cover',
  },

  content: {
    flex: 1,
    padding: SIZES.padding,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },

  rating: {
    marginTop: 8,
    color: COLORS.primaryDark,
    fontWeight: '700',
  },

  description: {
    marginTop: 20,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },

  label: {
    marginTop: 24,
    fontWeight: '700',
    color: COLORS.text,
  },

  sizes: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },

  activeSize: {
    backgroundColor: COLORS.primaryDark,
    color: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },

  size: {
    backgroundColor: COLORS.lightPink,
    color: COLORS.text,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },

  bottom: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },

  priceLabel: {
    color: COLORS.textSecondary,
  },

  price: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
});