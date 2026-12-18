# Manutenção da vitrine

## Veículos

A vitrine inicial contém três destaques. O estoque inclui também um quarto modelo. A ordem vem de `src/data/veiculos.ts`. Confirme a disponibilidade com a equipe antes de publicar. A vitrine não recebe atualizações do sistema de gestão.

1. Para adicionar um veículo, copie um objeto da lista e dê um identificador curto e único, em letras minúsculas sem espaços ou acentos. Exemplo de identificador — `etios-2016`.
2. Informe nome, versão, ano e tipo. Use o mesmo identificador em `id` e em `galeria()`.
3. Salve fotos JPG em `src/assets/`, com os nomes `etios-2016-1.jpg`, `etios-2016-2.jpg` e assim por diante. A primeira será a capa. Prefira fotos horizontais, na proporção 4:3. Revise placas, reflexos, rostos e metadados antes de subir fotos ao repositório.
4. Escreva uma descrição curta para cada foto em `galeria()`, na mesma ordem. O projeto interrompe a geração se faltar algum arquivo esperado.
5. Para remover um vendido, retire o objeto da lista e as respectivas fotos. Se o endereço estiver em anúncios, atualize os anúncios e configure um redirecionamento no arquivo `public/_redirects`.
6. Gere e teste o site. A rota `/veiculos/etios-2016/`, a mensagem comercial e o sitemap são montados com os dados da lista.

## Identidade e atendimento

- Altere os dados comerciais em `src/data/loja.ts`. O WhatsApp usa apenas dígitos, com 55 e DDD. Ao trocar o número ou e-mail, atualize os testes e o guia da Meta.
- Confira o endereço de Instagram antes da publicação. Se mudar, atualize o link e o texto da página de contato.
- Edite a página inicial em `src/pages/index.astro` e os estilos em `src/styles/site.css`. O amarelo principal é `#FFCC13`.
- Ao revisar os documentos institucionais, atualize a data em `src/layouts/Informacao.astro`. Para trocar o domínio, revise a configuração do Astro, robots, testes e documentação.

## Evolução proposta

A próxima etapa pode substituir a lista manual por uma consulta ao estoque público do Supabase. Limite a consulta a veículos liberados para divulgação e aos campos necessários. Não publique dados pessoais, placas, custos, observações internas nem credenciais administrativas. Um site gerado estaticamente precisa de nova publicação quando a lista muda ou de uma consulta em tempo de execução.

Depois, avalie formulários, agendamento, integração com a Clara e medição de campanhas. Antes de ativá-los, revise a coleta de dados, os avisos de privacidade e o processo de exclusão.

## Verificação a cada alteração

Execute `npm run build` e depois `npm test`. Na prévia, teste com teclado, celular e computador. Confira o menu, botões, fotos, mensagens, mapa e páginas do rodapé. O teste automático não envia mensagens nem verifica contas externas.
