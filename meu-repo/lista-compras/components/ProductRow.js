import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CheckBox, Icon } from '@rneui/themed';
import CategoryTag from './CategoryTag';
import { palette } from '../theme';

export default function ProductRow({ item, onToggle, onRemove }) {
  return <View style={styles.row}><CheckBox checked={item.bought} onPress={() => onToggle(item.id)} checkedColor={palette.green} uncheckedColor="#bac5bc" containerStyle={styles.check} iconType="material-community" checkedIcon="check-circle" uncheckedIcon="circle-outline"/><View style={styles.info}><Text style={[styles.name, item.bought && styles.done]}>{item.name}</Text><Text style={styles.quantity}>{item.quantity} {Number(item.quantity) === 1 ? 'unidade' : 'unidades'}</Text><CategoryTag category={item.category}/></View><TouchableOpacity onPress={() => onRemove(item.id)} accessibilityRole="button" accessibilityLabel={`Remover ${item.name}`} style={styles.remove}><Icon name="trash-2" type="feather" color="#a1aaa3" size={17}/></TouchableOpacity></View>;
}

const styles = StyleSheet.create({ row: { backgroundColor: palette.white, borderRadius: 18, padding: 11, marginBottom: 10, flexDirection: 'row', alignItems: 'center', shadowColor: '#24352c', shadowOpacity: 0.035, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }, check: { padding: 0, margin: 0, marginRight: 10, backgroundColor: 'transparent' }, info: { flex: 1, paddingVertical: 4 }, name: { color: palette.ink, fontSize: 15, fontWeight: '750' }, done: { color: '#98a29a', textDecorationLine: 'line-through' }, quantity: { color: palette.muted, fontSize: 12, marginTop: 3 }, remove: { padding: 10, marginLeft: 4 } });
