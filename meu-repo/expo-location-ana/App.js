import React, { useRef, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';

const timeoutMs = 15000;

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('LOCATION_TIMEOUT')), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function meters(value) {
  return value == null ? 'Indisponível' : `${Math.round(value)} m`;
}

function speed(value) {
  return value == null ? 'Indisponível' : `${value.toFixed(2)} m/s`;
}

function Field({ label, value, prominent = false }) {
  return <View style={styles.field}><Text style={styles.coordLabel}>{label}</Text><Text selectable style={prominent ? styles.coord : styles.detail}>{value}</Text></View>;
}

export default function App() {
  const [position, setPosition] = useState(null);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('Toque no botão para solicitar permissão e obter sua localização.');
  const requestId = useRef(0);

  async function locate() {
    const id = ++requestId.current;
    setPosition(null);
    setStatus('loading');
    setMessage('Solicitando permissão de localização…');
    try {
      const permission = await withTimeout(Location.requestForegroundPermissionsAsync(), timeoutMs);
      if (id !== requestId.current) return;
      if (permission.status !== 'granted') {
        setPosition(null);
        setStatus('denied');
        setMessage('Permissão negada. Autorize a localização nas configurações do navegador e tente novamente.');
        return;
      }
      setMessage('Permissão concedida. Obtendo coordenadas…');
      const result = await withTimeout(Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }), timeoutMs);
      if (id !== requestId.current) return;
      setPosition(result);
      setStatus('success');
      setMessage('Localização obtida com sucesso.');
    } catch (error) {
      if (id !== requestId.current) return;
      setPosition(null);
      setStatus('error');
      setMessage(error?.message === 'LOCATION_TIMEOUT'
        ? 'A solicitação excedeu o limite de 15 segundos. Verifique as permissões e os serviços de localização e tente novamente.'
        : 'Não foi possível obter a localização. Verifique as permissões e os serviços de localização e tente novamente.');
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>EXPO · SENSORES DO DISPOSITIVO</Text>
          <Text style={styles.title}>Minha Localização</Text>
          <Text style={styles.subtitle}>Solicite acesso quando quiser e consulte as coordenadas atuais.</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.icon}><Text style={styles.pin}>◎</Text></View>
          <Text style={styles.cardTitle}>Localização em primeiro plano</Text>
          <Text style={styles.description}>O navegador pedirá sua autorização. Nenhuma posição é solicitada antes do toque.</Text>
          <Pressable accessibilityRole="button" onPress={locate} disabled={status === 'loading'} style={({ pressed }) => [styles.button, pressed && styles.pressed, status === 'loading' && styles.disabled]}>
            {status === 'loading' ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Obter minha localização</Text>}
          </Pressable>
          <Text accessibilityLiveRegion="polite" style={[styles.message, status === 'denied' || status === 'error' ? styles.error : status === 'success' ? styles.ok : null]}>{message}</Text>
          {position && <View style={styles.coordinates}>
            <Field label="LATITUDE" value={`${position.coords.latitude.toFixed(6)}°`} prominent />
            <Field label="LONGITUDE" value={`${position.coords.longitude.toFixed(6)}°`} prominent />
            <Field label="ALTITUDE" value={meters(position.coords.altitude)} />
            <Field label="PRECISÃO" value={meters(position.coords.accuracy)} />
            <Field label="PRECISÃO DA ALTITUDE" value={meters(position.coords.altitudeAccuracy)} />
            <Field label="RUMO" value={position.coords.heading == null ? 'Indisponível' : `${position.coords.heading.toFixed(1)}°`} />
            <Field label="VELOCIDADE" value={speed(position.coords.speed)} />
            <Field label="HORÁRIO DA MEDIÇÃO" value={new Date(position.timestamp).toLocaleString('pt-BR')} />
          </View>}
        </View>
        <View style={styles.foot}><Text style={styles.footText}>Funciona no navegador em localhost (contexto seguro).</Text><Text style={styles.footText}>Plataforma: {Platform.OS === 'web' ? 'Web' : Platform.OS}</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f7fb' }, page: { flexGrow: 1, width: '100%', maxWidth: 720, alignSelf: 'center', padding: 28, justifyContent: 'center' },
  header: { marginBottom: 26 }, eyebrow: { color: '#4c6fff', fontSize: 12, fontWeight: '800', letterSpacing: 1.4, marginBottom: 10 }, title: { color: '#152238', fontSize: 34, fontWeight: '800' }, subtitle: { color: '#66758a', fontSize: 16, lineHeight: 24, marginTop: 8 },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 28, shadowColor: '#152238', shadowOpacity: 0.08, shadowRadius: 24, shadowOffset: { width: 0, height: 10 }, elevation: 4 }, icon: { width: 58, height: 58, borderRadius: 18, backgroundColor: '#edf1ff', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }, pin: { color: '#4c6fff', fontSize: 32 }, cardTitle: { fontSize: 21, color: '#152238', fontWeight: '750' }, description: { color: '#66758a', fontSize: 15, lineHeight: 23, marginTop: 9 },
  button: { minHeight: 54, borderRadius: 14, backgroundColor: '#4c6fff', alignItems: 'center', justifyContent: 'center', marginTop: 24 }, pressed: { opacity: 0.85 }, disabled: { opacity: 0.65 }, buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' }, message: { color: '#66758a', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 16 }, error: { color: '#b42318' }, ok: { color: '#087443' },
  coordinates: { backgroundColor: '#f6f8fc', borderRadius: 16, padding: 18, marginTop: 20, gap: 12 }, field: { paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#e3e8f0' }, coordLabel: { color: '#718096', fontSize: 10, fontWeight: '800', letterSpacing: 1.3 }, coord: { color: '#152238', fontSize: 26, fontWeight: '750', marginTop: 4 }, detail: { color: '#152238', fontSize: 16, fontWeight: '650', marginTop: 4 },
  foot: { alignItems: 'center', marginTop: 22, gap: 5 }, footText: { color: '#8793a5', fontSize: 12 }
});
