import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function Header({ title, showBack }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity>
        <Text style={styles.icon}>{showBack ? '‹' : ''}</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      <TouchableOpacity>
        <Text style={styles.icon}>♡</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  icon: {
    fontSize: 28,
    color: COLORS.text,
    width: 32,
  },
});