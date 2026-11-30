import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeProvider } from '@rneui/themed';
import ListScreen from './screens/ListScreen';
import AddProductScreen from './screens/AddProductScreen';
import { theme } from './theme';

const Stack = createNativeStackNavigator();
const initialItems = [
  { id: 1, name: 'Abacate', quantity: 2, category: 'Hortifruti', bought: false },
  { id: 2, name: 'Arroz integral', quantity: 1, category: 'Mercearia', bought: false },
  { id: 3, name: 'Leite', quantity: 2, category: 'Laticínios', bought: false },
  { id: 4, name: 'Pão de fermentação natural', quantity: 1, category: 'Padaria', bought: false },
];

export default function App() {
  const [items, setItems] = useState(initialItems);
  function addItem(product) { setItems(current => [...current, { ...product, id: Date.now(), bought: false }]); }
  function toggleItem(id) { setItems(current => current.map(item => item.id === id ? { ...item, bought: !item.bought } : item)); }
  function removeItem(id) { setItems(current => current.filter(item => item.id !== id)); }
  return <ThemeProvider theme={theme}><NavigationContainer><Stack.Navigator initialRouteName="List" screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#f5f7f2' }, animation: 'slide_from_right' }}><Stack.Screen name="List">{({ navigation }) => <ListScreen items={items} onToggle={toggleItem} onRemove={removeItem} onAdd={() => navigation.navigate('AddProduct')}/>}</Stack.Screen><Stack.Screen name="AddProduct">{props => <AddProductScreen {...props} onSave={addItem}/>}</Stack.Screen></Stack.Navigator></NavigationContainer></ThemeProvider>;
}
