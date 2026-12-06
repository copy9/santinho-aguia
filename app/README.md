# App do Santinho (Android e iPhone)

App nativo feito com [Capacitor](https://capacitorjs.com): a plataforma inteira (`index.html` da raiz)
vai **embutida dentro do app**. Ele abre sem internet, não depende do site e usa recursos do celular:

| Recurso | Android | iPhone |
|---|---|---|
| Plataforma completa offline (perfil, cadastros, painel, mapa) | ✓ | ✓ |
| Bloqueio com digital / Face ID (menu **Dados**) | ✓ | ✓ |
| Lembretes com notificação no celular (botão **Lembretes** no topo) | ✓ | ✓ |
| Compartilhar publicação (com a foto) pelo menu do celular | ✓ | ✓ |
| Backup e planilha pelo menu nativo de salvar/enviar | ✓ | ✓ |
| WhatsApp abre direto no app do WhatsApp | ✓ | ✓ |
| Vibração leve nos avisos; botão Voltar fecha janelas | ✓ | ✓ (sem botão Voltar) |
| Excluir minha conta (menu **Dados**, exigido pelas lojas) | ✓ | ✓ |

Como a plataforma vai dentro do app, **uma mudança no `index.html` só chega no celular com uma versão
nova do app** (gerada sozinha pelo GitHub Actions; depois é enviar para a loja). O site no GitHub Pages
continua se atualizando sozinho como antes.

## Onde estão os arquivos gerados

- **Android** (`.github/workflows/android.yml`): a cada mudança na `master`, sai em
  **Releases > App Android do Santinho**: `Santinho.apk` (instalar direto no celular) e
  `Santinho.aab` (o arquivo da Google Play, só quando a chave de assinatura está configurada).
- **iPhone** (`.github/workflows/ios.yml`): roda num Mac do GitHub. Sem os segredos da Apple, só confere
  se o app compila. Com eles, gera o `Santinho.ipa` em **Actions > App iPhone > (execução) > Artifacts**.

Nada é publicado nas lojas automaticamente. O passo a passo para publicar está em [`PUBLICAR.md`](PUBLICAR.md).

## Dados

Os dados ficam salvos **em cada aparelho**. O app, o site no navegador e o atalho do iPhone têm cada
um seus próprios dados. Para levar os dados do site (ou do APK antigo, que abria o site) para o app
novo: no antigo, **Dados > Baixar backup**; no app novo, **Dados > Importar backup**.

## Desenvolvimento

```
cd app
npm ci                  # exige Node 24+
npm run android         # copia a plataforma para www/ e sincroniza o Android
npx cap open android    # abre no Android Studio
npm run ios             # idem para o iPhone (precisa de Mac com Xcode para abrir)
npx cap open ios
```

`www/` é gerada por `scripts/copiar-site.mjs` a partir da raiz do repositório; não edite lá.
Identificador do app nas duas lojas: `br.com.santinhoeletronico.app`.
