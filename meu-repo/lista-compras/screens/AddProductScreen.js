import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Icon, Input } from '@rneui/themed';
import ScreenShell from '../components/ScreenShell';
import TopHeading from '../components/TopHeading';
import { palette } from '../theme';

const categories = ['Hortifruti', 'Mercearia', 'Laticínios', 'Padaria', 'Bebidas'];
export default function AddProductScreen({ navigation, onSave }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [category, setCategory] = useState('Hortifruti');
  const [error, setError] = useState('');
  function submit() {
    const clean = name.trim();
    const amount = Number(quantity);
    if (!clean) return setError('Informe o nome do produto.');
    if (!Number.isInteger(amount) || amount < 1) return setError('A quantidade deve ser um número inteiro maior que zero.');
    onSave({ name: clean, quantity: amount, category });
    navigation.goBack();
  }
  return <ScreenShell><TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}><Icon name="arrow-left" type="feather" color={palette.ink} size={20}/><Text style={styles.backText}>Voltar à lista</Text></TouchableOpacity><TopHeading eyebrow="Novo item" title="O que falta?" subtitle="Preencha os detalhes para incluir na sua lista."/><View style={styles.field}><Text style={styles.label}>Nome do produto</Text><Input value={name} onChangeText={value => { setName(value); setError(''); }} placeholder="Ex.: Tomate italiano" leftIcon={<Icon name="tag" type="feather" color="#9aa49c" size={17}/>} autoCapitalize="sentences"/></View><View style={styles.field}><Text style={styles.label}>Quantidade</Text><Input value={quantity} onChangeText={value => { setQuantity(value); setError(''); }} placeholder="1" keyboardType="number-pad" leftIcon={<Icon name="hash" type="feather" color="#9aa49c" size={17}/>} /></View><View style={styles.field}><Text style={styles.label}>Categoria</Text><View style={styles.chips}>{categories.map(option => <TouchableOpacity key={option} onPress={() => setCategory(option)} style={[styles.chip, category === option && styles.chipSelected]}><Text style={[styles.chipText, category === option && styles.chipTextSelected]}>{option}</Text></TouchableOpacity>)}</View></View>{error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}<Button title="Adicionar à lista" icon={<Icon name="check" type="feather" color="white" size={18} style={{ marginRight: 9 }}/>} onPress={submit} buttonStyle={styles.submit} containerStyle={{ marginTop: 24 }}/><Button title="Cancelar" type="clear" titleStyle={styles.cancel} onPress={() => navigation.goBack()} containerStyle={{ marginTop: 9 }}/></ScreenShell>;
}

const styles = StyleSheet.create({ back: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7, marginBottom: 20, alignSelf: 'flex-start' }, backText: { color: palette.ink, fontSize: 13, fontWeight: '700', marginLeft: 8 }, field: { marginBottom: 10 }, label: { color: palette.ink, fontSize: 13, fontWeight: '800', marginBottom: 7 }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, chip: { paddingHorizontal: 13, paddingVertical: 10, backgroundColor: palette.white, borderRadius: 12, borderWidth: 1, borderColor: palette.line }, chipSelected: { backgroundColor: palette.green, borderColor: palette.green }, chipText: { color: palette.ink, fontSize: 12, fontWeight: '650' }, chipTextSelected: { color: palette.white }, error: { color: '#b24537', fontSize: 13, marginTop: 3 }, submit: { minHeight: 54, borderRadius: 16, backgroundColor: palette.green }, cancel: { color: palette.muted, fontSize: 14, fontWeight: '700' } });
