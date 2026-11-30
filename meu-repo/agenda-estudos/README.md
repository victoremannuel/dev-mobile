# Agenda Leve

Aplicativo de estudos feito com Expo, JavaScript, React Native Paper e React Navigation. O projeto tem duas telas: agenda e cadastro de atividade. Os dados são mantidos em useState durante a sessão.

## Executar

Requer Node.js e npm instalados.

    npm install
    npm run web -- --port 8081

Para abrir o projeto no Expo Go, inicie o servidor e escaneie o QR code com a versão do Expo Go compatível com o SDK:

    npm start

O projeto não adiciona módulos nativos próprios. react-native-screens e react-native-safe-area-context são componentes nativos listados pela documentação Expo como incluídos no Expo Go; as versões instaladas são as recomendadas para o SDK 58. expo-font também pertence ao SDK e é necessário para @expo/vector-icons. A interface Paper e a lógica de navegação são JavaScript; a pilha nativa usa react-native-screens.

O Expo Go tem um conjunto fixo de módulos nativos. Bibliotecas que adicionem código nativo não incluído exigem um development build. Esta entrega foi validada na web; não foi executada em um dispositivo com Expo Go.

## Pesquisa: kits de interface para React Native

Pesquisa realizada em **30/11/2026**. Versões são as versões latest publicadas no registro npm, com a data de publicação da versão. Estrelas são a contagem do GitHub no momento da consulta. Downloads são os números da API oficial do npm para a semana **23/11/2026 a 29/11/2026**. Esses indicadores são retratos daquela data e podem mudar.

### 1. Atualização do React Native Paper

O React Native Paper estava na versão **5.15.5**, publicada em **16/11/2026**. A publicação ocorreu dentro dos 12 meses anteriores à consulta, então o kit atende ao critério de atualização da atividade.

### 2. Adoção observável

O repositório oficial registrava **14.507 estrelas**. O pacote react-native-paper registrava **589.121 downloads** na semana consultada. Estrelas e downloads indicam interesse e uso do ecossistema; não garantem qualidade ou compatibilidade de um aplicativo específico.

### 3. Design e personalização

Paper implementa componentes baseados no Material Design 3. O aplicativo define uma paleta própria por meio do tema MD3LightTheme e fornece esse tema ao PaperProvider.

### 4. Compatibilidade com Expo

O projeto usa Expo SDK **58.1.0**, publicado em **26/11/2026**. As dependências nativas de navegação e área segura foram instaladas com expo install, que seleciona versões compatíveis com o SDK. O app web usa react-native-web.

### 5. Plataformas

O mesmo código JavaScript atende Android, iOS e web. Nesta atividade, a validação visual e de interações foi feita na versão web em viewport móvel de **390 × 844 px**.

### 6. Componentes Paper usados

O Paper fornece os controles visuais de formulário e agenda. A tabela abaixo identifica os componentes efetivamente usados no código.

### 7. Navegação entre telas

React Navigation organiza as duas telas em uma pilha nativa. A tela de cadastro devolve os dados à tela inicial ao salvar; a agenda continua responsável pelo estado compartilhado.

### 8. Alternativas consultadas

Paper foi escolhido por ter lançamento recente, documentação oficial para tema, componentes prontos para os campos solicitados e integração simples com Expo. A tabela compara versões e sinais públicos coletados no mesmo período.

| Kit / pacote npm | Versão latest | Publicação da versão | Estrelas GitHub | Downloads npm na semana |
| --- | ---: | --- | ---: | ---: |
| React Native Paper — react-native-paper | 5.15.5 | 16/11/2026 | 14.507 | 589.121 |
| Tamagui — tamagui | 3.3.3 | 13/11/2026 | 14.324 | 270.986 |
| React Native Elements — @rneui/themed | 5.0.0 | 19/01/2026 | 25.874 | 57.598 |
| UI Kitten — @ui-kitten/components | 6.2.1 | 06/10/2026 | 10.670 | 12.249 |
| Gluestack UI — @gluestack-ui/themed | 1.1.73 | 08/04/2025 | 5.368 | 32.609 |
| NativeBase — native-base | 3.4.28 | 06/03/2023 | 20.363 | 51.971 |

NativeBase aparece na comparação como alternativa conhecida, mas sua versão latest consultada é de 2023. As demais alternativas diferem em API, estilo e composição; a tabela não é uma avaliação de qualidade.

### 9. Referências oficiais e dados

