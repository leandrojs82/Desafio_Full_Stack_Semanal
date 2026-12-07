# Desafio Full Stack Semanal

Repositório de estudos com projetos práticos desenvolvidos semanalmente para aprender programação, registrar minha evolução e construir um portfólio.

Cada semana apresenta um problema, uma solução e os conhecimentos praticados. Os projetos incluem um gerador de QR Code, uma análise de despesas em Python, uma API de ideias em Java, uma análise de empréstimos com SQL, um jogo de adivinhação em JavaScript, uma API de checklist de manutenção do computador uma auditoria de cadastro em Python e um contador de palavras em JavaScript.

## O que significa o desafio?

**Full Stack** é o desenvolvimento que envolve a interface utilizada pelas pessoas (**front-end**), o processamento no servidor (**back-end**) e a integração com dados e serviços.

Neste repositório, o nome representa o objetivo da trilha de aprendizado. Cada projeto exercita uma parte desse caminho. A primeira semana trabalha front-end. A segunda introduz análise de dados com Python. A terceira pratica API REST e persistência em PostgreSQL. A quarta usa SQL para analisar os dados diretamente no banco. A quinta retoma o front-end com regras de jogo, eventos e persistência local no navegador. A sexta aprofunda a organização de uma API Java em camadas, com DTOs, validação e atualização de registros no PostgreSQL. A sétima trabalha qualidade de dados com limpeza de textos, deduplicação, validação e exportação de CSVs. A oitava retoma o front-end com análise de texto, contagens, estimativa de leitura e navegação por teclado. Os projetos têm escopos independentes e praticam competências complementares.

**Semanal** representa a proposta de aprender por meio de pequenas entregas, com um desafio por semana e documentação dos aprendizados. O desenvolvimento pode continuar nas semanas seguintes, conforme a disponibilidade, sem exigir conclusão no domingo.

## Projetos desenvolvidos

