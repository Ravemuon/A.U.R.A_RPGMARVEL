# A.U.R.A. Terra-2030 — Relatório técnico V4.3.0

**Marvel Multiverse Role-Playing Game · pacote modular para Netlify**

## 1. Base utilizada e preservação

Esta entrega foi montada sobre o último pacote modular disponível nesta conversa e a fonte HTML original V3.0, preservada sem alteração em `legacy/AURA_Terra-616_2030_v3.0-original.html`. O ZIP modular anterior também foi preservado em `backup/AURA_pre-update_modular_Netlify.zip`.

**Limite de escopo:** a cópia V4.0 que foi executada localmente no computador da usuária não foi anexada como ZIP nesta solicitação. Portanto, esta entrega não pode incorporar eventuais alterações locais feitas nessa cópia depois do último pacote compartilhado. A base original usada aqui é identificada no `migration-manifest.json` por SHA-256.

A chave de armazenamento `marvel_multiverse_rpg_v4` foi mantida. O motor JavaScript principal continua carregado como script clássico para preservar o escopo global e a ordem de execução da aplicação original. As melhorias foram adicionadas por scripts complementares em vez de converter o motor inteiro para módulos ES.

## 2. Organização do pacote

- `index.html`: interface principal.
- `public/styles/`: CSS separado em base, layout, componentes e tema A.U.R.A.
- `public/scripts/data/catalogs.js`: catálogos de referência.
- `public/scripts/core/app.js`: motor original da aplicação.
- `public/scripts/modules/`: funcionalidades complementares por domínio.
- `public/assets/presets/`: retratos e ilustrações genéricas locais em SVG.
- `legacy/`: HTML original V3.0.
- `backup/`: ZIP modular anterior.
- `scripts/`: build e servidor de desenvolvimento/preview.
- `netlify.toml`: build `npm run build`, publicação de `dist`.

## 3. Melhorias incluídas

### Identidade visual e usabilidade

- Tema próprio com grafite, preto azulado, violeta/roxo e ciano.
- Variáveis e estilos complementares centralizados em `aura-theme.css`.
- Footer com identificação A.U.R.A., campanha, versão e referências sem atribuir afiliação oficial.
- Foco visual, layout responsivo e respeito à preferência `prefers-reduced-motion`.

### Imagens e trajes

- 11 retratos genéricos SVG locais e 10 imagens genéricas de trajes.
- Fallback local para imagens padrão ausentes ou quebradas.
- Inclusão idempotente de `Roupa comum / Everyday Clothing` quando uma ficha ainda não possui esse traje-base.
- Roupa comum sem proteção, resistência ou bônus presumidos.
- Efeitos de traje considerados apenas quando vestido, com bônus habilitados e aprovação do Narrador.
- Importação e exportação JSON de trajes, individualmente e em coleção.

### Personagens, catálogos e conteúdo personalizado

- Campos complementares de espécie e nacionalidade.
- Sincronização entre os campos antigos de ausência durante os quatro anos, preservando os dois identificadores existentes.
- Rótulos de catálogos em português acompanhados dos nomes originais em inglês nos elementos de origem, ocupação, Trait, Tag e poder que possuem tradução no pacote.
- Exportação e importação separada de conteúdo personalizado do personagem.
- Traduções de apoio registradas: 41/41 origens, 18/18 ocupações, 68/68 Traits, 62/62 Tags e 389/389 poderes.

### Inventário

- Catálogo inicial de 22 itens comuns, com busca e filtro por categoria.
- Editor de item e importação/exportação JSON do inventário.
- Itens genéricos são narrativos por padrão e não recebem bônus mecânicos implícitos.

### Rank X

- Perfil narrativo separado da ficha convencional.
- Opção de modo enfraquecido com referências de Habilidades 20, Defesas 30, multiplicador ×10 e 100 Focus por rodada.
- Contador manual de Focus e dano por rodada.
- Ao atingir 308 pontos de dano registrados na rodada, a interface solicita ao Narrador o registro de um teste de Resilience; NA, resultado e consequência permanecem editáveis.
- Registro de Event Plot Points e de Self-Sacrifice com confirmação do Narrador.

