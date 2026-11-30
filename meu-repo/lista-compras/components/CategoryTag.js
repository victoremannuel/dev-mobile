import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { palette } from '../theme';

const colors = { Hortifruti: '#e5f1df', Mercearia: '#f8eddd', Laticínios: '#e5eef5', Padaria: '#f6e8e0', Bebidas: '#e7e5f5' };
export default function CategoryTag({ category }) {
  return <View style={[styles.tag, { backgroundColor: colors[category] || palette.pale }]}><Text style={styles.text}>{category}</Text></View>;
}

const styles = StyleSheet.create({ tag: { alignSelf: 'flex-start', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 5, marginTop: 8 }, text: { color: palette.ink, fontSize: 10, fontWeight: '700' } });
