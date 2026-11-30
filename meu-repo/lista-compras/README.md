# Lista de Compras

## 1. Sobre o projeto

Aplicativo Expo em JavaScript para organizar uma ida ao mercado. A lista começa com quatro produtos e permite marcar como comprado, remover e cadastrar novos itens com nome, quantidade e categoria.

## 2. Tecnologias e versões instaladas

Versões instaladas no `package-lock.json` (coleta em 30/11/2026): Expo **54.0.38**, React **19.1.0**, React Native **0.81.5**, `@rneui/themed` **5.0.0**, `@rneui/base` **5.0.0**, React Navigation Native **7.5.2** e React Navigation Native Stack **7.21.1**.

## 3. Pesquisa de atualização e adoção

Consulta realizada em 30/11/2026 nas APIs públicas oficiais. O registro npm de `@rneui/themed` informa versão mais recente **5.0.0**, publicada em **19/01/2026**, dentro dos 12 meses anteriores. A API de downloads informa **57.598 downloads** na semana de 23 a 29/11/2026. O repositório oficial `react-native-elements/react-native-elements` informa **25.874 estrelas** e atualização em 30/11/2026. Os números são retratos das fontes na data da coleta e podem mudar.

## 4. Comparação de kits visuais

Downloads semanais consultados na API npm de 23 a 29/11/2026; estrelas e atualização vêm dos respectivos repositórios oficiais, consultados em 30/11/2026.

| Kit | Atualização e downloads | Estrelas GitHub | Decisão |
| --- | --- | ---: | --- |
| React Native Elements (`@rneui/themed`) | 5.0.0 publicada em 19/01/2026; 57.598 downloads de `@rneui/themed` e 82.514 de `@rneui/base` na semana | 25.874 | Escolhido: cumpre o requisito de atualização e oferece os componentes empregados no app. |
| gluestack-ui (`@gluestack-ui/themed`) | 32.609 downloads na semana; a comparação de adoção não determina o requisito de versão do RNEUI | 5.368 no repositório gluestack/gluestack-ui | Alternativa considerada; desnecessária porque o RNEUI está atualizado no período. |
| React Native Paper | 589.121 downloads na semana | 14.507 no repositório callstack/react-native-paper | Não escolhido; a atividade proíbe esse kit. |

Downloads são por pacote (o RNEUI separa `themed` e `base`) e não equivalem a usuários únicos. Estrelas não medem qualidade nem atividade por si só. Fontes: [npm downloads API](https://api.npmjs.org/downloads/point/last-week/%40rneui%2Fthemed), [RNEUI GitHub](https://github.com/react-native-elements/react-native-elements), [gluestack GitHub](https://github.com/gluestack/gluestack-ui), [Paper GitHub](https://github.com/callstack/react-native-paper).

## 5. Estrutura e componentes

O estado da lista vive no componente raiz `App` com `useState`; atualizações usam cópias de arrays (`map`, `filter` e spread). O Stack Navigator mantém duas telas: lista e formulário. O tema próprio está em `theme.js`.

| Componente | Papel |
| --- | --- |
| `ScreenShell` | Fundo, largura máxima e rolagem comuns. |
| `TopHeading` | Identidade da tela, título e texto de apoio. |
| `ProgressCard` | Contador de comprados, total e barra de progresso (`Card`, `LinearProgress` do RNEUI). |
| `ProductRow` | Produto, checkbox, quantidade e ação de remover (`CheckBox`, `Icon` do RNEUI). |
| `CategoryTag` | Identificação visual da categoria. |
| `ListScreen` | Lista inicial, estado vazio e navegação para cadastro. |
| `AddProductScreen` | Formulário controlado e validação. |

## 6. Funcionalidades

- Lista inicial de abacate, arroz integral, leite e pão de fermentação natural, com quantidade e categoria.
- Marcação e desmarcação de comprado, com contador e progresso atualizados.
- Remoção de produtos.
- Cadastro com nome não vazio, quantidade inteira positiva e escolha de categoria.
- Retorno à lista após adicionar ou cancelar o cadastro.

## 7. Instalação e execução

Requer Node.js e npm. Na pasta do projeto:

```bash
npm install
npm run web
```

O servidor web usa a porta **8082**. Para iniciar o servidor Expo sem forçar web, use `npm start`.

## 8. Capturas reais no navegador

Capturadas do app em execução no Chromium headless com viewport CSS de **390 × 844** pixels.

**Lista**

![Tela da lista em 390 × 844](screenshots/tela-principal.png)

**Formulário de cadastro**

![Tela de cadastro em 390 × 844](screenshots/tela-cadastro.png)

## 9. Verificações e fontes oficiais

`expo-doctor`: **18/18 verificações aprovadas**. `npx expo install --check`: dependências compatíveis com SDK 54. Interação no navegador: a tela inicial mostrou quatro itens; o teste marcou um produto e observou o contador `1 / 4`; o formulário vazio mostrou erro; cadastrar “Tomate cereja” adicionou o quinto item; remover o novo item o retirou da tela. Capturas reais estão em `screenshots/`.

Fontes oficiais consultadas para documentação e versões:

- [Expo: criação e execução de projetos](https://docs.expo.dev/)
- [Expo: desenvolvimento web](https://docs.expo.dev/guides/using-react-native-web/)
- [React: referência de `useState`](https://react.dev/reference/react/useState)
- [React Navigation: configuração inicial](https://reactnavigation.org/docs/getting-started/)
- [React Navigation: Native Stack](https://reactnavigation.org/docs/native-stack-navigator/)
- [React Native Elements: documentação](https://reactnativeelements.com/docs/)
- [npm: versão e data de publicação de `@rneui/themed`](https://registry.npmjs.org/@rneui%2Fthemed)
- [npm: API de downloads semanais](https://api.npmjs.org/downloads/point/last-week/%40rneui%2Fthemed)
- [GitHub: métricas de adoção e atualização](https://github.com/react-native-elements/react-native-elements)

Nota de instalação: RNEUI 5.0.0 publica peers opcionais de ferramentas de teste que levam o npm a selecionar um `react-test-renderer` incompatível com o React 19.1 do Expo SDK 54. O projeto fixa `react-test-renderer` 19.1.0 em `devDependencies`, alinhado ao React do SDK; assim `npm install` normal funciona sem ignorar peers. O renderer é dependência de desenvolvimento, não é usado pelo aplicativo.
