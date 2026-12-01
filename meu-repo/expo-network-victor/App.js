import { useEffect, useRef, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Network from 'expo-network';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [network, setNetwork] = useState({
    type: Network.NetworkStateType.UNKNOWN,
    isConnected: null,
    isInternetReachable: null,
  });
  const [updatedAt, setUpdatedAt] = useState('Consultando…');
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const networkEventVersion = useRef(0);

  useEffect(() => {
    let active = true;
    const update = (state) => {
      if (!active) return;
      setNetwork(state);
      setUpdatedAt(new Date().toLocaleTimeString('pt-BR'));
      setErrorMessage('');
    };

    const subscription = Network.addNetworkStateListener((state) => {
      networkEventVersion.current += 1;
      update(state);
    });

    const requestVersion = networkEventVersion.current;
    Network.getNetworkStateAsync().then((state) => {
      if (requestVersion === networkEventVersion.current) update(state);
    }).catch(() => {
      if (active && requestVersion === networkEventVersion.current) {
        setNetwork({ type: Network.NetworkStateType.UNKNOWN, isConnected: null, isInternetReachable: null });
        setUpdatedAt(new Date().toLocaleTimeString('pt-BR'));
        setErrorMessage('Não foi possível consultar o estado da rede. Tente novamente.');
      }
    });

    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  async function refreshNetworkState() {
    const requestVersion = networkEventVersion.current;
    setRefreshing(true);
    try {
      const state = await Network.getNetworkStateAsync();
      if (requestVersion === networkEventVersion.current) {
        setNetwork(state);
        setUpdatedAt(new Date().toLocaleTimeString('pt-BR'));
        setErrorMessage('');
      }
    } catch {
      if (requestVersion === networkEventVersion.current) {
        setNetwork({ type: Network.NetworkStateType.UNKNOWN, isConnected: null, isInternetReachable: null });
        setUpdatedAt(new Date().toLocaleTimeString('pt-BR'));
        setErrorMessage('Não foi possível consultar o estado da rede. Tente novamente.');
      }
    } finally {
      setRefreshing(false);
    }
  }

  const connected = network.isConnected === true;
  const statusLabel = network.isConnected == null ? errorMessage ? 'Falha na consulta' : 'Verificando conexão' : connected ? 'Conectado' : 'Desconectado';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>EXPO NETWORK · ATIVIDADE PRÁTICA</Text>
          <Text style={styles.title}>Monitor de Conexão</Text>
          <Text style={styles.subtitle}>Acompanhe a conectividade do dispositivo em tempo real.</Text>
        </View>

        <View style={[styles.statusCard, connected ? styles.onlineCard : styles.offlineCard]}>
          <View style={[styles.statusDot, connected ? styles.onlineDot : styles.offlineDot]} />
          <View style={styles.statusCopy}>
            <Text style={styles.statusLabel}>{statusLabel}</Text>
            <Text style={styles.statusDetail}>
              {network.isConnected == null ? errorMessage ? 'Consulte novamente pelo botão abaixo' : 'Aguardando a primeira leitura' : connected ? 'A rede está disponível' : 'Sem conexão de rede'}
            </Text>
          </View>
          <Text style={styles.statusIcon}>{connected ? '✓' : '!'}</Text>
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Detalhes da rede</Text>
          <InfoRow label="Tipo de conexão" value={String(network.type ?? 'Desconhecido')} />
          <InfoRow label="Conectado" value={network.isConnected == null ? 'Desconhecido' : network.isConnected ? 'Sim' : 'Não'} />
          <InfoRow label="Internet alcançável" value={network.isInternetReachable == null ? 'Desconhecido' : network.isInternetReachable ? 'Sim' : 'Não'} />
          <InfoRow label="Última atualização" value={updatedAt} last />
        </View>

        {errorMessage ? <Text accessibilityLiveRegion="polite" style={styles.errorMessage}>{errorMessage}</Text> : null}
        <Pressable accessibilityRole="button" onPress={refreshNetworkState} disabled={refreshing} style={({ pressed }) => [styles.refreshButton, pressed && styles.refreshButtonPressed, refreshing && styles.refreshButtonDisabled]}>
          <Text style={styles.refreshButtonText}>{refreshing ? 'Verificando…' : 'Verificar conexão'}</Text>
        </Pressable>

        <View style={styles.note}>
          <Text style={styles.noteMark}>i</Text>
          <Text style={styles.noteText}>No navegador, o tipo de rede pode aparecer como UNKNOWN. Os eventos online e offline atualizam o estado quando a conexão muda.</Text>
        </View>
        <Text style={styles.footer}>A tela é atualizada automaticamente quando a conexão muda.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value, last }) {
  return (
    <View style={[styles.infoRow, last && styles.lastInfoRow]}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F7FC' },
  page: { flexGrow: 1, width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 44 },
  header: { marginBottom: 30 },
  eyebrow: { color: '#1677C8', fontSize: 12, fontWeight: '800', letterSpacing: 1.25, marginBottom: 12 },
  title: { color: '#14273D', fontSize: 34, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { color: '#63758A', fontSize: 16, lineHeight: 24, marginTop: 10 },
  statusCard: { minHeight: 112, borderRadius: 18, padding: 22, flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  onlineCard: { backgroundColor: '#E7F7EF' },
  offlineCard: { backgroundColor: '#FFF1EC' },
  statusDot: { width: 14, height: 14, borderRadius: 7, marginRight: 16 },
  onlineDot: { backgroundColor: '#20A466' },
  offlineDot: { backgroundColor: '#E66C45' },
  statusCopy: { flex: 1 },
  statusLabel: { color: '#173047', fontSize: 21, fontWeight: '800' },
  statusDetail: { color: '#617488', fontSize: 14, marginTop: 5 },
  statusIcon: { color: '#173047', fontSize: 23, fontWeight: '700', marginLeft: 12 },
  panel: { backgroundColor: '#FFFFFF', borderColor: '#E2EAF2', borderWidth: 1, borderRadius: 18, paddingHorizontal: 22, paddingTop: 21, marginBottom: 18 },
  refreshButton: { minHeight: 52, borderRadius: 13, backgroundColor: '#1677C8', alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  refreshButtonPressed: { opacity: 0.85 },
  refreshButtonDisabled: { opacity: 0.65 },
  refreshButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  errorMessage: { color: '#B44336', fontSize: 14, lineHeight: 20, marginBottom: 12, textAlign: 'center' },
  panelTitle: { color: '#1B324A', fontSize: 17, fontWeight: '800', marginBottom: 7 },
  infoRow: { minHeight: 53, borderBottomColor: '#EDF1F5', borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  lastInfoRow: { borderBottomWidth: 0 },
  infoLabel: { color: '#64778B', fontSize: 14 },
  infoValue: { color: '#223A52', fontSize: 14, fontWeight: '700' },
  note: { backgroundColor: '#EAF3FB', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'flex-start', gap: 11 },
  noteMark: { color: '#1677C8', borderColor: '#9CC9ED', borderWidth: 1, width: 20, height: 20, textAlign: 'center', lineHeight: 18, borderRadius: 10, fontWeight: '800', overflow: 'hidden' },
  noteText: { color: '#49647D', fontSize: 13, lineHeight: 19, flex: 1 },
  footer: { color: '#8291A2', fontSize: 12, textAlign: 'center', marginTop: 26 },
});
