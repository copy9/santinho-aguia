# App do Santinho (Android e iPhone)

O app **não tem uma cópia própria da plataforma**: ele abre sempre a versão publicada em
`https://copy9.github.io/santinho-aguia/`. Por isso, tudo que for alterado no `index.html`
e publicado na `master` aparece no app sozinho, sem gerar APK novo e sem passar por loja.

## Android (APK)

- A cada mudança na pasta `app/` que chega na `master`, o GitHub Actions gera o `Santinho.apk`
  e publica em **Releases > App Android do Santinho**:
  `https://github.com/copy9/santinho-aguia/releases/download/app-android/Santinho.apk`
- Também dá para gerar na mão: **Actions > App Android > Run workflow**.
- Para instalar: abra o link no celular, baixe e permita "instalar apps desta fonte".
- Dentro do app: backup e CSV abrem o menu de salvar/compartilhar do Android, o WhatsApp abre
  direto no app do WhatsApp, e o botão Voltar fecha janelas e menus antes de sair.
- Sem internet, aparece uma tela "Sem conexão" com o botão Tentar de novo.

### Assinatura (opcional, recomendado antes de distribuir em massa ou publicar na Play Store)

Sem configuração, o APK sai como versão de teste, assinado com uma chave temporária. Para que
as próximas versões do app instalem por cima sem desinstalar (desinstalar apaga os dados do
aparelho), crie uma chave uma única vez e salve em **Settings > Secrets and variables > Actions**:

```
keytool -genkeypair -keystore santinho.jks -alias santinho -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 santinho.jks   # cole o resultado no segredo ANDROID_KEYSTORE_BASE64
```

Segredos: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`,
`ANDROID_KEY_PASSWORD`. Guarde o arquivo `santinho.jks` em lugar seguro: sem ele não dá para
atualizar o app na Play Store. Publicar na Play Store exige conta Google Play Console
(taxa única de US$ 25).

## iPhone (iOS)

Pelo Safari: abra o site, toque em **Compartilhar > Adicionar à Tela de Início**. O Santinho
ganha ícone próprio e abre em tela cheia, como app, e também se atualiza sozinho.

Um app iOS nativo (App Store ou TestFlight) exige conta Apple Developer (US$ 99 por ano) e um
Mac com Xcode para gerar o projeto (`npx cap add ios`). A Apple costuma recusar apps que só
abrem um site, então o caminho recomendado no iPhone é a Tela de Início.

## Dados

Os dados ficam salvos **em cada aparelho**, separados por lugar: o app Android, o site no
navegador e o atalho do iPhone têm cada um seus próprios dados, e um não enxerga o do outro.
Para passar dados de um para outro, use **Dados > Backup** e depois **Importar**.

## Desenvolvimento

```
cd app
npm ci
npx cap sync android     # exige Node 24+
npx cap open android     # abre no Android Studio
```
