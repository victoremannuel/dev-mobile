import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  Button,
  Card,
  Checkbox,
  Chip,
  HelperText,
  MD3LightTheme,
  PaperProvider,
  SegmentedButtons,
  Text,
  TextInput,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();

const palette = {
  ink: '#26233A',
  muted: '#777489',
  paper: '#FFFFFF',
  canvas: '#F7F5F2',
  primary: '#6246A5',
  lavender: '#EEE9F8',
  green: '#27856A',
  greenSoft: '#E5F3ED',
  orange: '#B96A20',
  orangeSoft: '#FFF0DC',
  rose: '#B24A5A',
  roseSoft: '#FBE9EC',
  line: '#E9E6E2',
};

const theme = {
  ...MD3LightTheme,
  roundness: 3,
  colors: {
    ...MD3LightTheme.colors,
    primary: palette.primary,
    onPrimary: '#FFFFFF',
    secondary: palette.green,
    background: palette.canvas,
    surface: palette.paper,
    surfaceVariant: '#F1EEF5',
    outline: '#D9D4E0',
    onSurface: palette.ink,
    onSurfaceVariant: palette.muted,
    error: palette.rose,
  },
};

const navigationTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: palette.primary,
    background: palette.canvas,
    card: palette.canvas,
    text: palette.ink,
    border: palette.line,
  },
};

const initialActivities = [
  { id: 'a1', title: 'Lista de exercícios — funções', subject: 'Matemática', priority: 'Alta', description: '', done: false },
  { id: 'a2', title: 'Revisar capítulo 4', subject: 'Biologia', priority: 'Média', description: '', done: false },
  { id: 'a3', title: 'Texto argumentativo: leitura', subject: 'Português', priority: 'Baixa', description: '', done: true },
];

const priorityStyle = {
  Alta: { color: palette.rose, bg: palette.roseSoft },
  Média: { color: palette.orange, bg: palette.orangeSoft },
  Baixa: { color: palette.green, bg: palette.greenSoft },
};

function App() {
  const [activities, setActivities] = useState(initialActivities);

  function toggleActivity(id) {
    setActivities((current) => current.map((activity) => (
      activity.id === id ? { ...activity, done: !activity.done } : activity
    )));
  }

  function addActivity(activity) {
    setActivities((current) => [{ ...activity, id: String(Date.now()), done: false }, ...current]);
  }

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer theme={navigationTheme}>
        <StatusBar style="dark" />
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
          <Stack.Screen name="Agenda">
            {(props) => <AgendaScreen {...props} activities={activities} onToggle={toggleActivity} />}
          </Stack.Screen>
          <Stack.Screen name="NovaAtividade">
            {(props) => <ActivityFormScreen {...props} onSave={addActivity} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

function AgendaScreen({ navigation, activities, onToggle }) {
  const completed = activities.filter((item) => item.done).length;
  const pending = activities.length - completed;
  const today = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false}>
        <BrandHeader today={today} />
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>UM PASSO DE CADA VEZ</Text>
          <Text variant="headlineMedium" style={styles.heroTitle}>Seu foco,{'\n'}no seu ritmo.</Text>
          <Text variant="bodyMedium" style={styles.heroSubtitle}>Organize o que importa e acompanhe seu progresso.</Text>
        </View>
        <View style={styles.summaryRow}>
          <SummaryCard count={pending} label="em aberto" tone="purple" />
          <SummaryCard count={completed} label="concluídas" tone="green" />
          <SummaryCard count={activities.length} label="no total" tone="neutral" />
        </View>
        <View style={styles.sectionHeading}>
          <View>
            <Text variant="titleLarge" style={styles.sectionTitle}>Sua agenda</Text>
            <Text variant="bodySmall" style={styles.sectionCaption}>Pequenos passos também contam.</Text>
          </View>
          <Text style={styles.itemCount}>{activities.length} {activities.length === 1 ? 'item' : 'itens'}</Text>
        </View>
        <View style={styles.activityList}>
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} onToggle={() => onToggle(activity.id)} />
          ))}
        </View>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('NovaAtividade')}
          contentStyle={styles.addButtonContent}
          style={styles.addButton}
          labelStyle={styles.addButtonLabel}
          accessibilityLabel="Adicionar nova atividade"
        >
          Nova atividade
        </Button>
        <Text style={styles.footerNote}>Seu progresso é feito de constância, não de pressa.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function BrandHeader({ today }) {
  return (
    <View style={styles.brandRow}>
      <View style={styles.brandMark}><Text style={styles.brandMarkText}>a.</Text></View>
      <Text style={styles.brandName}>agenda leve</Text>
      <View style={styles.todayPill}><Text style={styles.todayText}>{today.split(',')[0]}</Text></View>
    </View>
  );
}

