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