- [React Native Paper: documentação e início](https://callstack.github.io/react-native-paper/)
- [React Native Paper: tema](https://callstack.github.io/react-native-paper/docs/guides/theming/)
- [Repositório React Native Paper](https://github.com/callstack/react-native-paper)
- [Registro npm: React Native Paper](https://www.npmjs.com/package/react-native-paper)
- [API de downloads npm: React Native Paper](https://api.npmjs.org/downloads/point/last-week/react-native-paper)
- [GitHub API: estrelas do React Native Paper](https://api.github.com/repos/callstack/react-native-paper)
- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/)
- [Expo: desenvolvimento para web](https://docs.expo.dev/workflow/web/)
- [React Navigation: instalação](https://reactnavigation.org/docs/getting-started/)
- [React Navigation: native stack](https://reactnavigation.org/docs/native-stack-navigator/)
- [Expo: bibliotecas de terceiros e Expo Go](https://docs.expo.dev/workflow/using-libraries/)
- [Expo SDK: react-native-screens](https://docs.expo.dev/versions/v58.0.0/sdk/screens/)
- [Expo SDK: react-native-safe-area-context](https://docs.expo.dev/versions/v58.0.0/sdk/safe-area-context/)
- [Tamagui](https://tamagui.dev/), [React Native Elements](https://reactnativeelements.com/), [UI Kitten](https://akveo.github.io/react-native-ui-kitten/), [Gluestack UI](https://gluestack.io/) e [NativeBase](https://nativebase.io/)

Para a tabela comparativa, os mesmos endpoints de metadados do npm, de downloads e do GitHub foram consultados para cada pacote e repositório oficial. Os downloads da semana foram obtidos em https://api.npmjs.org/downloads/point/last-week/<pacote>. A versão e a data vieram do latest e do histórico de publicação do registro npm.

| Fonte dos dados comparativos | Paper | Tamagui | React Native Elements | UI Kitten | Gluestack UI | NativeBase |
| --- | --- | --- | --- | --- | --- | --- |
| Pacote npm | [react-native-paper](https://registry.npmjs.org/react-native-paper) | [tamagui](https://registry.npmjs.org/tamagui) | [@rneui/themed](https://registry.npmjs.org/@rneui/themed) | [@ui-kitten/components](https://registry.npmjs.org/@ui-kitten/components) | [@gluestack-ui/themed](https://registry.npmjs.org/@gluestack-ui/themed) | [native-base](https://registry.npmjs.org/native-base) |
| Repositório GitHub | [callstack/react-native-paper](https://api.github.com/repos/callstack/react-native-paper) | [tamagui/tamagui](https://api.github.com/repos/tamagui/tamagui) | [react-native-elements/react-native-elements](https://api.github.com/repos/react-native-elements/react-native-elements) | [akveo/react-native-ui-kitten](https://api.github.com/repos/akveo/react-native-ui-kitten) | [gluestack/gluestack-ui](https://api.github.com/repos/gluestack/gluestack-ui) | [GeekyAnts/NativeBase](https://api.github.com/repos/GeekyAnts/NativeBase) |
| Downloads npm na semana | [API](https://api.npmjs.org/downloads/point/last-week/react-native-paper) | [API](https://api.npmjs.org/downloads/point/last-week/tamagui) | [API](https://api.npmjs.org/downloads/point/last-week/%40rneui%2Fthemed) | [API](https://api.npmjs.org/downloads/point/last-week/%40ui-kitten%2Fcomponents) | [API](https://api.npmjs.org/downloads/point/last-week/%40gluestack-ui%2Fthemed) | [API](https://api.npmjs.org/downloads/point/last-week/native-base) |

## Componentes do aplicativo

| Componente | Responsabilidade |
| --- | --- |
| AgendaScreen | Apresenta o resumo, os contadores e a lista de atividades. |
| BrandHeader | Exibe a marca e o dia da semana. |
| SummaryCard | Mostra um contador de tarefas abertas, concluídas ou totais. |
| ActivityCard | Exibe título, disciplina, prioridade e situação; permite alternar conclusão. |
| ActivityFormScreen | Reúne os campos, valida título e disciplina e salva a atividade. |
| PaperProvider e tema | Aplicam cores e tokens próprios aos componentes Paper. |
| Stack.Navigator | Alterna entre agenda e cadastro. |

Os controles Paper usados são Button, Card, Checkbox, Chip, HelperText, SegmentedButtons, Text e TextInput.

## Capturas de tela

As imagens abaixo foram capturadas do app em execução no navegador, em **390 × 844 px**.

### Agenda

![Tela inicial com atividades e contadores](screenshots/tela-principal.png)

### Nova atividade

![Formulário de nova atividade](screenshots/tela-cadastro.png)
