# Publicação no GitHub e no Netlify

## 1. Enviar ao GitHub

Para preservar a versão antiga, crie um repositório vazio separado, por exemplo `brandino-motors-web`. O repositório pode ficar privado. O site publicado pode continuar público.

**Pelo navegador** — No repositório, escolha **Add file → Upload files** ou a opção de enviar arquivos existentes. Arraste o conteúdo extraído da pasta, incluindo as subpastas. Confirme o envio em **Commit changes**. Verifique se `package.json` ficou na primeira tela e se `src/assets` contém as fotos.

Se o navegador ignorar arquivos iniciados por ponto, adicione `.gitignore` e `.nvmrc` separadamente ou use o GitHub Desktop. O Node também está definido em `netlify.toml`.

**Pelo GitHub Desktop** — Crie um repositório local vazio em uma pasta separada, copie somente o conteúdo do projeto, revise a lista de alterações, faça o primeiro commit e use **Publish repository**. Não publique a pasta de trabalho geral.

Nunca inclua documentos dos sócios, cartão CNPJ em PDF, planilhas, conversas, tokens, credenciais, chaves privadas, arquivos de ambiente ou banco de dados. O site só precisa das informações públicas já preenchidas.

## 2. Publicar a prévia

1. Entre no [Netlify](https://app.netlify.com/), use **Add new project → Import an existing project** e escolha GitHub.
2. Autorize o repositório escolhido. Selecione a branch de produção, normalmente `main`.
3. Deixe a pasta base vazia quando o projeto estiver na raiz. Confira os valores abaixo e inicie a publicação.
4. Abra o endereço temporário fornecido pelo Netlify em uma janela privada e no celular. Teste menu, estoque, fotos, contato e links do rodapé.

| Configuração | Valor |
|---|---|
| Versão do Node | 24 |
| Comando de build | `npm run build` |
| Pasta publicada | `dist` |
| Variáveis secretas | Nenhuma |
| Funções de servidor | Nenhuma |

O Netlify instala as dependências. Não é preciso instalar o Astro no computador para publicar via GitHub. No plano gratuito, acompanhe os créditos de uso. Ao atingir o limite, o projeto pode pausar. Veja [planos](https://www.netlify.com/pricing/personal-vs-free/) e [Astro no Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/).

## 3. Conectar o domínio já registrado

1. Guarde uma cópia dos registros DNS atuais, inclusive os de e-mail e verificação. Se o domínio já aponta para a Vercel, mantenha a publicação antiga até a nova funcionar.
2. No painel do projeto, vá a **Domain management → Add domain → Add a domain you already own**. Informe `brandinomotors.com.br`, confirme a propriedade se solicitado e adicione também `www.brandinomotors.com.br` se necessário.
3. Se usar DNS externo, mantenha os servidores DNS atuais. No provedor que gerencia a zona, configure apenas os registros web do domínio principal e do `www` com os valores que o Netlify indicar para o projeto. Substitua apontamentos antigos conflitantes. Não apague MX, SPF, DKIM, DMARC ou registros TXT de verificação.
4. Se optar por delegar o DNS, recrie todos os registros necessários na nova zona antes de alterar os servidores de nomes. A delegação é opcional.
5. Escolha `brandinomotors.com.br` como principal. Confirme que `www` leva ao mesmo site e que o certificado HTTPS ficou ativo para ambos. A propagação depende do DNS.
6. Abra os endereços de [conferência da Meta](META.md) sem login. Confirme que o Google Maps aponta para a entrada correta e que o WhatsApp abre no número comercial.

Documentação de [domínio no Netlify](https://docs.netlify.com/manage/domains/configure-domains/bring-a-domain-to-netlify/) e [DNS externo](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/).

## 4. Atualizações e recuperação

Ao enviar alterações para a branch de produção, o Netlify pode gerar uma nova publicação automaticamente. Revise mudanças grandes em uma branch separada e utilize a prévia do deploy. Se algo falhar, abra **Deploys**, localize a última publicação válida e restaure essa versão. Corrija também a origem no GitHub antes do próximo envio.
