# Auditoria de cadastro de participantes

Desafio #7 — Trilha de Dados / Análise de Dados.

## Objetivo

Verificar a qualidade de um cadastro fictício, limpar os dados
e separar participantes válidos dos registros que precisam de revisão.

## Tecnologias

- Python
- pandas

## Tratamentos realizados

- Remoção de espaços externos dos textos.
- Padronização de e-mails em minúsculas e cidades em maiúsculas.
- Conversão de textos vazios em valores ausentes.
- Remoção de IDs duplicados, mantendo a primeira ocorrência.
- Preenchimento de cidades ausentes com NÃO INFORMADA.

## Regras de validação

O cadastro precisa ter nome e e-mail preenchidos.
O e-mail deve conter um único @, com texto sem espaços dos dois lados.
Cidade ausente não impede a aprovação.

## Resultados

| Indicador | Quantidade |
|---|---:|
| Linhas originais | 10 |
| Duplicatas removidas | 1 |
| Registros únicos | 9 |
| Cadastros válidos | 6 |
| Cadastros para revisão | 3 |
| Percentual de válidos | 66,67% |

Os registros para revisão apresentam nome ausente,
e-mail ausente ou e-mail sem @.

## Como executar no Windows

No terminal, dentro da pasta do projeto:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install pandas
.\.venv\Scripts\python.exe auditar_revisado.py
```

Para repetir a execução, basta rodar o último comando. Os dois scripts leem o mesmo arquivo original e gravam validos.csv e revisar.csv; cada execução substitui essas saídas.

## Arquivos

- auditar.py: versão construída durante o estudo, com mensagens de diagnóstico e etapas repetidas.
- auditar_revisado.py: versão organizada recomendada para execução, sem as repetições e com proteção contra divisão por zero no cálculo do percentual.
- participantes.csv: dados fictícios originais.
- validos.csv: cadastros aprovados.
- revisar.csv: cadastros que precisam de revisão.

## Verificações realizadas

- 10 linhas originais = 1 duplicata removida + 9 registros únicos.
- 9 registros únicos = 6 válidos + 3 para revisão.
- Execuções repetidas mantiveram as mesmas métricas.
- O arquivo original foi preservado.
- Os CSVs exportados foram conferidos manualmente.

## Aprendizados e limitações

Um campo preenchido não garante que seu conteúdo seja válido.
O e-mail do Fabio, por exemplo, foi separado por não conter @.

A validação é simplificada e não comprova a existência da caixa
de e-mail. Os resultados descrevem apenas esta pequena base fictícia.

Projeto desenvolvido com orientação passo a passo e verificações manuais.