### Rank K

- Origem Kaiju, Trait Kaiju Tough e Tag Animalistic acrescentadas de forma aditiva ao catálogo.
- Uso da estrutura de criação Rank 6 sem sobrescrever o Rank original salvo.
- Registro de escala de mapa, deslocamento, porte, mapas, ambiente, obstáculos e consequências.
- Mapas iniciais: Washington, D.C.; Nova York; Tóquio; Monster Island.
- Conversão literal velocidade ÷ 20, preservando frações, e cálculo da distância em rodadas.

## 4. Limites documentais e funcionais

1. **Descrições integrais de catálogo:** os dados disponíveis não contêm texto integral e verificável de todas as 389 entradas de poderes, 68 Traits e 62 Tags. Os nomes são exibidos com traduções de apoio, mas a versão não inventa descrições completas, efeitos ou interações ausentes do material de referência.
2. **Efeitos Rank K:** o efeito numérico integral de Kaiju Tough, os modificadores por porte, valores de redução de dano e as estatísticas dos perfis dependem de consulta ao Godzilla Sourcebook. Os campos permanecem manuais e não aplicam bônus presumidos.
3. **Movimento gigantesco:** a interface calcula exatamente a fórmula indicada no pedido. Para velocidade 5, isso resulta em 0,25 espaço gigantesco por rodada e quatro rodadas para percorrer um espaço. Há uma divergência em exemplo secundário publicado; confirme o procedimento de movimento no livro antes de adotar o número como regra definitiva da mesa.
4. **Rank X:** os contadores são alimentados pelo Narrador. O dano não é interceptado automaticamente por todos os eventos da calculadora de combate original. O teste de Resilience não recebe NA inventado nem determina consequência sem decisão do Narrador.
5. **Event Plot Points:** elementos e contribuições são registrados; concessão de pontos exige confirmação do resultado. O procedimento integral não é automatizado sem a referência completa.
6. **Sincronização:** a hospedagem estática no Netlify não sincroniza `localStorage` entre dispositivos ou navegadores. Use Backup geral e importação ao migrar os dados; sincronização em nuvem exigiria backend.
7. **Projeto local V4.0:** eventuais alterações locais posteriores ao pacote modular compartilhado não puderam ser incorporadas sem o ZIP correspondente.

## 5. Testes executados nesta entrega

| Verificação | Resultado |
|---|---|
| `npm run build` | Aprovado |
| Sintaxe de `scripts/build.mjs` e `scripts/serve.mjs` | Aprovada |
| Parse dos scripts clássicos de `public/scripts/` | Aprovado |
| IDs HTML duplicados | Nenhum encontrado (453 IDs examinados) |
| Referências locais de scripts e folhas de estilo | Todas encontradas |
| Servidor de preview e HTTP para página, CSS, JavaScript e SVG locais | HTTP 200 nos recursos verificados |
| Integridade e extração do ZIP final | Executada na etapa de empacotamento |

**Não declarado como testado:** não foi concluído um ensaio automatizado de ponta a ponta em navegador para cada botão, interação e fluxo de importação/exportação. A validação desta entrega cobre compilação estática, consistência de referências e resposta HTTP dos principais recursos; os fluxos mecânicos ainda precisam de teste de mesa com cópias de backup.

## 6. Execução e publicação

Na raiz do projeto:

```powershell
npm run dev
```

Para gerar a versão de produção:

```powershell
npm run build
```

Configuração Netlify:

- Build command: `npm run build`
- Publish directory: `dist`
- Base directory: raiz do projeto

O ZIP não precisa conter `dist/`: a pasta é gerada pelo comando de build tanto localmente quanto durante a publicação no Netlify.
