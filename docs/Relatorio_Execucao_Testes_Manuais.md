# Relatório de Execução de Testes Manuais

**Sistema:** Gerenciamento de Veículos (AutoGestão — API Node.js/Express + interface web + MariaDB)
**Atividade:** S1_R4-AT1_TSOF — Testes de Software
**Data da sessão:** 03/12/2026
**Ambiente:** Web / Chromium (Playwright) em Linux; Node.js 24.21.0, MariaDB 11.8.9, API e interface servidas em `http://127.0.0.1:3000`
**Massa de teste:** banco `loja_motors` recriado do script `docs/sql.sql` antes da execução
**Responsável:** Lumiko (Lumikin)

---

## Resumo executivo

Foram executados manualmente os **20 cenários** previstos na planilha `V2_Casos_de_Teste_Preenchida_v2.xlsx`, distribuídos em três suítes. O sistema concluiu a sessão com **12 aprovados (60%)** e **8 reprovados (40%)**. As falhas concentram-se em **validações de duplicidade e de domínio ausentes**, **vazamento de mensagens técnicas de banco de dados na interface** e em um **defeito no formulário de edição de clientes**. O detalhamento, com print de tela para cada cenário, está na seção 4.

---

## 1. Dados da sessão

| Indicador | Quantidade | Percentual |
| --- | ---: | ---: |
| Cenários executados | 20 | 100% |
| Cenários aprovados | 12 | 60% |
| Cenários reprovados | 8 | 40% |
| Cenários não executados / bloqueados | 0 | 0% |

| Suíte | Executados | Aprovados | Reprovados | % reprovação |
| --- | ---: | ---: | ---: | ---: |
| Montadoras | 7 | 4 | 3 | 42,9% |
| Clientes | 6 | 3 | 3 | 50,0% |
| Veículos | 7 | 5 | 2 | 28,6% |
| **Total** | **20** | **12** | **8** | **40,0%** |

![Resultado geral da sessão](evidencias/graficos/grafico_status_geral.png)

---

## 2. Gráficos

### 2.1 Resultado geral

![Aprovados x reprovados](evidencias/graficos/grafico_status_geral.png)

### 2.2 Reprovações por suíte

![Reprovações por suíte](evidencias/graficos/grafico_reprovacoes_por_suite.png)

### 2.3 Distribuição por suíte

![Aprovados e reprovados por suíte](evidencias/graficos/grafico_aprovados_reprovados_por_suite.png)

---

## 3. Análise por suíte

**Suíte com mais cenários reprovados (valor absoluto):** há **empate técnico entre Montadoras e Clientes**, com **3 reprovações cada**. Considerando a taxa sobre o total da suíte, **Clientes é a mais crítica (50,0%)**, seguida por Montadoras (42,9%) e Veículos (28,6%).

- **Montadoras (4 aprovados / 3 reprovados):** falhas em CT-002 (duplicidade aceita), CT-006 (erro de FK exposto na tela) e CT-007 (campo País em branco aceito). Os fluxos positivos — cadastro, listagem, edição e exclusão sem vínculo — funcionaram.
- **Clientes (3 aprovados / 3 reprovados):** falhas em CT-009 (CEP inválido salvo sem endereço), CT-011 (formulário de edição não carrega CPF/CEP e não salva) e CT-013 (erro de FK exposto na tela). Cadastro válido, listagem e exclusão sem vínculo passaram.
- **Veículos (5 aprovados / 2 reprovados):** falhas em CT-016 (placa duplicada aceita) e CT-020 (valor negativo aceito). Cadastro válido, bloqueio de campos obrigatórios pelo navegador, listagem, edição de vínculos e exclusão passaram.

---

## 4. Evidências por cenário

Para cada cenário: resultado esperado (conforme planilha), resultado obtido na execução, status e print de tela. Os prints originais estão em `docs/evidencias/`.

