# Como publicar o Santinho na Google Play e na App Store

O app já está pronto e é gerado sozinho pelo GitHub Actions. O que falta só você pode fazer,
porque envolve contas, pagamentos e chaves em seu nome. Faça na ordem abaixo.

Endereço da política de privacidade (as duas lojas pedem):
`https://copy9.github.io/santinho-aguia/privacidade.html`

Os segredos citados abaixo ficam em **GitHub > repositório > Settings > Secrets and variables >
Actions > New repository secret**.

---

## Google Play (Android)

### 1. Conta de desenvolvedor
- Crie em https://play.google.com/console (taxa única de **US$ 25**). Precisa de documento e
  verificação de identidade, que pode levar alguns dias.
- **Conta pessoal** nova: o Google exige um **teste fechado com pelo menos 12 testadores por 14 dias
  seguidos** antes de liberar a publicação para todo mundo. Conta de **organização** (CNPJ, com
  número D-U-N-S) não tem essa exigência.

### 2. Chave de assinatura (uma vez só)
No computador com Java instalado:
```
keytool -genkeypair -keystore santinho.jks -alias santinho -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 santinho.jks > santinho.txt     # no Mac: base64 -i santinho.jks -o santinho.txt
```
Crie os segredos:
- `ANDROID_KEYSTORE_BASE64`: o conteúdo de `santinho.txt`
- `ANDROID_KEYSTORE_PASSWORD`: a senha do arquivo
- `ANDROID_KEY_ALIAS`: `santinho`
- `ANDROID_KEY_PASSWORD`: a senha da chave (normalmente a mesma)

**Guarde o `santinho.jks` e as senhas em lugar seguro** (fora do GitHub). Sem eles você não consegue
mandar atualizações. Depois rode **Actions > App Android > Run workflow**: o `Santinho.aab` aparece em
**Releases > App Android do Santinho**.

### 3. Criar o app no Play Console
1. **Criar app**: nome "Santinho Eletrônico", idioma Português (Brasil), App, Gratuito.
2. **Painel > Configurar seu app**, preencha:
   - Política de privacidade: o endereço acima.
   - Acesso ao app: marque que algumas funções exigem login e explique que dá para entrar pelo
     botão **Ver demonstração** na tela inicial, sem senha.
   - Anúncios: não tem.
   - Classificação do conteúdo: responda o questionário (app de utilidade/comunicação).
   - Público-alvo: 18 anos ou mais.
   - **Segurança dos dados**: o app **não coleta nem compartilha** dados (tudo fica no aparelho,
     nada é enviado a servidor). Marque que os dados podem ser apagados pelo próprio app.
   - Apps de governo / notícias: não.
3. **Testes > Teste fechado**: crie uma faixa, envie o `Santinho.aab`, adicione os e-mails dos
   12 testadores e mande o link de convite para eles instalarem.
4. Depois dos 14 dias, peça o acesso à produção no Painel e envie para revisão.

---

## App Store (iPhone)

Não precisa de Mac: o GitHub Actions usa um Mac na nuvem.

### 1. Conta de desenvolvedor
- Inscreva-se em https://developer.apple.com/programs/ (**US$ 99 por ano**). Como pessoa física, a
  loja mostra seu nome como vendedor; para aparecer o nome de uma empresa, inscreva como organização
  (precisa de CNPJ e número D-U-N-S).

### 2. Chave da App Store Connect (uma vez só)
1. Em https://appstoreconnect.apple.com > **Usuários e acesso > Integrações > Chaves da API da App
   Store Connect**, gere uma chave com acesso **Admin** (Admin é necessário para o certificado ser
   criado sozinho na nuvem).
2. Baixe o arquivo `AuthKey_XXXX.p8` (só dá para baixar uma vez) e anote o **Key ID** e o **Issuer ID**.
3. Seu **Team ID** fica em https://developer.apple.com/account > Membership details.
4. Crie os segredos:
   - `APPLE_API_KEY_P8`: o conteúdo inteiro do arquivo `.p8` (abra no bloco de notas e cole, com as
     linhas BEGIN e END)
   - `APPLE_API_KEY_ID`, `APPLE_API_ISSUER_ID`, `APPLE_TEAM_ID`

### 3. Criar o app no App Store Connect
1. **Apps > + > Novo app**: plataforma iOS, nome "Santinho Eletrônico", idioma Português (Brasil),
   ID do pacote `br.com.santinhoeletronico.app` (se ele não aparecer na lista, rode o workflow do
   passo 4 uma vez sem marcar o TestFlight: ele registra o identificador), SKU `santinho`.
2. **Privacidade do app**: "Dados não coletados" (nada sai do aparelho) e o endereço da política.
3. Em **Informações de revisão**, escreva: "Toque em *Ver demonstração* na tela inicial para entrar
   sem conta. Para testar com conta, crie uma em *Criar conta*: tudo fica salvo no aparelho."
4. Capturas de tela: as do iPhone de 6,9" (1320 × 2868) são obrigatórias. O app está configurado só
   para iPhone, então não pede capturas de iPad.

### 4. Gerar e enviar o app
- **Actions > App iPhone > Run workflow**, marque **enviar_testflight** e rode. Em alguns minutos a
  versão aparece no TestFlight, onde você pode instalar no seu iPhone e testar.
- Depois, no App Store Connect, escolha essa versão em **Distribuição** e clique em
  **Enviar para revisão**.

---

## Pontos de atenção na revisão

- **Dados de outras pessoas**: o app cadastra eleitores. As lojas exigem que isso tenha consentimento,
  e o app já obriga a caixa de consentimento (LGPD) e permite excluir cada cadastro e a conta inteira.
  Se o revisor perguntar, explique que os dados ficam só no aparelho de quem cadastra.
- **Conteúdo político**: o Google e a Apple aceitam apps de campanha, mas o perfil, a descrição e as
  capturas não podem ter informação enganosa sobre eleições. Use textos e imagens reais da campanha.
- **Versões novas**: cada mudança no `index.html` gera um app novo sozinho. Para chegar aos usuários,
  envie o novo `.aab` na Play e rode o workflow do iPhone com TestFlight marcado.
