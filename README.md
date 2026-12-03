# S1_R4-AT1_TSOF

Repositório da atividade **S1_R4-AT1_TSOF (Testes de Software)**: projeto de gerenciamento de veículos com testes de integração, mock e E2E, acompanhado dos artefatos de testes manuais.

## Conteúdo

| Caminho | Descrição |
| --- | --- |
| `src/` | API REST em Node.js/Express (clientes, montadoras e veículos), com controllers, models, repositories e rotas. |
| `public/` | Interface web da aplicação (HTML, CSS e JavaScript). |
| `docs/sql.sql`, `docs/sql-test.sql` | Scripts de criação do banco de dados (produção e teste). |
| `docs/cars.yaml` | Especificação da API de veículos. |
| `docs/V2_Casos_de_Teste_Preenchida_v2.xlsx` | Casos de teste manuais preenchidos. |
| `docs/Exemplo de Relatório de Execução de Testes Manuais - Sistema de Gerenciamento de Veículos (1).pdf` | Relatório de execução dos testes manuais. |

## Entregáveis da atividade

| Arquivo | Descrição |
| --- | --- |
| `docs/V2_Casos_de_Teste_Preenchida_v2.xlsx` | Planilha preenchida com resultado encontrado, status (Aprovado/Reprovado), ambiente e link para a evidência de cada cenário. |
| `docs/Relatorio_Execucao_Testes_Manuais.md` | Relatório com dados da sessão (12 aprovados / 8 reprovados), gráficos, análise por suíte, evidências e parecer técnico. |
| `docs/evidencias/CT-001.png` … `CT-020.png` | Prints de tela de todos os 20 cenários executados. |
| `docs/evidencias/graficos/` | Gráficos de status geral, reprovações por suíte e distribuição aprovados/reprovados. |

## Como executar

Requer **Node.js** e **MySQL**.

```bash
npm install
cp .env.example .env        # configure a conexão com o banco
cp .env.test.example .env.test
npm run start:dev           # servidor com NODE_ENV=test
npm test                    # testes automatizados (Vitest + Supertest)
```

Para produção, configure `.env` e execute `npm start`.
