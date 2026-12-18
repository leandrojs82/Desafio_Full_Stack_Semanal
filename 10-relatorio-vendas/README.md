# Desafio #10 — Relatório de vendas com catálogo de produtos

Projeto iniciante da **Trilha C — Análise de Dados**, desenvolvido com Python e pandas em um Jupyter Notebook no VS Code.

O objetivo é cruzar um catálogo de produtos com registros de vendas, identificar produtos sem cadastro e calcular a receita conhecida por produto.

## Tecnologias

- Python 3.14.4.
- pandas 3.1.2.
- Jupyter Notebook, com `ipykernel` no ambiente virtual.
- VS Code com as extensões Python e Jupyter, publicadas pela Microsoft.
- Arquivos CSV locais, sem necessidade de banco de dados ou serviços pagos.

As versões de Python e pandas acima correspondem ao ambiente utilizado no desafio.

## Arquivos principais

```text
10-relatorio-vendas/
├── analise.ipynb
├── produtos.csv
├── vendas.csv
├── revisar.csv
├── resumo_produtos.csv
└── README.md
```

| Arquivo | Finalidade |
|---|---|
| [analise.ipynb](analise.ipynb) | Leitura, cruzamento, cálculos, conferências e exportação. |
| [produtos.csv](produtos.csv) | Catálogo original com código, nome e preço em centavos. |
| [vendas.csv](vendas.csv) | Registros originais com código da venda, produto e quantidade. |
| [revisar.csv](revisar.csv) | Vendas cujo produto não foi encontrado no catálogo. |
| [resumo_produtos.csv](resumo_produtos.csv) | Unidades vendidas e receita conhecida por produto. |

Os CSVs de entrada são preservados. Cada execução atualiza os arquivos de saída.

## Como executar

