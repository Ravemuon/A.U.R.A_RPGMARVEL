# A.U.R.A. — Advanced Unified Reasoning Architecture

**Marvel Multiverse Role-Playing Game · Terra-2030 · versão 4.3.0**

Esta é a edição modular da A.U.R.A. para desenvolvimento local e publicação no Netlify. Ela evolui o pacote modular anterior e conserva uma cópia do HTML V3.0 original em `legacy/`.

## Executar no computador

Requisito: Node.js 20 ou superior. O projeto usa apenas APIs nativas do Node.js, sem dependências de runtime.

```powershell
npm run dev
```

Abra `http://localhost:5173`.

Para montar a versão de produção:

```powershell
npm run build
```

Para testar o conteúdo produzido em `dist/`:

```powershell
npm run preview
```

Abra `http://localhost:4173`.

Se a porta 5173 já estiver ocupada, encerre o servidor anterior ou execute `PORT=5174 npm run dev` em ambientes que aceitem essa variável. No PowerShell, use `$env:PORT=5174; npm run dev`.

## Publicar no Netlify

O projeto já inclui `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `dist`
- Base directory: raiz do repositório

Para deploy automático, envie o conteúdo desta pasta a um repositório Git e conecte-o ao Netlify. O diretório `dist/` é criado durante o build e não precisa estar versionado.

## Árvore principal

```text
RPG-Ficha-Marvel/
├── index.html
├── package.json
├── package-lock.json
├── netlify.toml
├── README.md
├── CHANGELOG.md
├── RELATORIO_TECNICO_V4.3.md
├── migration-manifest.json
├── .gitignore
├── scripts/
│   ├── build.mjs
│   └── serve.mjs
├── legacy/
│   └── AURA_Terra-616_2030_v3.0-original.html
├── backup/
│   └── AURA_pre-update_modular_Netlify.zip
└── public/
    ├── favicon.svg
    ├── assets/presets/          # retratos e trajes SVG locais
    ├── styles/                  # CSS original separado + tema A.U.R.A.
    └── scripts/
        ├── data/catalogs.js
        ├── core/app.js
        └── modules/
            ├── catalogs/
            ├── costumes/
            ├── inventory/
            ├── navigation/
            ├── presets/
            └── scales/
```

## Dados e compatibilidade

- A chave `localStorage` `marvel_multiverse_rpg_v4` foi mantida.
- A normalização de personagem parte do objeto antigo e o complementa, preservando propriedades que esta versão não reconhece.
- A importação de personagens continua aditiva: conflitos de ID recebem um novo ID, sem substituir fichas já existentes.
- Trajes, inventário e conteúdo personalizado têm arquivos JSON próprios para exportação/importação.
- O backup geral e o backup individual continuam disponíveis nos controles superiores.

**Atenção:** os dados salvos em `localhost` não são transferidos automaticamente para o domínio do Netlify. Antes de migrar para outro domínio ou navegador, use `Backup geral` e importe esse JSON na instalação publicada. Hospedagem estática não cria sincronização em nuvem.

## Funcionalidades adicionadas ou aprimoradas nesta edição

- Tema A.U.R.A. em grafite, violeta e ciano, com foco visível, responsividade e respeito a `prefers-reduced-motion`.
- Footer com identificação da aplicação, versão, campanha e referências.
- Biblioteca local de retratos e imagens genéricas de trajes, com fallback para imagem indisponível.
- Traje `Roupa comum / Everyday Clothing` inserido de forma idempotente quando ausente, sem bônus automáticos.
- Estado de traje, equipamento, aprovação do Narrador e bônus aplicados somente quando o traje está vestido, habilitado e aprovado.
- Importação/exportação de trajes e inventário em JSON.
- Catálogo pesquisável de itens comuns e editor de itens.
- Exportação/importação de conteúdo personalizado (poderes, Traits, Tags, origens, ocupações e anotações).
- Rótulos de catálogo em português com o termo original em inglês nos registros oficiais disponíveis.
- Rank K integrado à base mecânica Rank 6, sem sobrescrever o Rank original salvo.
- Rank X com perfil narrativo, modo enfraquecido, contadores de Focus/dano, Event Plot Points e registro de Self-Sacrifice sujeito à confirmação do Narrador.

## Limites documentais e mecânicos

O catálogo de referência contém nomes e metadados, mas não traz descrições completas para todos os poderes, Traits e Tags. Os rótulos em português não foram usados para inventar efeitos. A aplicação mantém como manuais os efeitos que não estão documentados no material disponível.

Rank K disponibiliza os campos de porte, mapas e modificadores como registros de mesa. Os valores de redução de dano e multiplicadores não são aplicados automaticamente sem texto integral e verificação da regra. A conversão de deslocamento exibe a divisão por 20 indicada na especificação, sem arredondamento; confira a discrepância apontada no relatório antes de usá-la como decisão oficial.

Rank X registra dano recebido e Focus manualmente. Ao atingir 308 de dano em uma rodada, sinaliza o teste de Resilience para o Narrador; não inventa NA, não calcula uma consequência automática e não se conecta a todos os eventos de dano do motor de combate. A meta de Event Plot Points pode ser informada manualmente ou acompanhada de uma referência d616, mas o procedimento exato não é inferido.

Consulte `RELATORIO_TECNICO_V4.3.md` para o escopo da base, testes executados e pendências conhecidas.
