# Desafio Full Stack Semanal

Repositório da minha jornada de aprendizado em desenvolvimento web, Java e dados, com pequenos projetos práticos, testes e documentação dos conhecimentos adquiridos.

Cada desafio parte de um problema e registra a solução construída, as funcionalidades, a execução e os aprendizados. O desenvolvimento é acompanhado por orientação e revisão por etapas.

## Navegação

- [Trilhas de aprendizado](#trilhas-de-aprendizado)
- [Como funciona o programa](#como-funciona-o-programa)
- [Como executar os projetos](#como-executar-os-projetos)
- [Projetos desenvolvidos](#projetos-desenvolvidos)
- [Organização do repositório](#organização-do-repositório)
- [Continuidade](#continuidade)

## Trilhas de aprendizado

**Full Stack** envolve a interface utilizada pelas pessoas, o processamento no servidor e a integração com dados e serviços. Neste programa, os projetos exercitam partes desse caminho e alternam entre três trilhas:

| Trilha | Foco | Desafios registrados |
| --- | --- | --- |
| A — Desenvolvimento Full Stack | Fundamentos de HTML, CSS e JavaScript, interface, eventos e lógica no navegador | 01, 05, 08 e 11 |
| B — Java, Spring Boot e PostgreSQL | APIs REST, organização em camadas, validação e persistência | 03, 06 e 09 |
| C — Dados | Progressão de Análise para Ciência e Engenharia de Dados; os projetos atuais praticam análise, SQL, pandas e qualidade de dados | 02, 04, 07 e 10 |

O catálogo abaixo reúne onze desafios, com funcionalidades, instruções de execução, resultados e aprendizados registrados em cada seção.

## Como funciona o programa

- Um novo desafio por semana, com estudo dos conceitos e implementação conforme a disponibilidade.
- Escopos pequenos para consolidar os fundamentos e respeitar a rotina profissional e os demais estudos.
- Tentativas próprias, orientação incremental e revisão do código e dos resultados.
- Registro das funcionalidades, verificações e aprendizados em um README por projeto, quando disponível.
- Dificuldade ajustada à compreensão e à autonomia demonstradas durante a prática.

**Semanal** indica a frequência das propostas. O desenvolvimento pode continuar nas semanas seguintes, sem obrigação de concluir no domingo. A numeração das semanas identifica a sequência dos desafios.

## Como executar os projetos

Escolha um projeto na tabela e siga seu README ou a seção correspondente neste arquivo. As instruções de execução partem da raiz deste repositório, salvo indicação diferente.

| Tipo de projeto | Preparação |
| --- | --- |
| Páginas HTML, CSS e JavaScript | Navegador; servidor local quando indicado |
| Scripts Python | Python e bibliotecas instaladas em ambiente virtual |
| Jupyter Notebooks | VS Code com as extensões Python e Jupyter; ambiente virtual com pandas e ipykernel |
| Exercício SQL | PostgreSQL local e execução dos scripts na ordem documentada |
| APIs Java | JDK 21, PostgreSQL, banco criado e variáveis de ambiente configuradas |

As APIs usam a porta 8080 por padrão: execute uma delas por vez ou configure portas diferentes. Nos projetos Java, confira também a versão exibida pelo Maven Wrapper, pois ela pode diferir da versão do comando `java`.

Os exemplos de terminal foram preparados para Windows e PowerShell. Cada projeto informa seus requisitos específicos, inclusive acesso à internet quando necessário.

## Projetos desenvolvidos

| Desafio | Projeto | Tecnologias | Entrega |
| --- | --- | --- | --- |
| 01 | [Gerador de QR Code](#semana-01--gerador-de-qr-code) | HTML, CSS, JavaScript e QRCode.js | Página para gerar códigos a partir de texto ou URL e baixar a imagem em PNG |
| 02 | [Analisador de Despesas](02-analise-despesas/README.md) | Python, pandas e matplotlib | Leitura e limpeza de CSV, cálculo de indicadores e gráfico por categoria |
| 03 | [Caixa de Ideias](03-caixa-de-ideias/README.md) | Java 21, Spring Boot, Spring Data JPA, Jakarta Validation e PostgreSQL | API REST para cadastrar, listar e consultar ideias, com validação e persistência |
| 04 | [Empréstimos de uma Biblioteca](#semana-04--empréstimos-de-uma-biblioteca) | SQL e PostgreSQL | Contagens de empréstimos totais e em aberto por categoria |
| 05 | [Jogo de Adivinhação](05-jogo-adivinhacao/README.md) | HTML, CSS, JavaScript e localStorage | Jogo com 10 tentativas, dicas, reinício e recorde persistente |
| 06 | [Checklist de Manutenção](06-checklist-manutencao/README.md) | Java 21, Spring Boot, Spring Data JPA, Jakarta Validation e PostgreSQL | API para cadastrar, listar e concluir tarefas, com validação e persistência |
| 07 | [Auditoria de Cadastro](07-auditoria-cadastro/README.md) | Python e pandas | Limpeza e validação de cadastros, métricas de qualidade e exportação de válidos e registros para revisão |
| 08 | [Contador de Palavras](08-contador-palavras/README.md) | HTML, CSS e JavaScript | Contagem de palavras e caracteres, estimativa de leitura e limpeza do campo com restauração do foco |
| 09 | [Registro de Sessões de Estudo](09-registro-estudos/registro-estudos/README.md) | Java 21, Spring Boot, Spring Data JPA, Jakarta Validation e PostgreSQL | API para cadastrar e listar sessões, com validação, persistência e resumo da quantidade e dos minutos estudados |
| 10 | [Relatório de Vendas](10-relatorio-vendas/README.md) | Python, pandas e Jupyter Notebook | Cruzamento de vendas e catálogo, separação de pendências, receita conhecida e resumo por produto em CSV |
| 11 | [Conversor de Temperatura](11-conversor-temperatura/README.md) | HTML, CSS e JavaScript | Conversão entre Celsius, Fahrenheit e Kelvin, validação do zero absoluto e atualização automática |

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

## Semana 09 — Registro de Sessões de Estudo

Uma API local para cadastrar sessões de estudo, consultar a lista e obter a quantidade de sessões e o total de minutos estudados. Cada registro possui um ID gerado pelo banco, um assunto e uma quantidade de minutos.

### Funcionalidades e regras

- Cadastro com assunto obrigatório de 1 a 80 caracteres, após remover espaços das pontas com `trim()`.
- Rejeição de assunto ausente, nulo, vazio, somente com espaços ou acima do limite.
- Minutos obrigatórios, representados por `Integer`, entre 1 e 480.
- Listagem em ordem crescente de ID, com retorno de lista vazia quando não há registros.
- Resumo de todas as sessões, com quantidade e soma dos minutos calculadas no Service.
- Persistência dos registros no PostgreSQL após reiniciar a aplicação.

### Endpoints

| Método | Caminho | Resultado |
| --- | --- | --- |
| POST | `/sessoes` | `201` com o registro cadastrado; `400` para as entradas inválidas testadas |
| GET | `/sessoes` | `200` com a lista ordenada por ID; `[]` quando vazia |
| GET | `/sessoes/resumo` | `200` com `quantidadeSessoes` e `totalMinutos` |

Exemplo de corpo para cadastro:

```json
{
  "assunto": "Java",
  "minutos": 30
}
```

### Como executar no Windows

Com JDK 21 e PostgreSQL disponíveis, crie o banco `registro_estudos` caso ainda não exista. Configure a conexão em `application.properties`, utilizando `${DB_PASSWORD}` para obter a senha. Os detalhes estão no [README do desafio](09-registro-estudos/registro-estudos/README.md).

O projeto Maven está dentro de uma pasta adicional `registro-estudos`. No PowerShell, a partir da raiz do repositório:

```powershell
cd 09-registro-estudos/registro-estudos

# Ajuste o caminho conforme sua instalação do JDK 21.
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21.0.12'

# Compatível com PowerShell 5.1; não exibe a senha digitada.
$senhaBanco = Read-Host 'Senha do PostgreSQL' -AsSecureString
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new('', $senhaBanco).Password
Remove-Variable senhaBanco

.\mvnw.cmd -v
.\mvnw.cmd spring-boot:run
```

Confira se o Maven está usando Java 21. O ajuste de `JAVA_HOME` e a senha valem para o terminal atual e precisam ser definidos novamente em um terminal novo. Após a mensagem `Started RegistroEstudosApplication`, a API estará disponível em `http://localhost:8080/sessoes`. Use outro terminal para os testes e `Ctrl + C` para encerrar a aplicação.

### Verificações realizadas

Os resultados enviados dos testes manuais pelo PowerShell confirmaram listagem inicial com `200` e `[]`; cadastro válido com `201` e ID gerado; rejeição de assunto vazio, ausente, nulo, somente com espaços ou com 81 caracteres; e rejeição de minutos ausentes, nulos, negativos, iguais a zero ou acima de 480, com `400`.

Também foram aceitos assunto com 80 caracteres e os limites de 1 e 480 minutos. O teste com 80 caracteres mais espaços externos retornou assunto com tamanho 80, confirmando a normalização antes da validação. As três primeiras entradas rejeitadas não criaram registros na listagem.

| Conferência | Resultado enviado |
| --- | --- |
| Sessão Java, 30 minutos | Resumo com 1 sessão e 30 minutos |
| Inclusão de SQL, 45 minutos | Resumo com 2 sessões e 75 minutos |
| Reinício da aplicação | Java/30 e SQL/45 preservados e ordenados por ID; resumo mantido em 2/75 |
| Inclusão dos testes válidos de 1 e 480 minutos | Resumo final com 4 sessões e 556 minutos |

O código foi revisado por leitura, e os testes HTTP foram executados pelo autor e compartilhados durante a orientação. O resumo em banco vazio foi conferido na lógica e explicado pelo autor, mas não testado por HTTP nessa condição. Não foi demonstrada a execução de uma suíte de testes automatizados da aplicação.

### Aprendizados e limitações

Entidades e atributos, getters e setters, records como DTOs, validação com Jakarta Validation e `@Valid`, construtor compacto com proteção contra `null`, injeção por construtor, ordenação com `Sort`, conversão de entidades em respostas e soma acumulada com `for`.

O autor distinguiu o Request, que recebe os dados, do Response, que devolve o resultado, e identificou o Service como responsável pelo cálculo do resumo neste projeto. A maior dificuldade relatada foi montar os métodos; a criação da entidade foi apontada como a parte que conseguiria repetir com menos ajuda. A implementação foi orientada por etapas, mantendo o nível iniciante.

O resumo carrega as sessões em memória para realizar a soma, adequado ao pequeno volume do exercício. O limite do assunto usa o comprimento de strings do Java, que pode diferir da quantidade de símbolos visuais em textos com emojis ou caracteres combinados.

Mais detalhes estão no [README do desafio](09-registro-estudos/registro-estudos/README.md).

## Semana 10 — Relatório de Vendas com Catálogo de Produtos

Uma análise local em Jupyter Notebook que cruza registros de vendas com um catálogo de produtos. O objetivo é identificar vendas sem correspondência e calcular a receita conhecida por produto, preservando os arquivos originais.

### Etapas e regras

- Leitura de `produtos.csv` e `vendas.csv` em DataFrames separados.
- Cruzamento por `produto_id` com `merge()` e `how="left"`, mantendo as vendas sem correspondência.
- Validação `many_to_one`: várias vendas podem se referir a um produto, mas seu código deve ser único no catálogo.
- Separação dos registros em vendas válidas e vendas para revisão, usando máscaras booleanas e cópias independentes.
- Cálculo da receita de cada venda válida pela multiplicação de quantidade e preço em centavos inteiros.
- Agrupamento por código e nome do produto, somando unidades e receita.
- Exportação de `revisar.csv` e `resumo_produtos.csv` em UTF-8, sem coluna de índice.

Neste catálogo, todos os produtos cadastrados têm nome preenchido. A ausência desse campo após o cruzamento é usada para identificar vendas sem correspondência. Os registros pendentes ficam fora do cálculo da receita conhecida, sem preencher seu preço com zero.

### Resultados com os CSVs incluídos

Dos seis registros de venda, cinco possuem produto correspondente e um precisa de revisão. As vendas válidas somam dez unidades e R$ 140,00 de receita conhecida.

| Produto | Unidades vendidas | Receita conhecida |
| --- | ---: | ---: |
| Caderno | 3 | R$ 45,00 |
| Caneta | 6 | R$ 15,00 |
| Mochila | 1 | R$ 80,00 |
| **Total** | **10** | **R$ 140,00** |

A Mochila gerou a maior receita, mesmo com apenas uma unidade vendida. A Caneta liderou em quantidade, com seis unidades. A Borracha está no catálogo, mas não possui vendas e não aparece no resumo.

A venda de código `6`, referente ao produto `99`, permanece em `revisar.csv`, com quantidade `1` e nome e preço ausentes. Por isso, R$ 140,00 representa somente a receita conhecida, não o total completo das seis vendas. Os dados são fictícios, os preços são considerados constantes e não há custos, descontos ou devoluções; o resultado não representa lucro.

### Como executar no Windows

O ambiente usado foi Python 3.14.4 com pandas 3.1.2. No PowerShell, a partir da raiz do repositório, prepare um ambiente novo com:

```powershell
cd 10-relatorio-vendas
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install pandas ipykernel
```

Se o ambiente já estiver preparado, reutilize-o. No VS Code, com as extensões **Python** e **Jupyter** da Microsoft instaladas, abra `analise.ipynb` e selecione o kernel da `.venv` deste desafio. Execute as células de cima para baixo ou use **Reiniciar Kernel e Executar Tudo / Restart Kernel and Run All** para reproduzir a análise desde o início.

Os CSVs precisam estar na pasta de execução do notebook. As tabelas aparecem abaixo das células; uma nova execução atualiza os arquivos de saída. Salve o notebook com `Ctrl + S` para registrar o código e os resultados.

### Verificações realizadas

Foram confirmadas as seis vendas preservadas após o cruzamento, a separação de cinco válidas e uma para revisão e as mensagens `Conferência: True`, `Receita confere: True` e `Unidades conferem: True`.

O resumo exportado foi relido e comparado ao DataFrame, com `Arquivo confere: True`. O autor confirmou o reinício do kernel e a execução completa sem erros. Os CSVs salvos e o código do notebook foram revisados por leitura; o agente não executou o notebook de forma independente. Não foi criada uma suíte separada de testes automatizados.

### Aprendizados

Combinação de tabelas por uma chave comum, preservação de dados sem correspondência, tratamento de valores ausentes, máscaras com `isna()` e `~`, uso de `.copy()`, cálculos por coluna, agrupamento com `groupby()` e `agg()` e conferência de arquivos exportados.

A implementação e a interpretação foram orientadas por etapas. O uso do notebook facilitou a visualização das tabelas; o erro `NameError` de `resumo_produtos` permitiu trabalhar a ordem de execução e a diferença entre código salvo e variáveis presentes na memória do kernel. A análise também reforçou a distinção entre quantidade de vendas, unidades vendidas e receita conhecida.

Mais detalhes estão no [README do desafio](10-relatorio-vendas/README.md).

## Semana 11 — Conversor de Temperatura

Uma página local que converte entre Celsius, Fahrenheit e Kelvin, com seleção de origem e destino e atualização automática.

### Funcionalidades e regras

- Entrada numérica com aceitação de zero, decimais e negativos válidos.
- Validação do zero absoluto: -273.15 °C, -459.67 °F ou 0 K, conforme a origem.
- Uso de Celsius como unidade intermediária e preservação do valor original quando as unidades são iguais.
- Atualização por `input` no campo e `change` nos dois menus.
- Apresentação final com `toFixed(2)` e símbolo da unidade.
- Botão Limpar que apaga campo e mensagem, devolve o foco e mantém as unidades.

### Como executar

Abra `11-conversor-temperatura/index.html` no navegador ou use um servidor local do VS Code. Não há dependências para instalar, backend ou chamadas a API externa.

### Verificações realizadas

O autor confirmou os testes manuais de conversão, incluindo 0 °C → 32.00 °F, 100 °C → 212.00 °F, -40 °C → -40.00 °F, 0 °C → 273.15 K, 32 °F → 273.15 K e 273.15 K → 32.00 °F. Também confirmou unidades iguais, os limites do zero absoluto e os valores imediatamente inferiores, a troca de unidades, campo vazio e Limpar.

Os arquivos HTML, CSS e JavaScript foram revisados por leitura nesta entrega de documentação. Não houve execução independente da interface completa no navegador. O HTML ainda mostra `0` antes da primeira interação; o JavaScript contém uma condição duplicada de unidades iguais, redundante. Esses detalhes estão registrados no README individual e não foram alterados nesta entrega.

### Aprendizados

Funções, condicionais, referências ao DOM, `valueAsNumber`, `Number.isFinite()`, eventos, `textContent`, `focus()`, formatação e escopo de variáveis. A ausência inicial do evento `input` foi identificada e corrigida durante o estudo.

A maior dificuldade relatada foi decidir onde declarar as variáveis. Após explicações e código comentado, o autor explicou a necessidade de ler o valor dentro da função a cada atualização e reconheceu que uma variável declarada com `let` ou `const` dentro de um `if` fica limitada àquele bloco. As três reflexões foram elaboradas com orientação; esse conhecimento ainda precisa de prática para ganhar autonomia.

Mais detalhes e as três reflexões estão no [README do desafio](11-conversor-temperatura/README.md).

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
├── 08-contador-palavras/
│   ├── README.md
│   ├── index.html
│   ├── style.css
│   └── script.js
├── 09-registro-estudos/
│   └── registro-estudos/
│       ├── README.md
│       ├── pom.xml
│       ├── mvnw
│       ├── mvnw.cmd
│       ├── .mvn/
│       └── src/
├── 10-relatorio-vendas/
│   ├── README.md
│   ├── analise.ipynb
│   ├── produtos.csv
│   ├── vendas.csv
│   ├── revisar.csv
│   └── resumo_produtos.csv
└── 11-conversor-temperatura/
    ├── README.md
    ├── index.html
    ├── style.css
    └── script.js
```

## Continuidade

As próximas semanas podem ser adicionadas em novas pastas numeradas. A proposta é manter os projetos anteriores disponíveis e atualizar a tabela de entregas com os novos aprendizados.