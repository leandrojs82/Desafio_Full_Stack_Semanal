# Desafio 09 — Registro de sessões de estudo

API REST local para cadastrar sessões de estudo, listar os registros e consultar a quantidade de sessões e o total de minutos estudados.

Projeto iniciante da trilha Java, Spring Boot e PostgreSQL do programa Desafio Full Stack Semanal, desenvolvido com orientação incremental.

## Funcionalidades

- Cadastrar sessões com assunto e minutos estudados.
- Gerar o identificador no banco de dados.
- Listar sessões em ordem crescente de ID.
- Consultar a quantidade de sessões e o total de minutos.
- Validar os dados recebidos antes do cadastro.
- Manter os registros no PostgreSQL após reiniciar a aplicação.

## Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| Java 21 | Linguagem da aplicação |
| Spring Boot 4.2.0 | Configuração e execução |
| Spring Web MVC | Rotas HTTP e respostas JSON |
| Spring Data JPA e Hibernate | Persistência e consultas |
| Jakarta Validation | Validação dos dados de entrada |
| PostgreSQL | Banco de dados local; versão 18.3 identificada no log |
| Maven Wrapper | Execução do Maven; versão 3.10.2 informada no ambiente |
| PowerShell | Testes manuais da API |
| VS Code | Edição do projeto |

## Regras do cadastro

| Campo | Regra |
|---|---|
| `id` | Gerado pelo banco, sem envio no DTO de cadastro |
| `assunto` | Obrigatório, com 1 a 80 caracteres após `trim()` |
| `minutos` | Obrigatório, do tipo `Integer`, entre 1 e 480 |

O construtor compacto de `RegistroEstudoRequest` remove espaços das pontas do assunto quando ele não é `null`. A validação rejeita assunto ausente, `null`, vazio ou formado somente por espaços. O tamanho é verificado após esse tratamento.

O limite de texto usa o comprimento de strings do Java; não corresponde necessariamente à quantidade de símbolos visuais em textos com emojis ou caracteres combinados. O `trim()` trata os espaços convencionais e os demais caracteres até U+0020 nas pontas.

O resumo considera todos os registros cadastrados. Cada cadastro representa uma sessão independente, inclusive quando os dados são iguais aos de outra sessão.

## Organização do código

```text
src/main/java/br/com/leandro/registro_estudos/
├── RegistroEstudosApplication.java
├── controller/
│   └── RegistroEstudoController.java
├── dto/
│   ├── RegistroEstudoRequest.java
│   ├── RegistroEstudoResponse.java
│   └── ResumoEstudosResponse.java
├── model/
│   └── RegistroEstudo.java
├── repository/
│   └── RegistroEstudoRepository.java
└── service/
    └── RegistroEstudoService.java
```

- **Controller:** recebe as requisições HTTP, ativa a validação de entrada e chama o Service.
- **Service:** coordena o cadastro, converte entidades em DTOs e calcula o resumo.
- **Repository:** fornece as operações de acesso ao banco com `JpaRepository`.
- **Entidade:** representa os registros persistidos.
- **DTOs:** definem os dados recebidos e devolvidos pela API.

O Service busca as sessões e acumula seus minutos em uma variável `long`. A implementação foi mantida simples para o exercício e carrega os registros em memória para calcular o resumo.

## Preparar o banco

Com o PostgreSQL local disponível, execute no Query Tool conectado a um banco existente, como `postgres`:

```sql
CREATE DATABASE registro_estudos;
```

Esse comando é necessário apenas na primeira preparação. Se o banco já existir, utilize-o.

Em `src/main/resources/application.properties`, configure:

```properties
spring.application.name=registro-estudos
spring.datasource.url=jdbc:postgresql://localhost:5432/registro_estudos
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
```

Ajuste usuário e porta conforme sua instalação. A senha é fornecida pela variável de ambiente `DB_PASSWORD`. O `ddl-auto=update` foi escolhido para o exercício local e permite ao Hibernate atualizar as tabelas a partir das entidades.

## Executar no Windows com PowerShell

Abra o terminal na pasta que contém `pom.xml` e `mvnw.cmd`.

Na organização atual deste projeto, essa pasta é `09-registro-estudos/registro-estudos` dentro do repositório.

Durante o desenvolvimento, o comando `java -version` mostrava Java 21, mas o Maven usava Java 11 por causa de `JAVA_HOME`. O ajuste abaixo resolveu essa diferença na sessão do terminal:

```powershell
# Use o caminho do seu JDK 21 instalado.
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21.0.12"

java -version
.\mvnw.cmd -v

# Digite a senha do usuario configurado no PostgreSQL.
$senhaBanco = Read-Host "Senha do PostgreSQL" -AsSecureString
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new("", $senhaBanco).Password

.\mvnw.cmd spring-boot:run
```

