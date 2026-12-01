# Localização em primeiro plano com Expo

## Parte 1 — pesquisa

### Identificação, versão e compatibilidade

Este exercício usa **Expo SDK 58.1.0** e **`expo-location` 58.0.23** (faixa declarada `~58.0.23`, instalada com `npx expo install expo-location`). A versão do módulo é compatível com o SDK instalado, como confirmado por `npx expo install --check`. O pacote suporta Android, iOS e Web. O aplicativo solicita somente localização em primeiro plano. No Android, `app.json` declara `ACCESS_COARSE_LOCATION` e `ACCESS_FINE_LOCATION`; no iOS e na Web, o sistema ou navegador apresenta o pedido de permissão ao usuário.

### APIs usadas

1. **`requestForegroundPermissionsAsync()`** — não recebe parâmetros. Solicita autorização de localização enquanto o aplicativo está em primeiro plano e retorna `Promise<LocationPermissionResponse>`. A resposta inclui `status` (`granted`, `denied` ou `undetermined`), `granted`, `canAskAgain` e `expires`; também pode incluir detalhes de precisão específicos da plataforma. A tela usa essa chamada após o toque explícito no botão e só continua se `status` for `granted`.
2. **`getCurrentPositionAsync(options)`** — recebe `LocationOptions` opcional, cujo padrão é `{}`. Este aplicativo passa `{ accuracy: Location.Accuracy.Balanced }`, precisão equilibrada. Retorna `Promise<LocationObject>`: `coords` contém latitude, longitude, altitude, precisão horizontal, precisão da altitude, rumo e velocidade; `timestamp` registra quando a posição foi obtida. Campos que o navegador não fornecer aparecem como “Indisponível”.
3. **`getForegroundPermissionsAsync()`** — não recebe parâmetros. Consulta a autorização atual sem abrir um novo pedido e retorna `Promise<LocationPermissionResponse>`, com os mesmos campos de status e metadados da resposta de permissão. É útil para atualizar a interface quando a permissão pode ter sido alterada nas configurações do sistema ou navegador.

### Fontes

- [Expo Location SDK](https://docs.expo.dev/versions/latest/sdk/location/) — plataformas, permissões em primeiro plano, `LocationOptions`, precisão e formato de `LocationObject`.
- [Pacote `expo-location` no npm](https://www.npmjs.com/package/expo-location) — versão publicada, instalação e informações do módulo.
- [MDN: Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API) — obtenção de posição, permissão e requisito de contexto seguro; `localhost` é aceito para desenvolvimento local.
- [MDN: Permissions API](https://developer.mozilla.org/en-US/docs/Web/API/Permissions_API) — consulta e estados das permissões gerenciadas pelo navegador.

## Parte 2 — casos de teste

### CT01 — posição com permissão concedida

| Campo | Registro |
| --- | --- |
| Identificador e título | CT01 — posição com permissão concedida |
| Objetivo | Confirmar que o pedido explícito obtém e mostra a posição após a autorização. |
| Pré-condições | Chromium real; servidor em `http://localhost:8082`; geolocalização permitida para a origem; posição do navegador emulada em latitude `-15.7939`, longitude `-47.8828`. |
| Passos | Abrir a página, tocar em **Obter minha localização** e aguardar o resultado. |
| Dados | Latitude `-15.793900°`, longitude `-47.882800°`, precisão `20 m`; altitude, precisão da altitude, rumo e velocidade indisponíveis; horário `01/12/2026, 16:14:59` (relógio local da execução). |
| Resultado esperado | Exibir os oito campos do objeto de posição, confirmar sucesso e preservar as coordenadas retornadas pelo navegador. |
| Resultado obtido (real) | Obtido: os oito campos apareceram; coordenadas e precisão corresponderam à configuração do navegador. Captura: [CT01 — localização](screenshots/ct01-localizacao.png). |
| Situação | PASSOU no navegador Chromium headless com a Geolocation API real do navegador; sem mocks da API Expo ou da geolocalização. |

### CT02 — permissão negada

| Campo | Registro |
| --- | --- |
| Identificador e título | CT02 — permissão negada |
| Objetivo | Confirmar que a recusa é comunicada e que a tela não mantém nem apresenta posição. |
| Pré-condições | Chromium real; servidor em `http://localhost:8082`; geolocalização bloqueada para a origem. |
| Passos | Bloquear a permissão no contexto do navegador, recarregar a página, tocar em **Obter minha localização** e aguardar a resposta. |
| Dados | Origem `http://localhost:8082`; permissão negada pelo navegador; nenhuma coordenada apresentada. |
| Resultado esperado | Mostrar mensagem de permissão negada e deixar os dados de posição vazios. |
| Resultado obtido (real) | A mensagem “Permissão negada” apareceu; a tela não mostrou posição. Captura: [CT02 — permissão negada](screenshots/ct02-permissao-negada.png). |
| Situação | PASSOU no navegador Chromium headless com controle real de permissão do contexto; sem mocks das APIs Expo. |

## Parte 3 — descrição, execução e limitações

O aplicativo demonstra a solicitação de localização em primeiro plano e apresenta os oito campos disponíveis de `LocationObject`. A solicitação só começa pelo botão; permissão negada limpa a posição. Cada etapa assíncrona — solicitação de permissão e leitura da posição — tem limite próprio de 15 segundos. Ao expirar ou ocorrer outro erro, a tela apresenta mensagem amigável em português, limpa os dados e permite nova tentativa; respostas de uma tentativa antiga são descartadas.

**Tecnologias:** Expo SDK 58, React Native, `expo-location`, `expo-status-bar` e React Native Web.

Na pasta deste projeto, instale dependências e inicie a aplicação web:

```sh
npm install
npm run web -- --port 8082
```

Abra `http://localhost:8082`. Para receber localização, autorize a origem no navegador. Em implantação fora de localhost, a Web Geolocation API exige contexto seguro, normalmente HTTPS. A permissão do navegador controla a disponibilidade em Web; as permissões Android/iOS são definidas pelo sistema operacional.

### Estrutura

- `App.js` — interface, permissões, busca de posição, timeout e apresentação dos dados.
- `index.js` — registro do componente raiz Expo.
- `app.json` — identificadores do projeto, plataformas e permissões Android.
- `package.json` e `package-lock.json` — dependências e comandos reproduzíveis.
- `assets/` — ícones padrão do projeto.
- `screenshots/` — capturas reais dos resultados CT01 e CT02.

### Capturas

- [CT01 — localização concedida](screenshots/ct01-localizacao.png)
- [CT02 — permissão negada](screenshots/ct02-permissao-negada.png)

### Limitações

Precisão e disponibilidade dependem do dispositivo, das fontes de localização e das permissões concedidas. Em navegadores, altitude, rumo, velocidade ou precisão vertical podem não ser fornecidos. O timeout de 15 segundos limita a espera do aplicativo, mas não altera o tempo de resposta dos serviços subjacentes. A emulação de coordenadas comprova o comportamento da aplicação no navegador, não uma medição física de GPS.
