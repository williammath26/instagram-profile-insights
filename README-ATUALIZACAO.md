# Atualização do site — Jerônimo Recepções

Esta atualização foi preparada usando as **48 fotos enviadas**. Nenhuma imagem ilustrativa de terceiros foi usada no site.

## O que foi atualizado

- Apresentação inicial com foto real do espaço, mensagem de divulgação e botões para orçamento, galeria e Instagram.
- Nova seção **Conheça o espaço**, com três fotos reais da pasta `nosso-espaco` e convite para agendar uma visita.
- Galeria com as 48 fotos organizadas em Infantil, 15 Anos, Casamentos, Gastronomia, Nossa Equipe e Nosso Espaço.
- Filtros por categoria e visualização ampliada das fotos, com navegação entre imagens.
- Chamadas para orçamento pelo WhatsApp ao longo da página e botão flutuante.
- Instagram destacado no cabeçalho, na apresentação, em seção própria e no rodapé, sempre convidando o público a visitar o perfil para ver mais fotos e vídeos.
- Textos de apresentação e metadados para ajudar a divulgar o espaço.

## Arquivos incluídos

- `src/routes/index.tsx`: página inicial atualizada.
- `public/gallery/`: 48 imagens otimizadas em WebP, organizadas por categoria.
- `public/gallery/manifest.json`: relação das imagens processadas.

## Como aplicar no projeto

1. Faça uma cópia de segurança do projeto atual.
2. Copie `src/routes/index.tsx` para o mesmo caminho no projeto, substituindo o arquivo atual.
3. Copie a pasta `public/gallery/` para dentro de `public/` no projeto. Se já existir uma pasta `gallery`, substitua-a pelo conteúdo deste pacote.
4. Execute o projeto localmente e confira a página em computador e celular antes de publicar.

## Contatos preservados

- WhatsApp: `5584999690799` — usado só no servidor, no handler de `src/routes/api/public/whatsapp.ts`; a página não mostra o número.
- Instagram: `https://www.instagram.com/jeronimorecepcoes/`

## Observações

O pacote não altera endereço, mapa, capacidade, serviços contratados ou depoimentos, pois essas informações precisam ser confirmadas pelo responsável pelo espaço. Também não publica automaticamente o site: é necessário aplicar os arquivos ao repositório/projeto e fazer o deploy.
