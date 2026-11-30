import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { palette } from '../theme';

export default function TopHeading({ eyebrow, title, subtitle }) {
  return <View style={styles.wrap}><Text style={styles.eyebrow}>{eyebrow}</Text><Text style={styles.title}>{title}</Text>{subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}</View>;
}

const styles = StyleSheet.create({ wrap: { marginBottom: 22 }, eyebrow: { color: palette.green, fontSize: 11, fontWeight: '800', letterSpacing: 1.8, textTransform: 'uppercase', marginBottom: 8 }, title: { color: palette.ink, fontSize: 30, fontWeight: '800', letterSpacing: -0.7 }, subtitle: { color: palette.muted, fontSize: 14, marginTop: 7, lineHeight: 20 } });
