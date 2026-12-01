# Expo Network — monitoramento de conectividade

Aplicativo de atividade prática para consultar e acompanhar a conectividade em Expo e apresentar o estado da rede em uma tela web.

## Parte 1 — pesquisa

Pesquisa consultada em 1º de dezembro de 2026. O projeto usa Expo SDK 58 (`expo@~58.1.0`) e `expo-network@~58.0.6`; `npx expo install --check` confirmou que a versão do módulo é compatível com o SDK instalado. A documentação do pacote lista suporte a Android, iOS, tvOS e Web.

**Permissões e compatibilidade.** No Android, o Expo adiciona automaticamente as permissões `ACCESS_NETWORK_STATE` e `ACCESS_WIFI_STATE`. A consulta do estado de rede não pede autorização de runtime ao usuário. Em iOS, tvOS e web, a API também não apresenta diálogo de permissão para consultar conectividade. No navegador, o tipo pode ser `UNKNOWN` quando há conexão e `NONE` quando não há; `isConnected` e `isInternetReachable` são propriedades opcionais de `NetworkState`. A implementação web usa `navigator.onLine`, que indica a conectividade reportada pelo navegador e não comprova acesso a um servidor específico.

**Três APIs pesquisadas.**

1. `Network.getNetworkStateAsync()`: não recebe parâmetros; retorna `Promise<NetworkState>` com `type`, `isConnected` e `isInternetReachable` opcionais.
2. `Network.addNetworkStateListener(listener)`: recebe um callback `listener(event: NetworkStateEvent) => void`, chamado com o novo `NetworkState`; retorna `EventSubscription`, que expõe `remove()` para cancelar a inscrição.
3. `Network.useNetworkState()`: hook sem parâmetros; retorna `NetworkState` e inicia consulta e listener, removendo a inscrição quando o componente é desmontado.

**Fontes consultadas.** [Expo Network SDK](https://docs.expo.dev/versions/latest/sdk/network/) — APIs, plataformas e permissões; [pacote expo-network no npm](https://www.npmjs.com/package/expo-network) — pacote e versões publicadas; [MDN Navigator.onLine](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine), [evento online](https://developer.mozilla.org/en-US/docs/Web/API/Window/online_event) e [evento offline](https://developer.mozilla.org/en-US/docs/Web/API/Window/offline_event) — comportamento de conectividade no navegador.

## Parte 2 — casos de teste e evidências

| Campo | CT01 — conectado | CT02 — desconectado e recuperação |
|---|---|---|
| Identificador e título | CT01 — consulta manual com rede conectada | CT02 — listener offline, consulta manual e recuperação online |
| Objetivo | Confirmar a leitura manual do estado conectado. | Confirmar que o listener informa desconexão, que a leitura manual acompanha o estado offline e que a recuperação online atualiza a tela. |
| Pré-condições | Aplicação web aberta em Chromium, servidor na porta 8081 e conexão disponível. | Aplicação web aberta em Chromium, servidor na porta 8081 e conexão inicialmente disponível. |
| Passos | 1. Abrir `http://localhost:8081`. 2. Clicar manualmente em **Verificar conexão**. 3. Conferir “Conectado”. | 1. Abrir `http://localhost:8081`. 2. Clicar manualmente em **Verificar conexão** e confirmar “Conectado”. 3. Emular offline no contexto Chromium. 4. Aguardar “Desconectado” pelo listener e clicar manualmente em **Verificar conexão**. 5. Capturar a tela desconectada. 6. Restaurar online e confirmar “Conectado”. |
| Dados de entrada | Chromium 1255 via Playwright 1.65.1; `http://localhost:8081`; estado online; clique manual no botão **Verificar conexão**. | Chromium 1255 via Playwright 1.65.1; `http://localhost:8081`; `context.setOffline(true)` e `context.setOffline(false)`; clique manual no botão **Verificar conexão** tanto online quanto offline. |
| Resultado esperado | A consulta retorna conectado e a tela apresenta “Conectado”. | O listener atualiza para “Desconectado”; a consulta manual mantém esse estado; após online, o listener restaura “Conectado”. |
| Resultado obtido | Clique manual executado; tela mostrou “Conectado”. Captura: [screenshots/ct01-conectado.png](screenshots/ct01-conectado.png). | Cliques manuais online e offline executados; offline mostrou “Desconectado” e o retorno a online mostrou “Conectado”. Nenhum erro JavaScript ocorreu. Captura offline: [screenshots/ct02-desconectado.png](screenshots/ct02-desconectado.png). |
| Situação | APROVADO | APROVADO |

## Parte 3 — aplicativo, instalação, capturas e limitações

O aplicativo apresenta status, tipo de conexão, disponibilidade da internet e horário da última atualização. A consulta inicial usa `getNetworkStateAsync()` e as mudanças automáticas usam `addNetworkStateListener()`. O botão **Verificar conexão** executa nova consulta manual. Na web, o módulo `expo-network` instalado registra internamente eventos `online` e `offline` e publica as mudanças pelo listener Expo. A resposta da consulta manual ou inicial não sobrescreve uma notificação mais recente.

Instalação e verificação:

```bash
npm install
npx expo install expo-network react-dom react-native-web
npx expo install --check
npx expo-doctor
npx expo lint
```

Para executar no navegador:

```bash
npm run web -- --port 8081
```

Com o servidor em execução, abra [http://localhost:8081](http://localhost:8081). `npx expo install --check` confirmou dependências compatíveis e `npx expo-doctor` passou 20/20 verificações.

Capturas reais dos CTs: [CT01 — conectado](screenshots/ct01-conectado.png) e [CT02 — desconectado](screenshots/ct02-desconectado.png). Os testes foram feitos no navegador Chromium 1255 instalado no cache do usuário, com estado offline emulado pelo contexto do Playwright; não houve corte físico da conexão da máquina. `npm install` foi executado pelo scaffolder e novamente ao adicionar suporte web; o npm reportou três vulnerabilidades moderadas. A versão web usa o estado que o navegador reporta e não prova que a internet ou um serviço externo esteja acessível. Não foram executados testes em aparelhos Android ou iOS. `npx tsc --noEmit` não se aplica porque este projeto usa JavaScript e não contém configuração TypeScript (`tsconfig.json`).
