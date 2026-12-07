# Contador de Palavras

Desafio #8 do programa Desafio Full Stack Semanal — Trilha A: Desenvolvimento Full Stack, fundamentos de frontend.

Página desenvolvida com HTML, CSS e JavaScript para analisar um texto e apresentar a quantidade de palavras, caracteres e o tempo estimado de leitura.

## Funcionalidades

- Contagem de palavras.
- Contagem de caracteres com espaços.
- Contagem de caracteres sem espaços, tabulações e quebras de linha.
- Estimativa de leitura a 200 palavras por minuto.
- Botão Analisar para atualizar os resultados.
- Botão Limpar para apagar o texto, zerar os resultados e devolver o foco ao campo.
- Interface com tema escuro e largura adaptável.
- Destaque de foco para navegação pelo teclado.

## Tecnologias

- HTML5: estrutura e identificação dos elementos.
- CSS3: aparência, espaçamento e adaptação à largura disponível.
- JavaScript: eventos, tratamento de strings e atualização do DOM.

## Estrutura

```text
08-contador-palavras/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` em um navegador atualizado. Também é possível usar o Live Server do VS Code.
4. Digite ou cole um texto e clique em **Analisar**.
5. Para reiniciar, clique em **Limpar**.

O projeto não exige instalação de dependências, backend ou conexão com uma API.

## Regras de contagem

### Palavras

O texto tem os espaços das extremidades removidos com `trim()`. Quando o resultado está vazio, a contagem é zero. Caso contrário, `split(/\s+/)` separa os blocos por um ou mais espaços, tabulações ou quebras de linha.

A pontuação junto a uma palavra não cria uma palavra adicional. A regra é uma separação por espaços em branco, não uma análise linguística.

### Caracteres

- **Com espaços:** usa `texto.length` sobre o conteúdo original, incluindo espaços, tabulações e quebras de linha.
- **Sem espaços:** remove os caracteres reconhecidos por `/\s/g` e conta o tamanho do resultado.

### Tempo de leitura

A estimativa considera 200 palavras por minuto e arredonda para cima com `Math.ceil()`.

- Texto vazio: 0 minutos.
- De 1 a 200 palavras: 1 minuto.
- De 201 a 400 palavras: 2 minutos.

É uma estimativa didática; o ritmo real varia conforme a pessoa e o conteúdo.

## Testes manuais realizados

Resultados informados durante a implementação:

| Caso | Resultado conferido |
|---|---|
| `Olá mundo` | 2 palavras, 9 caracteres com espaço e 8 sem espaço; 1 minuto |
| Espaços repetidos entre duas palavras | 2 palavras |
| Duas palavras em linhas diferentes | 2 palavras |
| Campo vazio | 0 palavras, 0 caracteres e 0 minutos |
| Somente espaços | 0 palavras |
| `"teste ".repeat(200)` | 200 palavras, 1200 caracteres com espaços, 1000 sem espaços e 1 minuto |
| `"teste ".repeat(201)` | 201 palavras, 1206 caracteres com espaços, 1005 sem espaços e 2 minutos |
| Botão Limpar | Foco devolvido ao campo, permitindo digitar novamente |
| Navegação com Tab | Funcionamento confirmado pelo usuário |
| Janela estreita | Captura mostrou título, campo e botões ajustados, sem rolagem horizontal visível |

Os testes foram manuais. Não há suíte automatizada neste projeto. A captura visual não mostra os cartões de resultados, que estavam abaixo da área capturada.

## Aprendizados

Aprendi a selecionar elementos com `querySelector`, usando `#` para IDs e `.` para classes. Usei `value` para ler o conteúdo atual do campo e `textContent` para apresentar os resultados na página.

Aprendi a usar o evento de clique com `addEventListener` para executar a análise e atualizar os resultados. Também compreendi o escopo de variáveis: ao tentar acessar `texto` fora da função em que foi declarada, ocorreu um erro. Corrigi colocando a contagem dentro da função.

Pratiquei `length`, `trim()`, `replace()`, `split()` e expressões regulares simples. Também testei o limite entre 200 e 201 palavras para conferir o arredondamento do tempo de leitura.

A implementação foi feita por etapas, com orientação e revisão de código pelo Codex. Recebi ajuda especialmente em eventos, escopo, expressões regulares e preparação dos testes.

## Limitações e escopo

- `String.length` conta unidades de código UTF-16. Alguns emojis e caracteres combinados podem ocupar mais de uma unidade, portanto a contagem pode diferir da quantidade de símbolos visíveis.
- A separação de palavras depende de espaços em branco; não identifica regras específicas de cada idioma.
- O texto não é salvo após recarregar a página.
- O ranking das cinco palavras mais usadas da proposta original ficou fora do escopo adaptado deste desafio.

## Referência do desafio

Projeto inspirado na **Biblioteca de Ideias de Projetos pra Programar**, seção **Projetos Iniciantes**, item **7 — Contador de Palavras**, página 6 do PDF.

Leitura de apoio: **Fullstack Pro**, Módulo 3 — JavaScript com DOM, páginas 138–141 e 149–150 do arquivo PDF, com foco em seleção de elementos, conteúdo de texto e eventos.