| ID | Cenário | Suíte | Resultado esperado | Resultado obtido | Status | Evidência |
| --- | --- | --- | --- | --- | --- | --- |
| CT-001 | Cadastrar montadora com dados válidos | Montadoras | Montadora cadastrada, exibida na listagem e persistida no banco. | Notice "Montadora cadastrada com sucesso."; Toyota (ID 1, Japão) na listagem e no banco. | **Aprovado** | [Print](evidencias/CT-001.png) |
| CT-002 | Impedir cadastro de montadora duplicada | Montadoras | Sistema bloqueia e exibe mensagem de duplicidade. | Cadastro aceito: segunda Toyota (ID 2) criada, sem mensagem de bloqueio. | **Reprovado** | [Print](evidencias/CT-002.png) |
| CT-003 | Listar montadoras cadastradas | Montadoras | Todas as montadoras exibidas corretamente. | Toyota (IDs 1 e 2), Honda e Ford listadas; contador = 4. | **Aprovado** | [Print](evidencias/CT-003.png) |
| CT-004 | Editar dados de uma montadora existente | Montadoras | Dados atualizados na listagem. | "Honda Motors" exibida após edição; notice de sucesso. | **Aprovado** | [Print](evidencias/CT-004.png) |
| CT-005 | Excluir montadora sem veículos vinculados | Montadoras | Montadora removida com mensagem de confirmação. | Ford removida da listagem e do banco; notice de sucesso. | **Aprovado** | [Print](evidencias/CT-005.png) |
| CT-006 | Impedir exclusão de montadora com veículos | Montadoras | Exclusão impedida com mensagem amigável, sem expor detalhes. | Exclusão impedida, mas a tela mostrou erro SQL bruto (FK `fk_veiculos_montadoras`, tabela `veiculos`) com HTTP 500. | **Reprovado** | [Print](evidencias/CT-006.png) |
| CT-007 | Cadastrar montadora com dados parcialmente em branco | Montadoras | Sistema impede o cadastro e informa o motivo. | Renault (ID 5) cadastrada com País vazio; nenhum bloqueio. | **Reprovado** | [Print](evidencias/CT-007.png) |
| CT-008 | Cadastrar cliente com dados válidos | Clientes | Cliente cadastrado, visível e disponível para vínculo. | Carlos Lima (ID 3) cadastrado com endereço completo via ViaCEP; notice de sucesso. | **Aprovado** | [Print](evidencias/CT-008.png) |
| CT-009 | Cadastrar cliente com CEP inválido | Clientes | Sistema impede o salvamento e exibe mensagens de erro. | Maria Souza (ID 4) salva com CEP 11111111 e sem logradouro/bairro/cidade/UF; nenhum erro exibido. | **Reprovado** | [Print](evidencias/CT-009.png) |
| CT-010 | Listar e visualizar dados dos clientes | Clientes | Todos os clientes e informações exibidos corretamente. | 4 clientes listados com CPF, endereço e CEP. | **Aprovado** | [Print](evidencias/CT-010.png) |
| CT-011 | Editar informações de um cliente existente | Clientes | Cadastro atualizado e exibido corretamente na listagem. | CPF e CEP aparecem vazios no formulário; alterar nome e salvar não atualiza o registro nem exibe confirmação. | **Reprovado** | [Print](evidencias/CT-011.png) |
| CT-012 | Excluir cliente sem veículos vinculados | Clientes | Cliente removido com confirmação. | Maria Souza excluída; contador voltou a 3; notice de sucesso. | **Aprovado** | [Print](evidencias/CT-012.png) |
| CT-013 | Impedir exclusão de cliente com veículos | Clientes | Exclusão impedida com mensagem amigável, sem expor detalhes. | Exclusão impedida, mas a tela mostrou erro SQL bruto (FK `fk_veiculos_clientes`, tabela `veiculos`) com HTTP 500. | **Reprovado** | [Print](evidencias/CT-013.png) |
| CT-014 | Cadastrar veículo com montadora e cliente válidos | Veículos | Veículo cadastrado com montadora e cliente corretos. | Corolla, placa ABC1D23, Toyota/João Silva, R$ 85.000,00 exibidos; notice de sucesso. | **Aprovado** | [Print](evidencias/CT-014.png) |
| CT-015 | Impedir cadastro sem montadora ou sem cliente | Veículos | Sistema impede e exige a seleção obrigatória. | Navegador bloqueou o envio com "Selecione um item da lista." nos dois selects; nenhum veículo criado. | **Aprovado** | [Print](evidencias/CT-015.png) |
| CT-016 | Impedir cadastro de veículo com placa duplicada | Veículos | Sistema bloqueia e avisa que a placa já existe. | Segundo veículo com placa ABC1D23 ("Corolla Duplicado", ID 3) criado; nenhum bloqueio. | **Reprovado** | [Print](evidencias/CT-016.png) |
| CT-017 | Listar veículos cadastrados com seus clientes | Veículos | Veículos listados com os dados de cliente. | 3 veículos listados com modelo, montadora, placa/ano, proprietário e valor. | **Aprovado** | [Print](evidencias/CT-017.png) |
| CT-018 | Editar veículo e alterar montadora/cliente | Veículos | Alterações salvas e exibidas na listagem. | Corolla XEi, ano 2025, Honda Motors e Carlos Lima exibidos após edição. | **Aprovado** | [Print](evidencias/CT-018.png) |
| CT-019 | Excluir veículo existente | Veículos | Veículo excluído; montadora e cliente mantidos. | Gol removido; Toyota e Cliente Vinculo permaneceram cadastrados. | **Aprovado** | [Print](evidencias/CT-019.png) |
| CT-020 | Cadastrar veículo com valor negativo | Veículos | Sistema impede o cadastro e informa o usuário. | Palio (ID 4) salvo com valor -R$ 500,00 (-500.00 no banco); nenhuma mensagem de erro. | **Reprovado** | [Print](evidencias/CT-020.png) |

