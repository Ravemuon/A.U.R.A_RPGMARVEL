# A.U.R.A. · Histórico de alterações

## V4.3.0

- Consolidada a identidade visual própria em grafite, violeta e ciano, com footer institucional do projeto independente.
- Acrescentados retratos genéricos locais e ilustrações de trajes; adicionados fallbacks para imagem ausente ou quebrada.
- Adicionado o registro inicial `Roupa comum / Everyday Clothing` por personagem quando ainda não existir, sem efeitos mecânicos presumidos.
- Aprimorados os estados de trajes e preservada a regra de bônus somente quando vestido, habilitado e aprovado pelo Narrador.
- Mantida a importação/exportação de trajes e inventário; adicionado intercâmbio separado para conteúdo personalizado.
- Acrescentados campos de espécie e nacionalidade; sincronizadas as duas representações já existentes de ausência de quatro anos para compatibilidade com fichas antigas.
- Padronizados rótulos bilíngues em seletores de origens, ocupações, Traits, Tags e poderes, mantendo os identificadores e nomes de catálogo originais.
- Consolidada a integração Rank K com orçamento e Rank mecânico de Rank 6, mantendo o Rank original no registro do personagem.
- Persistidos os dados de Rank X e Rank K, incluindo Focus e dano por rodada, Event Plot Points, mapas, escala de movimento e Self-Sacrifice.
- Preservada a chave `marvel_multiverse_rpg_v4` e a importação aditiva de personagens.

## Limitações mantidas

- Não foram inventados efeitos de regras cujos textos integrais não constam do material disponível.
- A aplicação não sincroniza dados entre dispositivos sem backend.
- Alguns efeitos de poderes/equipamentos e decisões Rank X/K continuam manuais e dependem do Narrador.

## A.U.R.A. 4.4 — Paleta cromática
- Identidade cromática centralizada em `public/styles/aura-theme.css`.
- Paleta oficial: Grafite `#101419`, Aço `#202830`, Stark Red `#B83232`, Âmbar `#D99A35`, Prata `#DCE5EC` e Azul elétrico `#3989B8`.
- Cores legadas foram remapeadas para variáveis semânticas compatíveis, preservando estrutura, IDs, dados e regras.
- A mesma camada visual é copiada para `dist/styles/aura-theme.css` durante o build.
