# Dev Time Billing

> **Aplicação online:** [https://mvneves-dev.github.io/dev-time-billing/](https://mvneves-dev.github.io/dev-time-billing/)

Controle local de horas, projetos e faturamento para profissionais independentes e pequenas equipes.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=fff) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=fff) ![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=fff) ![License](https://img.shields.io/badge/license-MIT-green)

## Problema e solução

Freelancers e pequenas agências perdem receita quando horas deixam de ser registradas e quando o faturamento manual não identifica serviços já cobrados. O Dev Time Billing reúne cronômetro, lançamentos, projetos e faturas em um fluxo local. Registros vinculados a uma fatura ficam indisponíveis para uma segunda cobrança; o cancelamento libera esses registros com trilha preservada na fatura. O uso não exige servidor ou conta externa.

## Arquitetura e decisões técnicas

- Persistência Local-First no `localStorage`, com sincronização entre abas por `StorageEvent`.
- Cronômetro baseado em timestamps epoch; a duração é calculada ao renderizar e permanece correta após recarga da página.
- Criação de fatura valida os registros e grava os vínculos `faturaId` junto com a fatura em uma única atualização de estado. Cancelar reverte os vínculos.
- Arredondamento financeiro determinístico por segundo, em blocos exatos, de 15 minutos ou de 30 minutos.
- Documento A4 preparado para impressão com CSS vetorial e isolamento da folha em `@media print`.
- Adaptador opcional para serviços compatíveis com `/v1/chat/completions`; a chave pode ser configurada localmente.

## Diagrama de arquitetura

```mermaid
flowchart LR
  UI[Interface React] --> Motor[Motor de Cronômetro e Faturamento]
  Motor --> Store[Persistência localStorage]
  Store --> UI
  UI --> IA[Adaptador de IA opcional]
  IA --> UI
```

## Funcionalidades principais

| Módulo | Capacidades | Regra de negócio |
| --- | --- | --- |
| Cronômetro | Sessões, pausa, retomada e lançamentos retroativos | Timestamp epoch, sem acumulação por ticks |
| Registros | Filtros, totais, seleção e CSV | Somente horas faturáveis sem vínculo podem compor uma fatura |
| Projetos e clientes | Cadastro, orçamento, taxas, arquivamento e resumo | Alertas de consumo aos 80% e 100% do orçamento |
| Faturas | Rascunho, emissão, pagamento, cancelamento e impressão A4 | Vínculo impede cobrança duplicada; cancelamento libera registros |
| Backup e IA | Exportação/importação JSON e resumo executivo opcional | Dados da IA usam apenas descrições vinculadas à fatura |

## Stack tecnológica

| Tecnologia | Papel | Justificativa |
| --- | --- | --- |
| React 18 | Interface | Componentes e estado reativo por módulo |
| TypeScript 5 | Tipagem | Contratos estritos entre interface e domínio |
| Vite | Desenvolvimento e build | Inicialização rápida e build estático |
| Tailwind CSS 3 | Estilo utilitário | Composição consistente da interface |
| lucide-react | Ícones | Ícones SVG leves e coerentes |
| localStorage | Persistência | Uso local sem backend obrigatório |

## Estrutura do projeto

```text
src/
├── components/
│   ├── FaturaA4.tsx       # Documento imprimível
│   ├── ModalApi.tsx       # Configuração e teste do endpoint de IA
│   ├── Sidebar.tsx        # Navegação, backup e preferências
│   └── Ui.tsx             # Componentes de interface reutilizáveis
├── lib/
│   ├── cronometro.ts      # Motor temporal baseado em epoch
│   ├── exemplos.ts        # Dados locais de demonstração
│   ├── faturamento.ts     # Cálculos, trava de fatura e CSV
│   ├── ia.ts              # Adaptador de chat completions
│   ├── nucleo.ts          # Persistência, backup e formatadores
│   └── tipos.ts           # Tipos do domínio
├── telas/
│   ├── Cronometro.tsx
│   ├── Faturas.tsx
│   ├── ProjetosClientes.tsx
│   └── RegistrosHoras.tsx
├── App.tsx                # Orquestração do estado e navegação
├── index.css
└── main.tsx
```

## Como executar localmente

1. Clone o repositório: `git clone https://github.com/mvneves-dev/dev-time-billing.git`
2. Entre na pasta: `cd dev-time-billing`
3. Instale dependências: `npm install`
4. Opcionalmente copie `.env.example` para `.env.local` e configure o endpoint e o modelo de IA.
5. Inicie o ambiente: `npm run dev`
6. Gere a versão de produção: `npm run build`

## Roadmap técnico

- Suporte a BRL, USD e EUR com cotação histórica registrada no lançamento.
- Integração fiscal por webhook para emissão de recibo ou NFS-e.
- Sincronização opcional com Supabase ou PostgreSQL.
- Detecção configurável de inatividade durante uma sessão.

## Autor

Marcus V. Neves • NVX — [github.com/mvneves-dev](https://github.com/mvneves-dev)
