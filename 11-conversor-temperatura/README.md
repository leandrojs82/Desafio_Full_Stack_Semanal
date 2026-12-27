# Desafio #11 — Conversor de Temperatura

**Trilha A — Desenvolvimento Full Stack, fundamentos frontend · Nível iniciante**  
Semana da proposta: 21 a 27 de dezembro de 2026. O desenvolvimento foi acompanhado por orientação e revisão por etapas, sem prazo obrigatório de conclusão no domingo.

## Objetivo

Criar uma página local para converter temperaturas entre Celsius, Fahrenheit e Kelvin, praticando formulários, funções, escopo de variáveis, validação numérica, eventos e atualização do DOM.

## Tecnologias e arquivos

- HTML: estrutura da página e controles de entrada.
- CSS: apresentação, Grid e estados de foco.
- JavaScript puro: leitura, validação, conversões e interação.
- Navegador com JavaScript habilitado; sem backend, banco de dados, API externa ou dependências para instalar.

```text
11-conversor-temperatura/
├── README.md
├── index.html
├── style.css
└── script.js
```

Arquivos: [HTML](index.html), [CSS](style.css) e [JavaScript](script.js).

## Funcionalidades

- Entrada numérica com `step="any"`, aceitando zero, decimais e negativos fisicamente válidos.
- Seleção independente das unidades de origem e destino.
- Atualização automática ao digitar, colar, apagar ou mudar uma unidade.
- Verificação de entrada numérica inválida e de número não finito.
- Rejeição de temperaturas abaixo do zero absoluto na unidade de origem.
- Conversão em duas etapas, usando Celsius como unidade intermediária.
- Preservação do número original quando as unidades são iguais.
- Formatação final com `toFixed(2)` e símbolo da unidade.
- Limpeza do campo e do resultado, com retorno do foco e preservação das unidades.
- Rótulos associados aos controles e área de resultado com `aria-live="polite"`.

## Como executar

1. Mantenha `index.html`, `style.css` e `script.js` na mesma pasta.
2. Abra `index.html` no navegador. Como alternativa, abra a pasta no VS Code e use um servidor local, como o Live Server, se já estiver instalado.
3. Escolha as unidades nos menus **De** e **Para** e digite a temperatura.
4. Confira o resultado. Alterar qualquer unidade executa novamente a validação e a conversão.
5. Use **Limpar** para apagar a entrada e a mensagem.

Não é preciso instalar Node.js, executar comandos de compilação ou configurar servidor para usar a página. A abertura direta funciona porque os arquivos usam referências locais e não fazem requisições externas.

Se as alterações não aparecerem, salve os arquivos, recarregue a página e altere o campo para disparar o evento `input`. Use F12 → Console para investigar erros. A aceitação de separador decimal e de entradas incompletas pode variar conforme navegador e configuração regional; nos testes relatados, os exemplos foram informados com ponto decimal.

## Regras de validação e conversão

| Unidade de origem | Menor temperatura permitida |
| --- | ---: |
| Celsius | -273.15 °C |
| Fahrenheit | -459.67 °F |
| Kelvin | 0 K |

O limite é aceito; valores estritamente menores são rejeitados. Campo vazio remove o resultado anterior, sem tratar vazio como zero. `validity.badInput` é conferido antes do vazio, e `Number.isFinite()` protege a entrada e o resultado.

| Etapa | Fórmula |
| --- | --- |
| Celsius → Celsius | C = entrada |
| Fahrenheit → Celsius | C = (F - 32) × 5 / 9 |
| Kelvin → Celsius | C = K - 273.15 |
| Celsius → Fahrenheit | F = C × 9 / 5 + 32 |
| Celsius → Kelvin | K = C + 273.15 |

Não há arredondamento intermediário. `toFixed(2)` formata somente a apresentação final e retorna texto. Valores usuais aparecem com duas casas e ponto decimal; para magnitudes a partir de 10²¹, esse método pode usar notação exponencial. O projeto usa a precisão de `Number` do JavaScript e não é um instrumento de medição científica.

## Organização do JavaScript

As referências `campoTemperatura`, `seletorOrigem`, `seletorDestino`, `resultado` e `botaoLimpar` ficam fora das funções. Elas apontam para os elementos do HTML.

`limparCampos()` usa essas referências para limpar a interface. `atualizarResultado()` lê os valores atuais, valida, calcula e apresenta o resultado. As variáveis `temperatura`, `unidadeOrigem` e `unidadeDestino` ficam dentro dela para que sejam lidas novamente a cada atualização.

`limiteMinimo`, `temperaturaCelsius`, `temperaturaFinal` e `simboloDestino` são declaradas antes dos blocos condicionais que lhes atribuem valores, permanecendo acessíveis nos trechos seguintes da função. `const` e `let` respeitam o escopo do bloco onde são declaradas.

| Elemento | Evento | Função |
| --- | --- | --- |
| Campo de temperatura | `input` | `atualizarResultado` |
| Origem e destino | `change` | `atualizarResultado` |
| Botão Limpar | `click` | `limparCampos` |

