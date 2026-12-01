# Checklist de manutenção do computador

Desafio 06 do programa Desafio Full Stack Semanal — trilha Java, Spring Boot e PostgreSQL.

API local para cadastrar tarefas de manutenção, consultar a lista e marcar tarefas como concluídas. Projeto iniciante desenvolvido com orientação incremental, revisão de código e testes manuais executados pelo autor no PowerShell.

## Tecnologias

- Java 21 e Spring Boot 4.2.0.
- Maven Wrapper.
- Spring Web MVC, Spring Data JPA e Jakarta Validation.
- PostgreSQL local.
- VS Code e PowerShell 5.1.

## Funcionalidades

- Cadastrar tarefa com ID gerado pelo banco e estado inicial não concluído.
- Remover espaços das extremidades da descrição antes da validação.
- Rejeitar descrição ausente, nula, vazia, composta somente por espaços ou com mais de 100 caracteres após a normalização.
- Listar tarefas em ordem crescente de ID.
- Marcar uma tarefa como concluída; repetir a operação mantém esse estado.
- Retornar 404 quando a tarefa a concluir não existe.
- Manter os registros e o estado de conclusão após reiniciar a aplicação.

## Organização

```text
src/main/java/com/desafios/checklist/
├── Application.java
├── controller/
│   └── TarefaController.java
├── service/
│   └── TarefaService.java
├── repository/
│   └── TarefaRepository.java
├── model/
│   └── Tarefa.java
└── dto/
    ├── TarefaRequest.java
    └── TarefaResponse.java
```

- **Controller:** recebe requisições HTTP, aciona a validação do cadastro e devolve respostas.
- **Service:** coordena as operações, usa o repository e transforma entidades em DTOs de resposta.
- **Repository:** fornece acesso às entidades no banco por meio do Spring Data JPA.
- **Entidade:** representa a tarefa persistida, com `id`, `descricao` e `concluida`.
- **DTOs:** representam os dados de entrada e saída da API; não fazem a conexão com o banco.

Fluxo: `Controller → Service → Repository → PostgreSQL`.

## Como executar no Windows

### 1. Preparar o banco

Com o PostgreSQL em execução, crie pelo pgAdmin um banco chamado `checklist_manutencao`.

### 2. Configurar a aplicação

Em `src/main/resources/application.properties`:

```properties
spring.application.name=checklist-manutencao
spring.datasource.url=jdbc:postgresql://localhost:5432/checklist_manutencao
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Ajuste usuário e porta para seu ambiente. O Hibernate cria ou atualiza as tabelas a partir das entidades neste projeto de estudo.

### 3. Conferir o Java

Na pasta que contém `pom.xml` e `mvnw.cmd`, execute:

```powershell
.\mvnw.cmd -v
```

O Maven deve usar JDK 21. Caso `JAVA_HOME` aponte para outro JDK, ajuste no terminal, usando o caminho real da sua instalação:

```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21.0.12"
$env:Path = "$env:JAVA_HOME\bin;$env:Path"
.\mvnw.cmd -v
```

Essas alterações valem apenas para o terminal atual. Durante o desenvolvimento, o Maven usava Java 11 por causa de `JAVA_HOME`, embora `javac` apontasse para Java 21; corrigir a variável resolveu o erro `release version 21 not supported`.

### 4. Informar a senha e iniciar

Comandos compatíveis com PowerShell 5.1:

```powershell
$senhaBanco = Read-Host "Senha do PostgreSQL" -AsSecureString
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new("", $senhaBanco).Password
Remove-Variable senhaBanco

.\mvnw.cmd spring-boot:run
```

A senha é fornecida pela variável de ambiente, sem ser gravada no arquivo de configuração. Mantenha o terminal aberto enquanto usa a API em `http://localhost:8080`. Para parar, pressione `Ctrl+C`. Em um terminal novo, configure novamente as variáveis necessárias.

## Rotas

| Método e caminho | Entrada | Sucesso | Erros previstos |
|---|---|---|---|
| `POST /tarefas` | JSON com `descricao` obrigatória | 201 e tarefa criada | 400 para descrição inválida |
| `GET /tarefas` | Sem corpo | 200 e lista ordenada por ID | — |
| `PATCH /tarefas/{id}/concluir` | ID na URL, sem corpo | 200 e tarefa concluída | 404 para ID inexistente |

O cadastro recebe somente a descrição. O banco gera o ID e a aplicação define `concluida` como `false`.

Exemplo de entrada:

```json
{"descricao":"Limpar teclado"}
```

Exemplo de resposta de cadastro; o ID depende dos registros existentes:

```json
{"id":1,"descricao":"Limpar teclado","concluida":false}
```

## Exemplos pelo PowerShell

Use um segundo terminal, mantendo a aplicação em execução no primeiro.

### Cadastrar

```powershell
$body = @{ descricao = "Limpar teclado" } | ConvertTo-Json
$resposta = Invoke-WebRequest `
    -Uri "http://localhost:8080/tarefas" `
    -Method Post `
    -ContentType "application/json; charset=utf-8" `
    -Body $body `
    -UseBasicParsing
$resposta.StatusCode
$resposta.Content
```

### Listar

```powershell
Invoke-RestMethod -Uri "http://localhost:8080/tarefas" -Method Get
```

### Concluir

Substitua `1` pelo ID de uma tarefa existente:

```powershell
Invoke-RestMethod -Uri "http://localhost:8080/tarefas/1/concluir" -Method Patch
```

## Verificações realizadas

Testes manuais executados pelo autor e registrados por status e resultados enviados durante a orientação:

| Caso | Resultado observado |
|---|---|
| Cadastro de `Limpar teclado` | 201, ID gerado e `concluida: false` |
| Descrição composta somente por espaços | 400 |
| Descrição com 101 caracteres | 400 |
| Descrição com 100 caracteres | 201 e tamanho retornado igual a 100 |
| 100 caracteres com espaços adicionais nas extremidades | 201 e tamanho retornado igual a 100 |
| Campo `descricao` ausente | 400 |
| Descrição `null` | 400 |
| Listagem | 200, três tarefas válidas com IDs em ordem crescente |
| Conclusão da tarefa 1 | 200 e `concluida: true` |
| Repetição da conclusão | 200, mantendo `concluida: true` |
| Conclusão de ID inexistente | 404 |
| Consulta após reiniciar a aplicação | Tarefa 1 preservada como concluída |

A listagem sem registros foi conferida por leitura do código: o Service devolve uma lista vazia, que o Controller serializa como `[]`. Esse cenário não foi executado em um banco vazio. Não foi demonstrada uma suíte automatizada, nem execução independente pelo revisor.

## Aprendizados

- Prática de getters e setters, identificadores gerados pelo banco e persistência com JPA.
- Separação das responsabilidades de Controller, Service e Repository.
- Uso de records como DTOs e de construtor compacto para normalizar dados antes da validação.
- Leitura de status HTTP e teste de entradas inválidas, limites e persistência.
- Diagnóstico da diferença entre o Java disponível no terminal e o JDK usado pelo Maven.
- A maior dificuldade relatada foi identificar entidades e atributos a partir de um novo problema.

O projeto foi desenvolvido com orientação incremental e correções discutidas durante a implementação. O próximo foco de estudo é propor entidades e explicar o fluxo da requisição com mais autonomia.

## Escopo

Aplicação local de estudo, com uma tabela e três rotas. Frontend, autenticação, exclusão, reabertura de tarefas e publicação não fazem parte deste desafio.
