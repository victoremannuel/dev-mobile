import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { palette } from '../theme';

export default function ScreenShell({ children, contentStyle }) {
  return <ScrollView style={styles.screen} contentContainerStyle={[styles.content, contentStyle]} keyboardShouldPersistTaps="handled"><View style={styles.inner}>{children}</View></ScrollView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: palette.canvas }, content: { flexGrow: 1, padding: 22, paddingBottom: 36 }, inner: { width: '100%', maxWidth: 520, alignSelf: 'center' } });
