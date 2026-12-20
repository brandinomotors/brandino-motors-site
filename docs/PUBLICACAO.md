# Atualizar o site oficial da Brandino Motors

## 1. Enviar ao GitHub

Use o repositório [brandinomotors/brandino-motors-site](https://github.com/brandinomotors/brandino-motors-site). Preserve o histórico, os arquivos externos ao site e as configurações do projeto. Não envie a pasta geral da Brandino, credenciais, arquivos de ambiente ou dados de clientes.

1. Extraia o ZIP em uma pasta vazia. Confira se package.json está na raiz, ao lado de src, public, scripts e docs.
2. Crie uma branch a partir da main atual. No GitHub Desktop, copie o conteúdo extraído sobre a cópia local do repositório e revise as diferenças. Pelo navegador, use Add file → Upload files e arraste os arquivos e as subpastas extraídos. Confira também .gitignore e .nvmrc.
3. Confira mudanças recentes de outros colaboradores antes de confirmar. Sugestão de commit — Atualiza privacidade, exclusão de dados e URLs oficiais da Brandino Motors.
4. Envie a branch e abra um pull request para main. Confira a prévia, se disponível, ou rode npm ci, npm run build, npm test e npm run preview em uma cópia local.

## 2. Publicar na Netlify

O projeto brandino-motors já está vinculado ao repositório. Ao integrar as mudanças em main, confira em Deploys se a publicação do commit foi concluída. Verifique o site em uma janela privada, inclusive os links de privacidade, exclusão e termos. Uma atualização de conteúdo dispensa alterações no DNS.

| Configuração | Valor |
|---|---|
| Versão do Node | 24 |
| Comando de build | `npm run build` |
| Pasta publicada | `dist` |
| Variáveis secretas | Nenhuma |
| Funções de servidor | Nenhuma |

O Netlify instala as dependências. Não é preciso instalar o Astro no computador para publicar via GitHub. No plano gratuito, acompanhe os créditos de uso. Ao atingir o limite, o projeto pode pausar. Veja [planos](https://www.netlify.com/pricing/personal-vs-free/) e [Astro no Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/).

## 3. Referência para uma futura reconfiguração do domínio

1. Guarde uma cópia dos registros DNS atuais, inclusive os de e-mail e verificação. Se o domínio já aponta para a Vercel, mantenha a publicação antiga até a nova funcionar.
2. No painel do projeto, vá a **Domain management → Add domain → Add a domain you already own**. Informe `brandinomotors.com.br`, confirme a propriedade se solicitado e adicione também `www.brandinomotors.com.br` se necessário.
3. Se usar DNS externo, mantenha os servidores DNS atuais. No provedor que gerencia a zona, configure apenas os registros web do domínio principal e do `www` com os valores que o Netlify indicar para o projeto. Substitua apontamentos antigos conflitantes. Não apague MX, SPF, DKIM, DMARC ou registros TXT de verificação.
4. Se optar por delegar o DNS, recrie todos os registros necessários na nova zona antes de alterar os servidores de nomes. A delegação é opcional.
5. Escolha `www.brandinomotors.com.br` como principal. Confirme que o endereço sem www redireciona para ele e que o certificado HTTPS ficou ativo para ambos.
6. Abra os endereços de [conferência da Meta](META.md) sem login. Confirme que o Google Maps aponta para a entrada correta e que o WhatsApp abre no número comercial.

Documentação de [domínio no Netlify](https://docs.netlify.com/manage/domains/configure-domains/bring-a-domain-to-netlify/) e [DNS externo](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/).

## 4. Atualizações e recuperação

Ao enviar alterações para a branch de produção, o Netlify pode gerar uma nova publicação automaticamente. Revise mudanças grandes em uma branch separada e utilize a prévia do deploy. Se algo falhar, abra **Deploys**, localize a última publicação válida e restaure essa versão. Corrija também a origem no GitHub antes do próximo envio.
