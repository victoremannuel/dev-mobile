# Guia de Rick and Morty

Aplicativo de consulta a personagens, localizações e episódios da série Rick and Morty.

## Funcionalidades

- Busca de personagens por nome e paginação dos resultados.
- Detalhes de personagens, origem e última localização conhecida.
- Consulta de residentes de uma localização e dos episódios de um personagem.
- Consulta dos personagens de cada episódio.
- Cache local dos episódios consultados, com atualização automática quando não houver uma cópia válida.

## Tecnologias

React Native, Expo, JavaScript, React Navigation e Fetch API.

## Pré-requisitos

Node.js e npm. Para executar em um dispositivo, é possível utilizar o aplicativo Expo Go; para emuladores, é necessária a configuração do ambiente Android ou iOS.

## Instalação e execução

```sh
npm install
npm start
```

No terminal do Expo, utilize as opções apresentadas para abrir no dispositivo, emulador ou navegador. Também é possível executar `npm run android`, `npm run ios` ou `npm run web`.

As telas e componentes estão em `src/screens` e `src/components`; as consultas à API estão em `src/services`.

## Testes

Execute `npm test` para verificar o cache de episódios, incluindo persistência simulada entre consultas, validação, ordem, deduplicação, limite de concorrência e cancelamento.

Os detalhes de episódios são buscados individualmente e armazenados no AsyncStorage. A busca de personagens mantém o fluxo existente.

Referências: [Exercício 6](https://github.com/rgomide/react-native-web-lessons/tree/main/08-consuming-a-rest-api#exerc%C3%ADcio-6-guia-de-refer%C3%AAncia-da-s%C3%A9rie-rick-and-morty) e [Rick and Morty API](https://rickandmortyapi.com/documentation).
