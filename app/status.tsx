import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { router } from 'expo-router';

export default function StatusScreen() {
  return (
    <View style={styles.container}>
      <Text
  style={styles.cancel}
  onPress={() => router.push('/' as any)}>
  Cancel
</Text>
      <Text style={styles.icon}>🎉</Text>
      <Text style={styles.title}>Your order №234</Text>
      <Text style={styles.text}>
        While you wait for your order, feel free to explore our website.
      </Text>
      <Text style={styles.time}>3 minutes left</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.padding,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 70,
  },
  title: {
    marginTop: 30,
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  text: {
    marginTop: 12,
    textAlign: 'center',
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  time: {
    marginTop: 40,
    borderWidth: 1,
    borderColor: COLORS.primary,
    color: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  cancel: {
  position: 'absolute',
  top: 60,
  left: 20,
  fontSize: 14,
  color: COLORS.textSecondary,
  fontWeight: '600',
},
});