import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Icon } from '@rneui/themed';
import ScreenShell from '../components/ScreenShell';
import TopHeading from '../components/TopHeading';
import ProgressCard from '../components/ProgressCard';
import ProductRow from '../components/ProductRow';
import { palette } from '../theme';

export default function ListScreen({ items, onToggle, onRemove, onAdd }) {
  const bought = items.filter(item => item.bought).length;
  return <ScreenShell><TopHeading eyebrow="Mercado leve" title="Lista de compras" subtitle="Tudo o que você precisa, organizado em um só lugar."/><ProgressCard total={items.length} bought={bought}/><View style={styles.section}><Text style={styles.sectionTitle}>Itens da lista</Text><Text style={styles.sectionCount}>{items.length} {items.length === 1 ? 'produto' : 'produtos'}</Text></View>{items.length ? items.map(item => <ProductRow key={item.id} item={item} onToggle={onToggle} onRemove={onRemove}/>) : <View style={styles.empty}><Icon name="shopping-basket" type="feather" color={palette.green} size={27}/><Text style={styles.emptyTitle}>Sua lista está livre</Text><Text style={styles.emptyText}>Adicione seu primeiro produto para começar.</Text></View>}<Button title="Adicionar produto" icon={<Icon name="plus" type="feather" color="white" size={19} style={{ marginRight: 9 }}/>} onPress={onAdd} buttonStyle={styles.add} containerStyle={styles.addWrap}/><Text style={styles.footer}>Feito com carinho para a próxima ida ao mercado</Text></ScreenShell>;
}

const styles = StyleSheet.create({ section: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }, sectionTitle: { color: palette.ink, fontSize: 16, fontWeight: '800' }, sectionCount: { color: palette.muted, fontSize: 12 }, addWrap: { marginTop: 13 }, add: { minHeight: 54, backgroundColor: palette.green, borderRadius: 16 }, empty: { minHeight: 160, backgroundColor: palette.white, borderRadius: 20, alignItems: 'center', justifyContent: 'center', padding: 20 }, emptyTitle: { color: palette.ink, fontWeight: '800', fontSize: 16, marginTop: 12 }, emptyText: { color: palette.muted, textAlign: 'center', marginTop: 5, fontSize: 13 }, footer: { color: '#9aa49c', textAlign: 'center', fontSize: 11, marginTop: 23 } });