## Testes realizados

Os testes abaixo foram executados manualmente pelo autor e confirmados durante a orientação. A documentação distingue esses relatos da leitura independente dos arquivos; não houve execução independente da interface completa no navegador nesta revisão e não foi adicionada uma suíte de testes ao projeto.

| Origem | Entrada | Destino | Resultado esperado e confirmado pelo autor |
| --- | ---: | --- | --- |
| Celsius | 0 | Fahrenheit | 32.00 °F |
| Celsius | 100 | Fahrenheit | 212.00 °F |
| Celsius | -40 | Fahrenheit | -40.00 °F |
| Celsius | 0 | Kelvin | 273.15 K |
| Fahrenheit | 32 | Kelvin | 273.15 K |
| Kelvin | 273.15 | Fahrenheit | 32.00 °F |
| Celsius | 25 | Celsius | 25.00 °C |

| Conferência adicional | Resultado relatado |
| --- | --- |
| Leitura de zero, decimal e negativo válido | Valores lidos corretamente |
| Origem 25 °C, 32 °F e 273.15 K | Etapa intermediária produziu 25 °C, 0 °C e 0 °C |
| Celsius: -273.15 e -273.16 | Limite aceito; valor inferior rejeitado |
| Fahrenheit: -459.67 e -459.68 | Limite aceito; valor inferior rejeitado |
| Kelvin: 0 e -0.01 | Limite aceito; valor inferior rejeitado |
| Manter -10 e mudar origem de Celsius para Kelvin | Mensagem de erro atualizada |
| Mudar somente o destino | Resultado atualizado |
| Apagar o conteúdo do campo | Resultado ou mensagem anterior removido |
| Clicar em Limpar | Campo e mensagem apagados, foco devolvido e unidades preservadas |

O tratamento de valores numéricos extremos e a variação de entrada inválida entre navegadores estão presentes no código, mas não houve relato específico de teste manual desses cenários.

## Reflexões de aprendizado

As respostas foram elaboradas com apoio de explicações e revisão, refletindo aprendizagem guiada.

### 1. Por que usamos Celsius como unidade intermediária?

Usamos Celsius como unidade intermediária porque facilita organizar o código e evita criar uma fórmula para cada combinação de unidades.

### 2. Qual é a diferença entre os eventos `input` e `change` neste projeto?

Neste projeto, usamos `input` para atualizar ao digitar, colar ou apagar a temperatura e `change` para atualizar ao mudar as unidades nos menus.

### 3. Qual foi minha maior dificuldade e o que aprendi?

Minha maior dificuldade foi entender onde declarar as variáveis. As explicações passo a passo e o código comentado me ajudaram a perceber que as referências aos elementos ficam fora das funções, enquanto os valores atuais são lidos dentro de `atualizarResultado()`. Também entendi que, quando uma variável precisa ser usada depois de um `if`, ela deve ser declarada em um bloco que permita esse acesso. Ainda preciso praticar para ganhar segurança ao organizar as variáveis.

## Observações da revisão dos arquivos

O HTML, o JavaScript e o CSS foram lidos para preparar esta documentação. Foram encontrados dois detalhes de organização e apresentação, mantidos nesta entrega de documentação:

- O parágrafo `result` contém `0` no HTML inicial. Assim, a abertura da página mostra esse texto antes da primeira interação; apagar o campo ou clicar em Limpar remove o conteúdo. Esse `0` inicial não representa uma conversão realizada.
- A condição `if (unidadeOrigem === unidadeDestino)` aparece duas vezes seguidas no JavaScript. A segunda ocorrência é redundante e pode ser removida em uma revisão de organização.

O CSS contém Grid, estilos de foco e uma regra para telas de até 480 px. A apresentação final em diferentes tamanhos de tela e com leitor de tela não foi validada de forma independente nesta revisão.

## Escopo e continuidade

Não há histórico, persistência, autenticação ou indicador subjetivo de frio/quente no escopo mínimo. A proposta original foi adaptada para consolidar fundamentos. A dificuldade com a posição das variáveis continua como foco de prática, sem inferir domínio independente apenas pelos testes funcionais.

## Materiais de estudo

- **Biblioteca de Ideias de Projetos pra Programar:** página 7 do arquivo, seção Projetos Iniciantes, item 11 — Conversor de Temperatura.
- **Fullstack Pro:** páginas 113–115, seções 2.6.1–2.6.5 (funções); 138–140, seção 3.2.5 (seleção DOM); 141, seção 3.3.1 (conteúdo); 149–150, seções 3.4.1–3.4.3 (eventos). Páginas do arquivo PDF, verificadas na seleção do desafio; a numeração impressa reinicia por módulo.
- [MDN — dom](https://developer.mozilla.org/pt-BR/docs/Web/API/Document/getElementById)
- [MDN — number](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/valueAsNumber)
- [MDN — events](https://developer.mozilla.org/pt-BR/docs/Web/API/EventTarget/addEventListener)
- [MDN — let](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/let)
- [MDN — fixed](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed)
