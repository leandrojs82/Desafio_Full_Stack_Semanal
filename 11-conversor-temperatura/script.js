// Seleciona o campo onde a temperatura será digitada.
const campoTemperatura = document.getElementById("temperatura");

// Seleciona os menus de unidade de origem e destino.
const seletorOrigem = document.getElementById("origem");
const seletorDestino = document.getElementById("destino");

// Seleciona o espaço do resultado e o botão Limpar.
const resultado = document.getElementById("result");
const botaoLimpar = document.getElementById("limpar");

// Limpa o campo, remove o resultado e permite digitar novamente.
function limparCampos() {
  campoTemperatura.value = "";
  resultado.textContent = "";
  campoTemperatura.focus();
}

// Executa a limpeza quando o botão recebe um clique.
botaoLimpar.addEventListener("click", limparCampos);

function atualizarResultado() {
  // Verifica se o navegador identificou uma entrada numérica inválida.
  if (campoTemperatura.validity.badInput) {
    resultado.textContent = "Digite uma temperatura válida.";
    return;
  }

  // Campo vazio: remove qualquer mensagem ou resultado anterior.
  if (campoTemperatura.value === "") {
    resultado.textContent = "";
    return;
  }

  // Lê o conteúdo do campo como número.
  const temperatura = campoTemperatura.valueAsNumber;

  // Garante que temos um número finito.
  if (!Number.isFinite(temperatura)) {
    resultado.textContent = "Digite uma temperatura válida.";
    return;
  }

  // Lê o value da opção selecionada no menu de origem.
  const unidadeOrigem = seletorOrigem.value;

  // Guarda o limite correspondente à unidade escolhida.
  let limiteMinimo;

  if (unidadeOrigem === "celsius") {
    limiteMinimo = -273.15;
  } else if (unidadeOrigem === "fahrenheit") {
    limiteMinimo = -459.67;
  } else {
    // A terceira e última opção do nosso menu é Kelvin.
    limiteMinimo = 0;
  }

  // Impede temperaturas abaixo do zero absoluto.
  if (temperatura < limiteMinimo) {
    resultado.textContent = `A temperatura mínima em ${unidadeOrigem} é ${limiteMinimo}.`;
    return;
  }

  // Guarda a temperatura convertida para Celsius.
  let temperaturaCelsius;

  if (unidadeOrigem === "celsius") {
    temperaturaCelsius = temperatura;
  } else if (unidadeOrigem === "fahrenheit") {
    temperaturaCelsius = ((temperatura - 32) * 5) / 9;
  } else {
    // A terceira opção do menu é Kelvin.
    temperaturaCelsius = temperatura - 273.15;
  }

  // Lê a unidade escolhida no menu "Para".
  const unidadeDestino = seletorDestino.value;

  // Guarda o número convertido e o símbolo da unidade.
  let temperaturaFinal;
  let simboloDestino;

  if (unidadeDestino === "celsius") {
    temperaturaFinal = temperaturaCelsius;
    simboloDestino = "°C";
  } else if (unidadeDestino === "fahrenheit") {
    temperaturaFinal = (temperaturaCelsius * 9) / 5 + 32;
    simboloDestino = "°F";
  } else {
    temperaturaFinal = temperaturaCelsius + 273.15;
    simboloDestino = "K";
  }
  // Evita uma conversão de ida e volta quando as unidades são iguais.
  if (unidadeOrigem === unidadeDestino) {
    temperaturaFinal = temperatura;
  }
  // Evita uma conversão de ida e volta quando as unidades são iguais.
  if (unidadeOrigem === unidadeDestino) {
    temperaturaFinal = temperatura;
  }
  // Protege contra resultados fora do alcance numérico do JavaScript.
  if (!Number.isFinite(temperaturaFinal)) {
    resultado.textContent = "Valor muito grande para converter.";
    return;
  }

  // Formata somente a apresentação final.
  resultado.textContent = `Resultado: ${temperaturaFinal.toFixed(2)} ${simboloDestino}`;
}

campoTemperatura.addEventListener("input", atualizarResultado);
seletorOrigem.addEventListener("change", atualizarResultado);
seletorDestino.addEventListener("change", atualizarResultado);
