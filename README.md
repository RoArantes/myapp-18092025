Banho e Tosa - App React Native
Objetivo
Aplicativo mobile para gestão de pets em um serviço de banho e tosa. Permite cadastrar, visualizar detalhes e gerenciar pets, com navegação intuitiva, temas, validação de dados e acessibilidade. Ideal como ferramenta prática ou para estudos de React Native.

Instalação do Expo
Instale o Node.js (https://nodejs.org/)

Instale o Expo CLI com o comando:

text
npm install -g expo-cli
Clone este repositório ou baixe os arquivos.

Comandos para rodar
No terminal, a partir da pasta do projeto, execute:

text
npm install
npm start
A tela do Metro Bundler será aberta no navegador automaticamente.

Como testar pelo Expo Go (QR Code)
Instale o app Expo Go no seu celular (Android ou iOS).

Após rodar npm start, escaneie o QR Code mostrado no Metro Bundler usando o app Expo Go.

O aplicativo será carregado em seu dispositivo.

Estrutura do app
text
Projeto/
│   App.js
│   README.md
├── src/
│   ├── components/
│   │     PetItem.js
│   ├── screens/
│   │     HomeScreen.js
│   │     DetailsScreen.js
│   │     SettingsScreen.js
│   └── contexts/
HomeScreen: Lista, cadastro, e navegação para detalhes dos pets.

DetailsScreen: Exibe informações detalhadas do pet selecionado.

SettingsScreen: Configurações e alternância de temas.

components/: Componentes reutilizáveis como cartões de pet.

Teste online (Expo link / APK)
Publicação na Expo:
Após finalizar o projeto, basta executar:

text
npx expo publish
Link para teste (QRCode e Deep Link):
Adicione aqui o link gerado pelo Expo (exemplo):
exp://exp.host/@seu-usuario/banho-e-tosa-app

Caso tenha APK gerado (via EAS Build), suba o arquivo e insira aqui o link para download.