| Semana | Projeto | Tecnologias | Entrega |
| --- | --- | --- | --- |
| 01 | [Gerador de QR Code](#semana-01--gerador-de-qr-code) | HTML, CSS, JavaScript e QRCode.js | Página para gerar códigos a partir de texto ou URL e baixar a imagem em PNG |
| 02 | [Analisador de Despesas](02-analise-despesas/README.md) | Python, pandas e matplotlib | Leitura e limpeza de CSV, cálculo de indicadores e gráfico por categoria |
| 03 | [Caixa de Ideias](03-caixa-de-ideias/README.md) | Java 21, Spring Boot, Spring Data JPA, Jakarta Validation e PostgreSQL | API REST para cadastrar, listar e consultar ideias, com validação e persistência |
| 04 | [Empréstimos de uma Biblioteca](#semana-04--empréstimos-de-uma-biblioteca) | SQL e PostgreSQL | Contagens de empréstimos totais e em aberto por categoria |
| 05 | [Jogo de Adivinhação](05-jogo-adivinhacao/README.md) | HTML, CSS, JavaScript e localStorage | Jogo com 10 tentativas, dicas, reinício e recorde persistente |
| 06 | [Checklist de Manutenção](06-checklist-manutencao/README.md) | Java 21, Spring Boot, Spring Data JPA, Jakarta Validation e PostgreSQL | API para cadastrar, listar e concluir tarefas, com validação e persistência |
| 07 | [Auditoria de Cadastro](07-auditoria-cadastro/README.md) | Python e pandas | Limpeza e validação de cadastros, métricas de qualidade e exportação de válidos e registros para revisão |
| 08 | [Contador de Palavras](08-contador-palavras/README.md) | HTML, CSS e JavaScript | Contagem de palavras e caracteres, estimativa de leitura e limpeza do campo com restauração do foco |

## Semana 01 — Gerador de QR Code

Uma página que transforma um texto ou endereço em um QR Code.

### Funcionalidades

- Entrada de texto ou URL, com verificação de conteúdo vazio.
- Escolha entre três tamanhos: 128, 200 e 300 pixels.
- Exibição do código gerado na página.
- Substituição do código anterior ao gerar um novo.
- Download da imagem com o nome `meu-qrcode.png`.

### Aprendizados

Estruturação com HTML, estilos com CSS e Flexbox, manipulação do DOM, eventos de formulário, uso de uma biblioteca externa e download de imagens com JavaScript.

O download utiliza a imagem PNG disponibilizada pela biblioteca ou, como alternativa, converte o conteúdo do `canvas` em uma imagem.

### Como executar

Abra o arquivo `01-gerador-qrcode/index.html` no navegador. Informe um texto ou URL, escolha o tamanho e clique em **Gerar Código QR**. Depois, use **Baixar QR Code**.

É necessário acesso à internet para carregar a biblioteca QRCode.js, versão 1.0.0, usada pela página por meio de uma CDN. A geração acontece no navegador.

## Semana 02 — Analisador de Despesas

Um programa que lê despesas de um arquivo CSV, trata dados incompletos e duplicados e calcula os gastos por categoria.

### Funcionalidades

- Inspeção dos registros, das colunas e dos valores ausentes.
- Remoção de registros duplicados pelo campo `id`.
- Preenchimento de categorias ausentes com `Sem categoria`.
- Exclusão das despesas sem valor apenas da tabela usada nos cálculos.
- Cálculo do total conhecido, da média e da soma por categoria.
- Geração do arquivo `gastos_por_categoria.png`.

### Resultados com o CSV incluído

O arquivo contém dez registros. Após a remoção de uma duplicata, restam nove despesas, das quais oito possuem valor conhecido.

| Indicador | Resultado |
| --- | ---: |
| Total conhecido | R$ 111,50 |
| Média por despesa com valor conhecido | R$ 13,94 |
| Categoria com maior gasto | Estudos — R$ 50,00 |

A despesa de Suco está sem valor e não entra nos cálculos. Por isso, R$ 111,50 representa o total conhecido, e não necessariamente todas as despesas.

![Gastos por categoria](02-analise-despesas/gastos_por_categoria.png)

### Como executar no Windows

Com Python 3 instalado, abra o PowerShell na pasta principal do repositório e execute:

```powershell
cd 02-analise-despesas
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install pandas matplotlib
.\.venv\Scripts\python.exe analise.py
```

Os comandos usam diretamente o Python do ambiente virtual, sem exigir sua ativação. Execute dentro de `02-analise-despesas`, pois o programa procura `despesas.csv` na pasta de execução.

Os resultados aparecem no terminal. O gráfico é salvo na mesma pasta e exibido em uma janela quando há suporte gráfico. Uma nova execução substitui o PNG anterior.

### Aprendizados

Leitura de CSV, uso de DataFrames, limpeza de dados, tratamento de valores ausentes, agrupamento por categoria, cálculo de indicadores e visualização com gráficos de barras.

## Semana 03 — Caixa de Ideias

Uma API local para cadastrar e consultar ideias no PostgreSQL. Cada ideia possui um identificador gerado pelo banco e um título obrigatório de até 100 caracteres.

### Funcionalidades

- Cadastro de ideias com identificador gerado automaticamente.
- Listagem de todas as ideias.
- Consulta de uma ideia pelo identificador.
- Rejeição de títulos ausentes, vazios, com apenas espaços ou com mais de 100 caracteres.
- Persistência dos registros após reiniciar a aplicação.

### Endpoints

| Método | Caminho | Resultado |
| --- | --- | --- |
| POST | `/ideias` | `201` com a ideia cadastrada; `400` para título inválido |
| GET | `/ideias` | `200` com uma lista; lista vazia quando não há registros |
| GET | `/ideias/{id}` | `200` com a ideia; `404` quando não encontrada |

Exemplo de corpo para cadastro:

```json
{
  "titulo": "Criar um organizador de livros"
}
```

### Como executar no Windows

É necessário ter JDK 21 e PostgreSQL instalados, o serviço do banco em execução e o banco `caixa_de_ideias` criado. Configure a conexão em `application.properties` conforme o [README do desafio](03-caixa-de-ideias/README.md), utilizando `${DB_PASSWORD}` para obter a senha.

Na primeira preparação, crie o banco pelo psql, caso ainda não exista:

```sql
CREATE DATABASE caixa_de_ideias;
```

No PowerShell, a partir da raiz do repositório:

```powershell
cd 03-caixa-de-ideias

# Selecione Java 21 apenas para esta sessão.
# Ajuste o caminho conforme sua instalação.
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21.0.12'
$env:Path = "$env:JAVA_HOME\bin;$env:Path"

# Informe a senha sem gravá-la no código ou no repositório.
$senhaBanco = Read-Host 'Senha do PostgreSQL' -AsSecureString
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new('', $senhaBanco).Password
Remove-Variable senhaBanco

# Confira se o Maven está usando Java 21 e inicie.
.\mvnw.cmd -version
.\mvnw.cmd spring-boot:run
```

Execute os comandos no mesmo terminal. A seleção de Java 21 preserva a configuração padrão do Java 11 utilizada em outros projetos. A seleção do Java e a definição de `DB_PASSWORD` devem ser repetidas em terminais novos.

Após a mensagem `Started CaixaDeIdeiasApplication`, consulte a listagem em [http://localhost:8080/ideias](http://localhost:8080/ideias). Para encerrar, use `Ctrl + C`. Não é necessário recriar o banco ao iniciar novamente.

### Verificações realizadas

Os testes manuais confirmaram cadastro com `201`, listagem e consulta existente com `200`, consulta inexistente com `404` e rejeição dos quatro casos de título inválido com `400`. Os testes inválidos não criaram registros, e a ideia cadastrada permaneceu disponível após reiniciar a aplicação.

Essas verificações foram manuais; não foi criada uma suíte de testes automatizados dos endpoints.

### Aprendizados

Organização dos pacotes `model`, `dto`, `repository` e `controller`; injeção de dependências pelo construtor; mapeamento de rotas; validação de requisições; respostas HTTP; persistência com JPA e PostgreSQL; e configuração de Java 21 por sessão para manter Java 11 como padrão para o trabalho.

## Semana 04 — Empréstimos de uma Biblioteca

Um exercício de análise de dados em SQL. A tabela `emprestimo` reúne 12 empréstimos fictícios, registrados de 2 a 7 de novembro de 2026. Cada linha contém um identificador gerado pelo PostgreSQL, a categoria, a data do empréstimo e a indicação de devolução.

### Resultados

| Categoria | Total de empréstimos | Em aberto |
| --- | ---: | ---: |
| Tecnologia | 5 | 3 |
| Literatura | 4 | 2 |
| História | 3 | 1 |
| **Total** | **12** | **6** |

Metade dos empréstimos está em aberto. Tecnologia lidera nas duas contagens. A base não registra o prazo de devolução, então os registros em aberto não permitem identificar atrasos. Para medir a duração dos empréstimos encerrados, seria necessário registrar a data da devolução.

### Como executar

Conecte-se a um banco PostgreSQL local para o exercício. Com a tabela ainda por criar, execute os scripts na ordem abaixo.

| Ordem | Script | O que faz |
| ---: | --- | --- |
| 1 | [estrutura.sql](04-analise-de-dados-iniciante/estrutura.sql) | Cria a tabela com chave primária, campos obrigatórios e indicador booleano de devolução |
| 2 | [dados.sql](04-analise-de-dados-iniciante/dados.sql) | Insere os 12 registros fictícios |
| 3 | [consultas.sql](04-analise-de-dados-iniciante/consultas.sql) | Lista os empréstimos por data e ID e calcula as contagens gerais e por categoria |

Execute a carga uma vez para evitar registros duplicados. As consultas podem ser executadas novamente sobre a mesma carga.

### Aprendizados

Criação de tabela e inserção de dados no PostgreSQL. Uso de `ORDER BY` para ordenar, `WHERE` para filtrar e `COUNT(*)` com `GROUP BY` para comparar categorias. A soma das categorias foi comparada com as contagens gerais.

## Semana 05 — Jogo de Adivinhação

Um jogo no navegador em que a pessoa tenta descobrir um número inteiro sorteado entre 1 e 100. Cada partida permite até 10 palpites válidos.

### Funcionalidades

- Sorteio de um número secreto no início de cada partida.
- Dicas indicando se o número secreto é maior ou menor que o palpite.
- Contador de tentativas atualizado a cada palpite válido.
- Rejeição de entradas vazias, decimais ou fora do intervalo, sem consumir tentativa.
- Vitória ao acertar, inclusive na décima tentativa.
- Derrota após o décimo erro, com revelação do número secreto.
- Bloqueio dos controles ao encerrar a partida.
- Botão para reiniciar com novo sorteio e restaurar as tentativas.
- Recorde de menor quantidade de tentativas em uma vitória, salvo no localStorage.

### Como executar

Abra a pasta `05-jogo-adivinhacao` no VS Code e execute o `index.html` com um servidor local, como o Live Server. Acesse o endereço indicado, digite um inteiro entre 1 e 100 e clique em **Enviar palpite**.

O jogo executa no navegador e não exige backend ou banco de dados. O recorde fica salvo no navegador utilizado, associado ao endereço e à porta da aplicação. Limpar os dados do site pode apagar esse recorde.

### Verificações realizadas

Durante a revisão interativa, foram relatados testes manuais de validação, dicas, contagem de tentativas, vitória, derrota, acerto na última tentativa e reinício. Também foram confirmados os testes de atualização do recorde e sua preservação após recarregar a página.

Não há suíte de testes automatizados. Os avisos de entrada inválida aparecem no console; as dicas e os resultados aparecem na página. O CSS foi acrescentado ao projeto e sua apresentação visual ainda precisa de conferência no navegador.

### Aprendizados

Eventos de clique, funções, condicionais, conversão de texto para número, manipulação do DOM com `textContent`, bloqueio de controles com `disabled`, sorteio com `Math.random()` e `Math.floor()` e armazenamento local com `getItem()` e `setItem()`.

A implementação foi orientada por etapas. Entre os pontos trabalhados estão a diferença entre uma variável numérica e um elemento HTML, a validação antes de consumir uma tentativa e a prioridade da verificação de acerto para permitir vitória na última jogada.

Mais detalhes estão no [README do desafio](05-jogo-adivinhacao/README.md).

## Semana 06 — Checklist de Manutenção do Computador

Uma API local para cadastrar tarefas de manutenção do computador, consultar a lista e marcar tarefas como concluídas. Cada tarefa possui um ID gerado pelo banco, uma descrição e um indicador de conclusão, inicialmente `false`.

### Funcionalidades

- Cadastro com descrição obrigatória de 1 a 100 caracteres, após remover espaços das extremidades.
- Rejeição de descrição ausente, nula, vazia, composta apenas por espaços ou acima do limite.
- Listagem em ordem crescente de ID.
- Conclusão de tarefas, mantendo o estado concluído quando a operação é repetida.
- Resposta `404` para tentativa de concluir uma tarefa inexistente.
- Persistência dos registros e do estado de conclusão após reiniciar a aplicação.

### Endpoints

| Método | Caminho | Resultado |
| --- | --- | --- |
| POST | `/tarefas` | `201` com a tarefa cadastrada; `400` para descrição inválida |
| GET | `/tarefas` | `200` com a lista ordenada por ID |
| PATCH | `/tarefas/{id}/concluir` | `200` com a tarefa concluída; `404` quando não encontrada |

O cadastro recebe apenas a descrição:

```json
{
  "descricao": "Limpar teclado"
}
```

A rota de conclusão recebe o ID na URL e não exige corpo na requisição.

### Como executar no Windows

Com JDK 21 e PostgreSQL instalados, crie o banco `checklist_manutencao` pelo pgAdmin. Configure a conexão em `application.properties`, usando `${DB_PASSWORD}` para a senha. As instruções completas estão no [README do desafio](06-checklist-manutencao/README.md).

No PowerShell, a partir da raiz do repositório:

```powershell
cd 06-checklist-manutencao

# Ajuste o caminho conforme sua instalação do JDK 21.
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21.0.12'
$env:Path = "$env:JAVA_HOME\bin;$env:Path"

# Compatível com PowerShell 5.1; não exibe a senha digitada.
$senhaBanco = Read-Host 'Senha do PostgreSQL' -AsSecureString
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new('', $senhaBanco).Password
Remove-Variable senhaBanco

.\mvnw.cmd -v
.\mvnw.cmd spring-boot:run
```

Confira se o Maven usa Java 21. As variáveis são definidas apenas para a sessão atual e precisam ser configuradas novamente em um terminal novo. Após a mensagem `Started Application`, a API fica disponível em `http://localhost:8080/tarefas`. Mantenha esse terminal aberto e use outro para enviar requisições pelo PowerShell. Para encerrar a aplicação, pressione `Ctrl + C`.

### Verificações realizadas

Foram enviados resultados de testes manuais pelo PowerShell: cadastro válido com `201`; rejeição de descrição ausente, nula, somente espaços ou com 101 caracteres com `400`; aceitação de 100 caracteres, inclusive com espaços externos removidos; listagem com `200` e IDs ordenados; conclusão e repetição da conclusão com `200`; e ID inexistente com `404`.

Após reiniciar a aplicação, a consulta confirmou que a tarefa cadastrada continuava concluída. As entradas rejeitadas não apareceram na listagem. O retorno de lista vazia foi conferido pela leitura do código, sem execução desse cenário em banco vazio. Não foi demonstrada uma suíte automatizada dos endpoints.

### Aprendizados

Organização em `controller`, `service`, `repository`, `model` e `dto`; injeção por construtor; uso de records como DTOs; normalização da descrição no construtor compacto; validação com `@Valid`, `@NotBlank` e `@Size`; e atualização de registros persistidos com JPA.

A implementação foi orientada por etapas. A maior dificuldade relatada foi identificar entidades e atributos em um novo problema. Em um exercício de modelagem de convidados de churrasco, foi identificada a entidade `Pessoa`, com atributos `nome`, `telefone` e `comparecimento`. As responsabilidades das camadas e a função dos DTOs continuam sendo reforçadas.

Também foi diagnosticado o erro `release version 21 not supported`: o Maven usava Java 11 por causa de `JAVA_HOME`, embora `javac` apontasse para Java 21. A seleção do JDK 21 por sessão permitiu iniciar a aplicação preservando a configuração de outros projetos.

## Semana 07 — Auditoria de Cadastro de Participantes

Um programa local que verifica a qualidade de um cadastro fictício de participantes de uma oficina. O arquivo original é preservado, e os registros são separados em duas listas: válidos e para revisão.

### Tratamentos e regras

- Remoção de espaços externos e conversão de textos vazios em valores ausentes.
- Padronização de e-mails em minúsculas e cidades em maiúsculas.
- Remoção de IDs duplicados, mantendo a primeira ocorrência.
- Preenchimento de cidades ausentes com `NÃO INFORMADA`, sem invalidar o cadastro.
- Exigência de nome e e-mail preenchidos.
- Verificação simplificada de e-mail: um único `@`, com texto sem espaços dos dois lados.
- Exportação de `validos.csv` e `revisar.csv`, sem coluna de índice.

### Resultados com a base fictícia

| Indicador | Resultado |
| --- | ---: |
| Linhas originais | 10 |
| Duplicatas removidas | 1 |
| Registros únicos | 9 |
| Cadastros válidos | 6 |
| Cadastros para revisão | 3 |
| Percentual de válidos sobre os registros únicos | 66,67% |

Os registros para revisão têm nome ausente (ID 4), e-mail ausente (ID 5) ou e-mail sem `@` (ID 6). Um campo preenchido não garante que seu conteúdo atenda às regras. A validação de formato não comprova a existência da caixa de e-mail, e os resultados descrevem somente esta pequena base fictícia.

### Como executar no Windows

Com Python instalado, abra o PowerShell na raiz do repositório:

```powershell
cd 07-auditoria-cadastro
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install pandas
.\.venv\Scripts\python.exe auditar_revisado.py
```

Na execução cotidiana, basta usar o último comando dentro da pasta do desafio. O script procura `participantes.csv` nessa pasta e substitui os arquivos `validos.csv` e `revisar.csv` a cada execução.

### Versões do script

- `auditar.py`: versão construída durante o estudo, com mensagens de diagnóstico e etapas repetidas.
- `auditar_revisado.py`: versão organizada recomendada para execução, sem as repetições e com proteção contra divisão por zero no cálculo do percentual.

As duas versões são mantidas para registrar a evolução do exercício. Ambas usam o mesmo arquivo de entrada e os mesmos nomes de saída.

### Verificações realizadas

A saída enviada da versão revisada confirmou as métricas da tabela. Nas execuções relatadas, 6 válidos + 3 para revisão totalizaram os 9 registros únicos; as métricas se mantiveram após nova execução; e o arquivo original permaneceu com 10 linhas. Os CSVs foram conferidos manualmente, com 6 e 3 participantes, respectivamente. Não foi criada uma suíte de testes automatizados.

### Aprendizados

Leitura e escrita de CSV com pandas, cópias de DataFrames, tratamento de valores ausentes, métodos de texto, deduplicação por identificador, filtros booleanos com `&` e `~`, validação simplificada com expressão regular e cálculo de percentuais com uma base de comparação definida.

A implementação foi orientada por etapas. A investigação do e-mail da Ana reforçou a importância de salvar e executar a versão correta do arquivo. Também foi trabalhada a diferença entre dado ausente e dado preenchido com formato inválido.

Mais detalhes estão no [README do desafio](07-auditoria-cadastro/README.md).

## Semana 08 — Contador de Palavras

Uma página local para analisar textos e apresentar a quantidade de palavras, caracteres com e sem espaços e o tempo estimado de leitura.

### Funcionalidades e regras

- Análise acionada pelo botão **Analisar**, com atualização dos resultados na página.
- Palavras separadas por um ou mais espaços, tabulações ou quebras de linha; entradas vazias ou somente com espaços resultam em zero palavras.
- Contagem de caracteres do texto original, incluindo espaços, tabulações e quebras de linha.
- Contagem sem os caracteres em branco reconhecidos por `\s`.
- Estimativa de leitura a 200 palavras por minuto, arredondada para cima; texto vazio resulta em zero minutos.
- Botão **Limpar** para apagar o texto, zerar os resultados e devolver o foco ao campo.
- Tema escuro, largura adaptável e destaque de foco para navegação pelo teclado.

### Como executar

Abra `08-contador-palavras/index.html` no navegador ou use o Live Server do VS Code. Digite ou cole o texto e clique em **Analisar**. Não há dependências para instalar, backend ou API externa.

### Verificações realizadas

Os testes manuais enviados confirmaram `Olá mundo` com 2 palavras, 9 caracteres com espaço, 8 sem espaço e 1 minuto. Foram conferidos espaços repetidos, quebras de linha e entradas vazias. O limite de leitura foi testado com 200 palavras (1 minuto) e 201 palavras (2 minutos).

O retorno do foco após **Limpar** e a navegação com Tab foram confirmados pelo usuário. Uma captura em janela estreita mostrou título, campo e botões ajustados, sem rolagem horizontal visível; os resultados estavam abaixo da área capturada. Não há suíte de testes automatizados.

### Aprendizados e limitações

Seleção de elementos com `querySelector`, leitura com `value`, atualização com `textContent`, eventos com `addEventListener`, tratamento de strings com `trim()`, `replace()` e `split()` e arredondamento com `Math.ceil()`.

A implementação foi orientada por etapas. O erro ao acessar a variável `texto` fora da função do clique permitiu trabalhar o conceito de escopo, que foi explicado corretamente pelo usuário após a correção.

A contagem usa `String.length`, que mede unidades de código UTF-16: alguns emojis e caracteres combinados podem ocupar mais de uma unidade. A separação de palavras é baseada em espaços em branco, e o tempo de leitura é uma estimativa. O texto não é persistido. O ranking das cinco palavras mais frequentes da proposta original ficou fora do escopo adaptado.

Mais detalhes estão no [README do desafio](08-contador-palavras/README.md).

## Organização do repositório

```text
Desafio_Full_Stack_Semanal/
├── README.md
├── 01-gerador-qrcode/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── 02-analise-despesas/
│   ├── README.md
│   ├── analise.py
│   ├── despesas.csv
│   └── gastos_por_categoria.png
├── 03-caixa-de-ideias/
│   ├── README.md
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   ├── .mvn/
│   └── src/
├── 04-analise-de-dados-iniciante/
│   ├── README.md
│   ├── estrutura.sql
│   ├── dados.sql
│   └── consultas.sql
├── 05-jogo-adivinhacao/
│   ├── README.md
│   ├── index.html
│   ├── style.css
│   └── script.js
├── 06-checklist-manutencao/
│   ├── README.md
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   ├── .mvn/
│   └── src/
├── 07-auditoria-cadastro/
│   ├── README.md
│   ├── auditar.py
│   ├── auditar_revisado.py
│   ├── participantes.csv
│   ├── validos.csv
│   └── revisar.csv
└── 08-contador-palavras/
    ├── README.md
    ├── index.html
    ├── style.css
    └── script.js
```

## Continuidade

As próximas semanas podem ser adicionadas em novas pastas numeradas. A proposta é manter os projetos anteriores disponíveis e atualizar a tabela de entregas com os novos aprendizados.