1. Abra a pasta `10-relatorio-vendas` no VS Code.
2. Verifique se as extensões **Python** e **Jupyter**, da Microsoft, estão instaladas.
3. Para preparar um ambiente novo, execute no terminal PowerShell dessa pasta:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install pandas ipykernel
```

Se a `.venv` já estiver preparada, reutilize-a. Não é necessário recriá-la a cada execução.

4. Abra `analise.ipynb`.
5. Em **Selecionar Kernel / Select Kernel**, escolha o Python da `.venv` deste projeto. Se necessário, use **Selecionar Outro Kernel → Ambientes Python**.
6. Execute as células de cima para baixo. Para conferir a execução completa, use **Reiniciar Kernel e Executar Tudo / Restart Kernel and Run All**.
7. Confira as tabelas e mensagens abaixo das células e salve o notebook com **Ctrl + S**.

O notebook usa caminhos relativos: os CSVs devem ser encontrados na pasta de execução, junto do notebook. Os comandos acima usam diretamente o Python da `.venv`, sem exigir sua ativação no PowerShell.

## Etapas da análise

1. Ler os CSVs de produtos e vendas em DataFrames separados.
2. Cruzar as tabelas pela coluna `produto_id` com `merge()` e `how="left"`, preservando as vendas sem correspondência.
3. Usar `validate="many_to_one"` para exigir um único cadastro por código de produto, permitindo várias vendas do mesmo produto.
4. Separar vendas com e sem correspondência em cópias independentes.
5. Exportar as pendências para `revisar.csv`.
6. Converter os preços conhecidos para inteiros e calcular a receita por venda.
7. Somar a receita conhecida e agrupar unidades e receita por código e nome do produto.
8. Exportar `resumo_produtos.csv` e reler o arquivo para conferir o conteúdo.

Neste conjunto de dados, todos os produtos cadastrados têm nome preenchido. Assim, a ausência de `nome` após o cruzamento identifica uma venda sem correspondência. Esse critério depende dessa característica do catálogo.

## Regras e cálculos

- Cada linha de `vendas.csv` representa a venda de um único produto, podendo conter várias unidades.
- Os preços são armazenados em **centavos inteiros**.
- A receita de cada venda é `quantidade × preco_centavos`.
- A divisão por 100 é utilizada apenas para apresentar os valores em reais.
- Uma venda sem produto correspondente fica em revisão e não participa do cálculo da receita conhecida.
- Preço desconhecido não é preenchido com zero.
- O resumo contém apenas produtos com vendas válidas. A Borracha existe no catálogo, mas não aparece no resumo porque não possui vendas no arquivo.
- Os arquivos de saída são gravados em UTF-8 e com `index=False`, sem uma coluna adicional de índice.

## Resultados

| Indicador | Resultado |
|---|---:|
| Produtos no catálogo | 4 |
| Registros de venda na entrada | 6 |
| Vendas com produto encontrado | 5 |
| Vendas para revisão | 1 |
| Unidades nas vendas válidas | 10 |
| Receita total conhecida | 14.000 centavos — R$ 140,00 |

### Resumo por produto

| Código | Produto | Unidades vendidas | Receita em centavos | Receita em reais |
|---|---|---:|---:|---:|
| 1 | Caderno | 3 | 4.500 | R$ 45,00 |
| 2 | Caneta | 6 | 1.500 | R$ 15,00 |
| 3 | Mochila | 1 | 8.000 | R$ 80,00 |
| **Total** | | **10** | **14.000** | **R$ 140,00** |

A venda de código `6`, referente ao produto `99`, permanece em `revisar.csv`, com quantidade `1` e nome e preço ausentes.

### Observações

1. **Maior receita:** a Mochila gerou R$ 80,00, a maior receita entre os produtos analisados, mesmo com apenas uma unidade vendida.
2. **Maior quantidade:** a Caneta teve seis unidades vendidas e gerou R$ 15,00. Vender mais unidades não significa necessariamente gerar a maior receita, pois o preço também influencia o resultado.

### Limitações

A receita conhecida de R$ 140,00 não inclui a venda do produto `99`, cujo preço não está disponível. Portanto, ela não representa a receita completa das seis vendas.

Os dados são fictícios e pequenos. O exercício considera os preços do catálogo constantes e não inclui custos, descontos ou devoluções. O resultado representa receita conhecida, não lucro. A análise também não implementa uma validação geral de arquivos com quantidades inválidas ou preços malformados.

## Verificações realizadas

| Verificação | Resultado observado ou relatado |
|---|---|
| Preservação das vendas no cruzamento | 6 registros antes e depois, conforme conferência relatada. |
| Separação dos registros | 5 válidos + 1 para revisão = 6; `Conferência: True`. |
| Soma das receitas do resumo | `Receita confere: True`. |
| Soma das unidades do resumo | `Unidades conferem: True`. |
| Conteúdo do CSV exportado comparado ao DataFrame | `Arquivo confere: True`, usando `equals()`. |
| Reinício do kernel e execução completa | Execução sem erros confirmada pelo autor. |
| Revisão dos arquivos salvos | Entradas, resumo e registro pendente conferidos por leitura. |

As conferências são feitas em células do notebook. Não foi criada uma suíte separada de testes automatizados. A revisão assistida leu o notebook e os CSVs; a execução completa do notebook foi realizada e relatada pelo autor.

## Aprendizados

- Relacionar tabelas por uma chave comum e preservar registros sem correspondência.
- Usar máscaras booleanas, `isna()`, inversão com `~` e `.copy()`.
- Diferenciar quantidade de vendas, unidades vendidas e receita.
- Agrupar dados com `groupby()` e definir somas com `agg()`.
- Exportar e reler CSVs para verificar o conteúdo gravado.
- Compreender que as variáveis do notebook dependem da execução das células: o erro `NameError` de `resumo_produtos` foi resolvido executando sua definição antes das conferências.
- Reconhecer e documentar uma limitação causada por informação ausente.

O desenvolvimento e a interpretação dos resultados foram realizados com orientação passo a passo.

## Referências

- [pandas — Leitura e escrita de tabelas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html).
- [pandas — Combinação de tabelas por identificador](https://pandas.pydata.org/docs/getting_started/intro_tutorials/08_combine_dataframes.html).
- [pandas — Estatísticas e agrupamento](https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html).
- [VS Code — Jupyter Notebooks](https://code.visualstudio.com/docs/datascience/jupyter-notebooks).
- [VS Code — Seleção e configuração do kernel](https://code.visualstudio.com/docs/datascience/jupyter-kernel-management).

As referências oficiais estão em inglês; a tradução do navegador pode ajudar na leitura.
