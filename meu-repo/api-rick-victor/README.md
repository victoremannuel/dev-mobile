# Guia de Rick and Morty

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

## Cache de episódios

A tela de episódios consulta e armazena cada episódio individualmente no AsyncStorage. Ao abrir a lista novamente, os itens válidos são carregados do armazenamento; valores inválidos ou falhas de leitura recorrem à API. Uma falha ao salvar não impede a exibição dos dados recebidos. Episódios repetidos são consultados uma única vez por carregamento e exibidos na ordem dos links recebidos. A tela limita as consultas simultâneas a quatro e cancela as requisições quando sai da tela.

Para executar os testes determinísticos do cache:

```sh
npm run test:cache
```