function SummaryCard({ count, label, tone }) {
  const toneStyle = tone === 'green'
    ? { backgroundColor: palette.greenSoft, color: palette.green }
    : tone === 'purple'
      ? { backgroundColor: palette.lavender, color: palette.primary }
      : { backgroundColor: palette.paper, color: palette.ink };

  return (
    <View style={[styles.summaryCard, { backgroundColor: toneStyle.backgroundColor }]}>
      <Text style={[styles.summaryCount, { color: toneStyle.color }]}>{count}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function ActivityCard({ activity, onToggle }) {
  const badge = priorityStyle[activity.priority];
  return (
    <Card mode="elevated" style={styles.activityCard}>
      <View style={styles.activityRow}>
        <Checkbox
          status={activity.done ? 'checked' : 'unchecked'}
          onPress={onToggle}
          color={palette.green}
          uncheckedColor="#BCB7C5"
          accessibilityLabel={(activity.done ? 'Reabrir ' : 'Concluir ') + activity.title}
        />
        <View style={styles.activityBody}>
          <Text variant="titleMedium" numberOfLines={2} style={[styles.activityTitle, activity.done && styles.doneTitle]}>
            {activity.title}
          </Text>
          <Text variant="bodySmall" style={styles.subjectText}>{activity.subject}</Text>
          {activity.description ? (
            <Text numberOfLines={2} style={styles.descriptionText}>{activity.description}</Text>
          ) : null}
          <View style={styles.metaRow}>
            <Chip compact style={[styles.priorityChip, { backgroundColor: badge.bg }]} textStyle={[styles.priorityText, { color: badge.color }]}>
              {activity.priority}
            </Chip>
            <Text style={[styles.stateText, activity.done && styles.finishedText]}>
              {activity.done ? 'Concluída' : 'Em andamento'}
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );
}

function ActivityFormScreen({ navigation, onSave }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Média');
  const [errors, setErrors] = useState({});

  function save() {
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = 'Informe o título da atividade.';
    if (!subject.trim()) nextErrors.subject = 'Informe a disciplina.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({ title: title.trim(), subject: subject.trim(), description: description.trim(), priority });
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.formScreen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.formTopBar}>
          <Button mode="text" onPress={() => navigation.goBack()} textColor={palette.ink} compact style={styles.backButton}>
            ‹  Voltar
          </Button>
          <Text style={styles.formStep}>NOVA TAREFA</Text>
        </View>
        <ScrollView contentContainerStyle={styles.formContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Text style={styles.eyebrow}>MAIS CLAREZA, MENOS PRESSA</Text>
          <Text variant="headlineMedium" style={styles.formTitle}>O que você{'\n'}quer estudar?</Text>
          <Text variant="bodyMedium" style={styles.formIntro}>Anote os detalhes e deixe o próximo passo combinado com você.</Text>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>TÍTULO</Text>
            <TextInput
              mode="outlined"
              placeholder="Ex.: Revisar a matéria da prova"
              value={title}
              onChangeText={(value) => { setTitle(value); if (errors.title) setErrors((current) => ({ ...current, title: '' })); }}
              error={Boolean(errors.title)}
              outlineStyle={styles.inputOutline}
              style={styles.input}
              contentStyle={styles.inputContent}
              accessibilityLabel="Título da atividade"
            />
            <HelperText type="error" visible={Boolean(errors.title)} style={styles.helperText}>{errors.title}</HelperText>
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>DISCIPLINA</Text>
            <TextInput
              mode="outlined"
              placeholder="Ex.: História"
              value={subject}
              onChangeText={(value) => { setSubject(value); if (errors.subject) setErrors((current) => ({ ...current, subject: '' })); }}
              error={Boolean(errors.subject)}
              outlineStyle={styles.inputOutline}
              style={styles.input}
              contentStyle={styles.inputContent}
              accessibilityLabel="Disciplina"
            />
            <HelperText type="error" visible={Boolean(errors.subject)} style={styles.helperText}>{errors.subject}</HelperText>
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>DESCRIÇÃO <Text style={styles.optionalLabel}>· opcional</Text></Text>
            <TextInput
              mode="outlined"
              placeholder="Um detalhe para lembrar depois..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              outlineStyle={styles.inputOutline}
              style={[styles.input, styles.descriptionInput]}
              contentStyle={styles.inputContent}
              accessibilityLabel="Descrição da atividade"
            />
          </View>
          <View style={[styles.fieldGroup, styles.priorityGroup]}>
            <Text style={styles.fieldLabel}>PRIORIDADE</Text>
            <SegmentedButtons
              value={priority}
              onValueChange={setPriority}
              buttons={[
                { value: 'Baixa', label: 'Baixa' },
                { value: 'Média', label: 'Média' },
                { value: 'Alta', label: 'Alta' },
              ]}
              style={styles.prioritySelector}
            />
          </View>
          <Button
            mode="contained"
            onPress={save}
            contentStyle={styles.saveButtonContent}
            style={styles.saveButton}
            labelStyle={styles.addButtonLabel}
          >
            Salvar atividade
          </Button>
          <Text style={styles.formFootnote}>Você pode ajustar essa atividade a qualquer momento.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: palette.canvas },
  pageContent: { width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 11, paddingBottom: 26 },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 31 },
  brandMark: { width: 31, height: 31, borderRadius: 11, backgroundColor: palette.primary, alignItems: 'center', justifyContent: 'center' },
  brandMarkText: { color: '#FFFFFF', fontSize: 17, lineHeight: 22, fontWeight: '800', letterSpacing: -1 },
  brandName: { color: palette.ink, fontWeight: '700', fontSize: 14, marginLeft: 9, letterSpacing: 0.1 },
  todayPill: { marginLeft: 'auto', borderRadius: 16, paddingHorizontal: 11, paddingVertical: 6, backgroundColor: '#EEEAF2' },
  todayText: { color: palette.muted, textTransform: 'capitalize', fontSize: 11, fontWeight: '600' },
  hero: { marginBottom: 23 },
  eyebrow: { color: palette.primary, fontSize: 10, fontWeight: '800', letterSpacing: 1.65, marginBottom: 10 },
  heroTitle: { color: palette.ink, fontWeight: '700', letterSpacing: -1.1, lineHeight: 43 },
  heroSubtitle: { color: palette.muted, marginTop: 9, maxWidth: 290, lineHeight: 21 },
  summaryRow: { flexDirection: 'row', gap: 10, marginBottom: 28 },
  summaryCard: { flex: 1, minHeight: 75, borderRadius: 16, paddingHorizontal: 13, paddingTop: 12, paddingBottom: 10, borderWidth: 1, borderColor: '#F0EDE9' },
  summaryCount: { fontSize: 23, fontWeight: '700', lineHeight: 27 },
  summaryLabel: { color: palette.muted, fontSize: 10, marginTop: 3, fontWeight: '600' },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  sectionTitle: { color: palette.ink, fontWeight: '700', letterSpacing: -0.35 },
  sectionCaption: { color: palette.muted, marginTop: 2 },
  itemCount: { color: palette.muted, fontSize: 11, fontWeight: '600', backgroundColor: '#EFEBE6', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  activityList: { gap: 10 },
  activityCard: { borderRadius: 16, backgroundColor: palette.paper, elevation: 1, shadowColor: '#302746', shadowOpacity: 0.035, shadowRadius: 7, shadowOffset: { width: 0, height: 3 } },
  activityRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 12, paddingLeft: 6, paddingRight: 13 },
  activityBody: { flex: 1, paddingTop: 4, marginLeft: 4 },
  activityTitle: { color: palette.ink, fontWeight: '650', lineHeight: 21 },
  doneTitle: { color: '#878394', textDecorationLine: 'line-through' },
  subjectText: { color: palette.muted, marginTop: 2 },
  descriptionText: { color: palette.muted, fontSize: 12, lineHeight: 17, marginTop: 6 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 7 },
  priorityChip: { height: 23, borderRadius: 7, justifyContent: 'center' },
  priorityText: { fontSize: 10, lineHeight: 13, fontWeight: '700', marginHorizontal: 0 },
  stateText: { color: palette.muted, fontSize: 10, marginLeft: 8 },
  finishedText: { color: palette.green, fontWeight: '600' },
  addButton: { borderRadius: 13, marginTop: 19, backgroundColor: palette.primary, elevation: 1 },
  addButtonContent: { height: 49 },
  addButtonLabel: { fontSize: 14, fontWeight: '700', letterSpacing: 0.1 },
  footerNote: { textAlign: 'center', color: '#9894A1', fontSize: 10, marginTop: 14 },
  formScreen: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center' },
  formTopBar: { minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  backButton: { marginLeft: -7 },
  formStep: { color: palette.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1.3, marginRight: 6 },
  formContent: { paddingHorizontal: 22, paddingTop: 13, paddingBottom: 25 },
  formTitle: { color: palette.ink, fontWeight: '700', letterSpacing: -1, lineHeight: 42 },
  formIntro: { color: palette.muted, lineHeight: 21, maxWidth: 325, marginTop: 7, marginBottom: 22 },
  fieldGroup: { marginBottom: 12 },
  fieldLabel: { color: palette.ink, fontSize: 10, fontWeight: '800', letterSpacing: 1.1, marginBottom: 7, marginLeft: 1 },
  optionalLabel: { color: '#A6A2AE', fontWeight: '500', letterSpacing: 0, textTransform: 'none' },
  input: { backgroundColor: palette.paper, height: 51 },
  inputOutline: { borderRadius: 11 },
  inputContent: { fontSize: 13 },
  helperText: { minHeight: 0, paddingTop: 0, paddingBottom: 0, marginLeft: 1 },
  descriptionInput: { minHeight: 82 },
  priorityGroup: { marginTop: 2, marginBottom: 23 },
  prioritySelector: { height: 42 },
  saveButton: { borderRadius: 13, backgroundColor: palette.primary },
  saveButtonContent: { height: 49 },
  formFootnote: { color: '#9894A1', fontSize: 10, textAlign: 'center', marginTop: 14 },
});

export default App;