Os comandos de senha são compatíveis com PowerShell 5.1. Essas variáveis valem para o terminal atual; configure-as novamente em um terminal novo quando necessário.

Após a mensagem `Started RegistroEstudosApplication`, a API fica disponível em `http://localhost:8080`. Use outro terminal para os testes. Para encerrar a aplicação, pressione `Ctrl+C` no terminal em que ela está rodando.

## Rotas

| Método | Rota | Resultado |
|---|---|---|
| POST | `/sessoes` | `201` com o registro criado; `400` para as entradas inválidas testadas |
| GET | `/sessoes` | `200` com lista em ordem crescente de ID; `[]` quando vazia |
| GET | `/sessoes/resumo` | `200` com `quantidadeSessoes` e `totalMinutos` |

### Cadastrar uma sessão

```powershell
Invoke-WebRequest -UseBasicParsing `
    -Uri "http://localhost:8080/sessoes" `
    -Method Post `
    -ContentType "application/json" `
    -Body '{"assunto":"Java","minutos":30}' |
    Select-Object StatusCode, Content
```

A resposta inclui o identificador gerado, o assunto e os minutos. Cada execução desse POST cria uma nova sessão.

### Listar as sessões

```powershell
Invoke-WebRequest -UseBasicParsing `
    -Uri "http://localhost:8080/sessoes" `
    -Method Get |
    Select-Object StatusCode, Content
```

### Consultar o resumo

```powershell
Invoke-WebRequest -UseBasicParsing `
    -Uri "http://localhost:8080/sessoes/resumo" `
    -Method Get |
    Select-Object StatusCode, Content
```

## Verificações realizadas durante o desenvolvimento

Os testes HTTP foram executados pelo autor no PowerShell, com os resultados compartilhados durante a orientação. Houve revisão do código por leitura; não houve execução independente da API pelo assistente.

| Verificação | Resultado informado |
|---|---|
| Listagem antes dos cadastros | `200` e `[]` |
| Cadastro Java, 30 minutos | `201`, com ID gerado |
| Resumo após a primeira sessão | `200`, quantidade 1 e total 30 |
| Cadastro SQL, 45 minutos | `201` |
| Resumo de Java e SQL | Quantidade 2 e total 75 |
| Listagem após reiniciar a aplicação | `200`, Java/30 e SQL/45 em ordem de ID |
| Resumo após reiniciar a aplicação | `200`, quantidade 2 e total 75 |
| Assunto somente com espaços | `400`, sem novo registro na listagem |
| Minutos 0 ou 481 | `400`, sem novos registros na listagem |
| Assunto vazio, ausente ou `null` | `400` em cada caso |
| Assunto com 81 caracteres | `400` |
| Minutos ausentes, `null` ou negativos | `400` em cada caso |
| Assunto com 80 caracteres e 1 minuto | `201`; assunto retornado com tamanho 80 |
| Assunto com 80 caracteres mais espaços externos e 480 minutos | `201`; assunto retornado com tamanho 80 |
| Resumo após os dois cadastros adicionais | `200`, quantidade 4 e total 556 |

A conferência final foi `30 + 45 + 1 + 480 = 556` minutos.

O comportamento de resumo vazio foi explicado corretamente e revisado na lógica: uma lista vazia tem quantidade zero e não altera o acumulador iniciado em zero. O endpoint de resumo não foi testado por HTTP com banco vazio durante esta sequência.

O Maven compilou a classe inicial da aplicação e a classe de teste gerada pelo Initializr no primeiro log compartilhado. Os testes funcionais acima são verificações HTTP; não foi demonstrada a execução de uma suíte de testes automatizados da aplicação.

## Aprendizados e reflexão

O desenvolvimento foi acompanhado por etapas, com tentativas próprias e correções orientadas. Foram praticados:

- Entidades, atributos, tipos Java e acesso `private`.
- Getters, setters e uso de `this`.
- Diferença entre dados de entrada e dados de resposta.
- Validação com Jakarta Validation e ativação com `@Valid`.
- Construtor compacto de records e tratamento de `null` antes de `trim()`.
- Injeção por construtor entre Controller, Service e Repository.
- Identificação do import correto de `Sort`.
- Conversão de entidades em respostas usando listas e laços.
- Soma acumulada e comportamento de listas vazias.
- Testes HTTP e conferência da persistência após reinício.

Na reflexão final, o autor explicou que o Request recebe os dados e o Response devolve o resultado. Identificou o Service como responsável pelo cálculo do resumo neste projeto.

A maior dificuldade relatada foi montar os métodos. O autor considera que conseguiria repetir a criação da entidade com menos ajuda. Esse relato orienta a continuidade dos estudos: consolidar a implementação dos métodos com projetos pequenos, mantendo o apoio necessário.