### 4.1 Galeria de evidências

<details>
<summary><strong>Suíte Montadoras — CT-001 a CT-007</strong></summary>

| CT-001 | CT-002 |
| --- | --- |
| ![CT-001](evidencias/CT-001.png) | ![CT-002](evidencias/CT-002.png) |

| CT-003 | CT-004 |
| --- | --- |
| ![CT-003](evidencias/CT-003.png) | ![CT-004](evidencias/CT-004.png) |

| CT-005 | CT-006 |
| --- | --- |
| ![CT-005](evidencias/CT-005.png) | ![CT-006](evidencias/CT-006.png) |

CT-007: ![CT-007](evidencias/CT-007.png)

</details>

<details>
<summary><strong>Suíte Clientes — CT-008 a CT-013</strong></summary>

| CT-008 | CT-009 |
| --- | --- |
| ![CT-008](evidencias/CT-008.png) | ![CT-009](evidencias/CT-009.png) |

| CT-010 | CT-011 |
| --- | --- |
| ![CT-010](evidencias/CT-010.png) | ![CT-011](evidencias/CT-011.png) |

| CT-012 | CT-013 |
| --- | --- |
| ![CT-012](evidencias/CT-012.png) | ![CT-013](evidencias/CT-013.png) |

</details>

<details>
<summary><strong>Suíte Veículos — CT-014 a CT-020</strong></summary>

| CT-014 | CT-015 |
| --- | --- |
| ![CT-014](evidencias/CT-014.png) | ![CT-015](evidencias/CT-015.png) |

| CT-016 | CT-017 |
| --- | --- |
| ![CT-016](evidencias/CT-016.png) | ![CT-017](evidencias/CT-017.png) |

| CT-018 | CT-019 |
| --- | --- |
| ![CT-018](evidencias/CT-018.png) | ![CT-019](evidencias/CT-019.png) |

CT-020: ![CT-020](evidencias/CT-020.png)

</details>

---

## 5. Conclusão e parecer técnico

### 5.1 Parecer sobre a estabilidade

