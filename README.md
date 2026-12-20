# Brandino Motors • Site institucional

Site oficial da [Brandino Motors](https://www.brandinomotors.com.br/). O projeto `brandino-motors` da Netlify acompanha a branch `main` de [brandinomotors/brandino-motors-site](https://github.com/brandinomotors/brandino-motors-site).

## Para colocar no ar

1. Use **somente o conteúdo desta pasta** como raiz do repositório no GitHub. A pasta geral da Brandino contém documentos e dados privados. Não a envie.
2. Na raiz do GitHub devem aparecer `package.json`, `package-lock.json`, `astro.config.mjs`, `netlify.toml`, `src`, `public`, `scripts` e `docs`. Inclua também os arquivos de configuração, inclusive os iniciados por ponto. Se recebeu um ZIP, extraia antes.
3. Revise as diferenças em uma branch de atualização. O arquivo `netlify.toml` define Node 24, comando `npm run build` e saída `dist`.
4. Confira os contatos, os veículos e as páginas institucionais antes de integrar em `main`. A publicação pode começar automaticamente.
5. Use o [guia de publicação e DNS](docs/PUBLICACAO.md) e a [lista para a Meta](docs/META.md). O [manual de manutenção](docs/MANUTENCAO.md) mostra como trocar fotos e dados.

## O que está incluído

- Início, estoque, apresentação da loja, contato, política de privacidade, exclusão de dados e termos de uso.
- Quatro páginas de veículos com 16 fotos no total, navegação por toque e teclado e mensagem de WhatsApp por modelo.
- Página de erro, mapa do site, imagens responsivas, ícones, fontes locais e prévias sociais.
- Redirecionamentos no Netlify para os endereços antigos de privacidade e exclusão.

O catálogo é uma seleção manual. Preços, disponibilidade e financiamento são tratados com a loja. A versão atual não acessa o Supabase, não cadastra leads ou pedidos, não executa exclusões e não carrega Pixel da Meta. Os links de mensagem precisam de confirmação no aplicativo de destino.

## Para desenvolver no computador

O [Astro](https://github.com/withastro/astro/blob/main/LICENSE) é gratuito e tem licença MIT. Ele converte os componentes em páginas estáticas. Não há servidor próprio, banco de dados ou chave de API a configurar nesta versão. Hospedagem e registro do domínio têm condições próprias.

Use **Node.js 24 LTS** com npm. Abra o terminal na raiz deste projeto. No Windows, se o PowerShell restringir scripts, use `npm.cmd` no lugar de `npm`.

```sh
npm ci
npm run dev
```

Abra o endereço mostrado no terminal. Encerre com Ctrl+C. Para testar o resultado de produção, execute em sequência:

```sh
npm run build
npm test
npm run preview
```

O teste verifica páginas, links internos, recursos, endereço canônico, mapa do site e meios para solicitar exclusão. O diretório `dist` é gerado novamente a cada compilação. Não edite seus arquivos diretamente.

## Estrutura

| Local | O que contém |
| --- | --- |
| `src/data/loja.ts` | Contatos, razão social, CNPJ, endereço e mensagens |
| `src/data/veiculos.ts` | Seleção, ordem de exibição, versões e descrições das fotos |
| `src/assets/` | Fotos e marca processadas pelo Astro |
| `src/components/` | Marca, cartões, convite para visita e ícone de atendimento |
| `src/layouts/` | Estrutura comum, menu, rodapé e páginas institucionais |
| `src/pages/` | Páginas e geração do sitemap |
| `src/styles/site.css` | Estilos responsivos, cores, Tailwind CSS e fontes |
| `public/` | Ícone, robots, redirecionamentos e licenças |
| `scripts/validar.mjs` | Verificação local após gerar o site |

Marca e fotografias são materiais da Brandino Motors. As licenças das fontes e dos ícones distribuídos estão em `public/licencas`.
