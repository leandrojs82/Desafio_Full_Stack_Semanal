# Jogo de Adivinhação

Desafio #5 do programa Desafio Full Stack Semanal — Trilha A, fundamentos de frontend, nível iniciante.

## Objetivo

Criar um jogo no navegador em que a pessoa precisa descobrir um número secreto entre 1 e 100 em até 10 palpites válidos.

## Tecnologias

- HTML: estrutura da página e campo de entrada.
- CSS: cores, espaçamentos, estados dos controles e adaptação para telas pequenas.
- JavaScript: regras do jogo, eventos, atualização da página e armazenamento do recorde.
- localStorage: persistência do recorde no navegador.

## Funcionalidades

- Sorteio de um número inteiro entre 1 e 100 no início de cada partida.
- Dicas indicando se o número secreto é maior ou menor que o palpite.
- Limite de 10 palpites válidos, com contador na página.
- Validação de entradas vazias, decimais e valores fora do intervalo, sem consumir tentativa.
- Vitória ao acertar, inclusive na última tentativa.
- Derrota após o décimo palpite incorreto, com revelação do número secreto.
- Bloqueio do campo e do botão de envio ao encerrar a partida.
- Reinício com novo sorteio e restauração dos controles e das tentativas.
- Recorde baseado na menor quantidade de tentativas usada em uma vitória.
- Preservação do recorde após recarregar a página, no mesmo navegador e endereço.

Atualmente, os avisos de entrada inválida aparecem no console do navegador. As dicas, o resultado da partida, as tentativas e o recorde aparecem na página.

## Estrutura

```text
jogo-adivinhacao/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Como executar

1. Abra a pasta do projeto no VS Code.
2. Execute o `index.html` com um servidor local, como a extensão Live Server.
3. Acesse o endereço local indicado pelo servidor.
4. Digite um número inteiro entre 1 e 100 e clique em **Enviar palpite**.
5. Use as dicas para escolher os próximos palpites.
6. Clique em **Jogar novamente** para iniciar outra partida.

Utilize o mesmo endereço e porta para conferir a persistência do recorde. O projeto não exige backend nem banco de dados. O recorde fica armazenado localmente e pode ser removido ao limpar os dados do navegador.

## Testes manuais

Durante o desenvolvimento, os seguintes comportamentos foram conferidos manualmente e relatados na revisão:

| Cenário | Comportamento conferido |
| --- | --- |
| Campo vazio, decimal ou valor fora de 1 a 100 | Entrada rejeitada sem consumir tentativa |
| Palpite abaixo ou acima do número secreto | Dica correspondente exibida |
| Palpite válido | Contador diminui em uma tentativa |
| Acerto | Vitória e bloqueio dos controles |
| Dez palpites incorretos | Derrota, revelação do número e bloqueio dos controles |
| Acerto na décima tentativa | Vitória |
| Reinício | Campo limpo, contador em 10 e controles habilitados |
| Primeira vitória e melhora do resultado | Recorde salvo e atualizado |
| Vitória com mais tentativas que o recorde | Recorde anterior mantido |
| Recarregamento | Recorde preservado |

O número secreto foi temporariamente fixado em 50 para testar os caminhos de vitória, derrota e recorde. O funcionamento com sorteio também foi testado durante o desenvolvimento. Antes de publicar a versão final, confira se as duas atribuições usam o sorteio e se os logs que revelavam o número foram removidos.

Não há testes automatizados neste projeto. O CSS fornecido na etapa de documentação ainda precisa ser conferido no navegador.

## Aprendizados e pontos de atenção

- Distinguir uma variável numérica de uma referência a um elemento HTML.
- Posicionar a validação dentro da função executada no clique.
- Usar `return` para impedir que entradas inválidas consumam tentativas.
- Verificar o acerto antes de verificar o esgotamento das tentativas.
- Diferenciar `Math.random()`, usado no sorteio, de `Math.round()`, usado para arredondamento.
- Utilizar `String()` com a capitalização correta ao salvar o recorde.
- Ler e converter os valores retornados pelo localStorage.

O projeto foi desenvolvido com orientação por etapas e revisão dos trechos enviados. Esses pontos foram trabalhados na implementação e continuam como temas de revisão.

## Referência do desafio

Biblioteca de Ideias de Projetos pra Programar, seção **Projetos Iniciantes**, item **5 — Jogo de Adivinhação**, página 5 do PDF.