O sistema é **funcionalmente estável nos fluxos básicos** (cadastro, listagem, edição e exclusão válidos) — 60% dos cenários passaram e nenhuma falha impediu o uso geral da aplicação. Contudo, a taxa de 40% de reprovação indica **controle de integridade insuficiente**: regras de negócio que deveriam ser garantidas pela aplicação não estão implementadas (duplicidade, valor positivo, CEP válido, campos obrigatórios) e falhas de banco são devolvidas cruamente ao usuário. **Não recomendo a liberação para produção** sem a correção dos itens P0 e P1 abaixo.

### 5.2 Riscos gerados pelas falhas

| Falha | Risco |
| --- | --- |
| CT-006 e CT-013 | **Vazamento de informação (information disclosure):** mensagens expõem nome do banco, tabelas, constraints e SQL. Facilita reconhecimento para ataques e fere boas práticas de segurança/LGPD; além disso, falhas de regra de negócio são retornadas como HTTP 500, dificultando tratamento pelo cliente. |
| CT-002 e CT-016 | **Duplicidade de dados:** montadoras com mesmo nome e veículos com mesma placa tornam a frota ambígua, prejudicando rastreabilidade, cobrança e relatórios. |
| CT-020 | **Inconsistência financeira:** valor negativo distorce totais, médias e qualquer indicador econômico derivado da frota. |
| CT-009 | **Cadastro incompleto:** CEP inexistente gera cliente sem endereço, impedindo contato, logística e faturamento. |
| CT-007 | **Qualidade de dados:** campos informados como obrigatórios na especificação podem ficar vazios. |
| CT-011 | **Perda de funcionalidade:** a edição de clientes não funciona sem que o usuário reinforme CPF e CEP; há risco de o usuário salvar dados incorretos por engano. |

### 5.3 Ordem de prioridade para correção

1. **P0 — CT-006 e CT-013:** substituir o erro bruto por mensagem amigável (ex.: "Não é possível excluir: existem veículos vinculados a este registro"), mapear `ER_ROW_IS_REFERENCED_2` para HTTP 409/422 e evitar exposição de `error.message`, `sql` e stack.
2. **P1 — CT-002 e CT-016:** criar restrições de unicidade (`UNIQUE` em `montadoras.Nome` e `veiculos.Placa`) e validação prévia com mensagem clara (HTTP 409).
3. **P1 — CT-020:** reativar a validação de valor em `src/models/Veiculo.js` (`valor > 0`), com mensagem amigável.
4. **P1 — CT-009:** reativar a validação de CEP em `src/utils/consultarCep.js` (8 dígitos e `erro` do ViaCEP) e a validação dos campos de endereço em `src/models/Cliente.js`.
5. **P1 — CT-011:** corrigir `editRecord()` em `public/app.js` para ler as chaves `CPF`, `CEP`, `CPF`/`CEP` em maiúsculas ao preencher o formulário de clientes.
6. **P2 — CT-007:** definir `País` como obrigatório (ou ajustar o caso de teste se o campo for opcional) e validar no modelo/API.
7. **P2 — Robustez:** centralizar o tratamento de erros em um middleware único, com códigos HTTP adequados e logs no servidor em vez de detalhes na resposta.

### 5.4 Recomendação de retestes

Após os ajustes, executar **nova sessão completa dos 20 cenários** (regressão), com atenção especial aos 8 reprovados. Para cada correção, validar tanto a interface quanto a API:

- **CT-006/CT-013:** conferir que a mensagem exibida não contém termos como `SELECT`, `INSERT`, `constraint`, `foreign key`, nome de tabela ou código de erro do driver, e que o status HTTP não é 500.
- **CT-002/CT-016:** tentar cadastrar duplicatas e confirmar bloqueio com mensagem específica; verificar no banco que não houve inserção.
- **CT-020/CT-009:** tentar valores inválidos e confirmar que o registro não foi gravado.
- **CT-011:** abrir edição de cliente existente e conferir que CPF e CEP vêm preenchidos e que a alteração é persistida.
- **CT-007:** confirmar que o cadastro com campo obrigatório vazio é bloqueado.

Recomenda-se ainda transformar os cenários críticos em testes automatizados (Vitest/Supertest para API e Cypress para interface), de modo que as validações de unicidade, domínio e sanitização de erros passem a fazer parte do pipeline de CI.
