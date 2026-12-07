# Rembrandt Residencial | Landing page

**Link de teste:** https://lp-rembrandt.vercel.app (atualizado em 07/12/2026 às 19:20)

O link de teste está fora dos buscadores (veja "Indexação").

Landing page do Rembrandt Residencial, no bairro Barranco, em Taubaté (SP). Realização Coli. Feita a partir do modelo das LPs do Diamond Residencial e do Âmbar Residencial, com a mesma estrutura e os mesmos componentes.

## O que a página tem hoje

Uma página de rolagem longa, pensada primeiro para o celular, em que cada seção leva a uma conversa com o time comercial.

| Seção | Componente | O que mostra |
| --- | --- | --- |
| Topo | `Cabecalho` | Logo e botão de WhatsApp fixos |
| Abertura | `Hero` | Foto real da fachada em tela cheia, com recorte vertical próprio no celular |
| Confiança | `Confianca` | Projeto aprovado, incorporação registrada e três números da Coli |
| O lugar | `Lugar`, `Mapa` | Barranco, foto real da vista e mapa urbano estilizado |
| O projeto | `Projeto` | Conceito, dormitórios, metragens e itens do padrão construtivo |
| Galeria | `SecaoGaleria`, `Galeria` | Fotos reais e perspectivas, com tela cheia e gesto de arrastar |
| Plantas | `SecaoPlantas`, `Plantas` | 3 plantas; material completo liberado após cadastro |
| Lazer | `Lazer` | Piscina, salão de festas, playground, sauna, brinquedoteca, fitness e jogos |
| O prédio | `Obra` | Fotos reais do prédio e das varandas |
| Realização | `Realizacao` | Histórico da Coli no Vale do Paraíba |
| Contato | `Contato`, `FormularioLead` | Formulário, WhatsApp e perguntas frequentes |
| Rodapé | `Rodape` | Dados legais, avisos, privacidade e Instagram |
| Ações fixas | `AcoesFixas` | Barra com dois botões no celular e botão flutuante no computador |

O mapa tem dois desenhos, escolhidos em `lugar.mapa` no conteúdo: `praia` (litoral) e `cidade` (malha urbana).

Páginas de apoio: `/obrigado` (depois do cadastro), `/privacidade` e página de endereço não encontrado.

## Conversão e medição

- Formulário curto (nome, WhatsApp com máscara, e-mail opcional, consentimento), com campo armadilha contra robôs.
- `POST /api/lead` valida e registra o cadastro. Se `LEAD_WEBHOOK_URL` estiver preenchida, repassa para esse endereço. A integração com o CRM está marcada com `TODO(CRM)` em `src/app/api/lead/route.ts`.
- Origem do visitante (UTMs, gclid, fbclid e referência) é guardada na sessão e enviada junto com o cadastro.
- Google Tag Manager e Meta Pixel entram só se os IDs estiverem nas variáveis de ambiente. Eventos: `Lead` no envio do formulário e `Contact` no clique de WhatsApp.

## SEO

- Título, descrição, Open Graph e imagem de compartilhamento por página.
- Dados estruturados gerados do conteúdo (`src/lib/dadosEstruturados.ts`): organização, site, página, empreendimento com plantas e lazer, e perguntas frequentes.
- `sitemap.xml` com as imagens, `robots.txt`, manifesto e ícones.

### Indexação

`NEXT_PUBLIC_BLOQUEAR_INDEXACAO=1` tira o endereço dos buscadores. Use em links de teste. **Ao colocar o domínio final, remova essa variável, preencha `NEXT_PUBLIC_SITE_URL` e publique de novo.**

## Rodar

```bash
npm install
cp .env.example .env.local   # ajuste as variáveis
npm run dev                  # http://localhost:3000
```

## Estrutura

- `src/content/rembrandt.ts`: todo o conteúdo da página (textos, números, imagens, plantas, FAQ).
- `src/content/tipos.ts`: formato do conteúdo de um empreendimento.
- `src/content/index.ts`: escolhe qual empreendimento a LP exibe e guarda os dados da Coli.
- `src/components/`: seções e componentes.
- `src/lib/`: WhatsApp, rastreamento, origem do visitante, endereço do site e dados estruturados.
- `src/app/api/lead/route.ts`: recebe, valida e registra os cadastros.
- `src/assets/rembrandt/`: imagens já otimizadas (fotos reais, perspectivas, plantas).
- `public/marca/`: logos do Rembrandt e da Coli e ícones da marca.
- `scripts/otimizar-imagens.mjs`: gera as imagens otimizadas a partir dos originais, que ficam fora do repositório.

Tecnologia: Next.js (App Router), TypeScript, Tailwind CSS, Motion, Lenis e DM Sans.

## Variáveis de ambiente

| Variável | Para que serve |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Endereço final do site |
| `NEXT_PUBLIC_WHATSAPP` | Número do comercial, só dígitos com 55 |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel |
| `NEXT_PUBLIC_MATERIAL_URL` | Link do material completo liberado após o cadastro |
| `NEXT_PUBLIC_COLI_SITE_URL` | Site institucional da Coli |
| `LEAD_WEBHOOK_URL` | Destino dos cadastros |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Verificação do Google Search Console |
| `NEXT_PUBLIC_BLOQUEAR_INDEXACAO` | `1` tira o endereço dos buscadores |

## Revisão

```bash
npm run build && npx next start -p 3111
node scripts/screenshots.mjs     # capturas de cada seção em 390 e 1440 (pasta screenshots/, fora do git)
node scripts/teste-fluxos.mjs    # formulário, modal das plantas, tela cheia da galeria e API de cadastros
```

## O que ainda depende de confirmação

Aparece na página como marcação `[A CONFIRMAR: ...]`: CRECI. Também faltam definir o número de WhatsApp do comercial, os IDs de medição, o destino dos cadastros e o link do material completo.

## Nova LP a partir desta

1. Copie o projeto para uma pasta nova (sem `node_modules`, `.next`, `.vercel` e `.git`).
2. Duplique `src/content/rembrandt.ts` com o nome do novo empreendimento e troque textos, números e imagens.
3. Coloque as imagens otimizadas em `src/assets/<empreendimento>/` (ajuste `scripts/otimizar-imagens.mjs`).
4. Aponte `src/content/index.ts` para o novo conteúdo e troque os logos em `public/marca/`.
5. Revise mapa, imagem de compartilhamento (`public/og-*.jpg`), manifesto e textos de SEO.
