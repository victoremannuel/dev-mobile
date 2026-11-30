import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, LinearProgress } from '@rneui/themed';
import { palette } from '../theme';

export default function ProgressCard({ total, bought }) {
  const progress = total ? bought / total : 0;
  return <Card containerStyle={styles.card}><View style={styles.row}><View><Text style={styles.label}>SUA LISTA</Text><Text style={styles.count}>{bought}<Text style={styles.total}> / {total} itens</Text></Text></View><View style={styles.badge}><Text style={styles.badgeText}>{total ? `${Math.round(progress * 100)}%` : '—'}</Text></View></View><LinearProgress value={progress} color={palette.green} trackColor={palette.pale} variant="determinate" style={styles.progress} /></Card>;
}

const styles = StyleSheet.create({ card: { backgroundColor: palette.white, borderRadius: 20, borderWidth: 0, margin: 0, padding: 18, marginBottom: 24, shadowColor: '#24352c', shadowOpacity: 0.04, shadowRadius: 12, shadowOffset: { width: 0, height: 5 } }, row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }, label: { color: palette.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1.3 }, count: { color: palette.ink, fontSize: 25, fontWeight: '800', marginTop: 3 }, total: { color: palette.muted, fontSize: 14, fontWeight: '500' }, badge: { backgroundColor: palette.pale, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 }, badgeText: { color: palette.green, fontWeight: '800' }, progress: { height: 7, borderRadius: 9 } });
