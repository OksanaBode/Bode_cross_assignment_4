import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import CustomButton from '../components/CustomButton';
import { COLORS, SIZES } from '../constants/theme';

export default function CheckoutScreen() {
  const { totalPrice } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          style={styles.cancel}
          onPress={() => router.push('/' as any)}
        >
          Cancel
        </Text>

        <Text style={styles.title}>Checkout</Text>

        <View style={{ width: 50 }} />
      </View>

      <Text style={styles.heading}>Choose a payment method</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>● Credit Card</Text>

        <Text style={styles.payment}>Mastercard</Text>
        <Text style={styles.number}>xxxx xxxx xxxx 1234</Text>

        <Text style={styles.payment}>Visa</Text>
        <Text style={styles.number}>xxxx xxxx xxxx 9876</Text>
      </View>

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalPrice}>€{totalPrice || '83.00'}</Text>
      </View>

      <CustomButton
        title="Continue"
        onPress={() => router.push('/status' as any)}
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

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40,
  },

  cancel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
    width: 50,
  },

  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },

  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },

  card: {
    marginTop: 24,
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  cardTitle: {
    color: COLORS.primaryDark,
    fontWeight: '700',
    marginBottom: 16,
  },

  payment: {
    backgroundColor: COLORS.lightPink,
    padding: 16,
    borderRadius: 12,
    fontWeight: '700',
    color: COLORS.text,
  },

  number: {
    marginBottom: 16,
    marginTop: 6,
    color: COLORS.textSecondary,
  },

  totalBox: {
    marginTop: 'auto',
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },

  totalPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
});