const campoTexto = document.querySelector("#texto");
const botaoAnalisar = document.querySelector(".btnAnalisar");
const spanQtdPalavras = document.querySelector("#qtd-palavras");
const spanQtdComEspaco = document.querySelector("#qtd-com-espaco");
const spanQtdSemEspaco = document.querySelector("#qtd-sem-espaco");
const spanQtdMinutos = document.querySelector("#qtd-minutos");
const botaoLimpar = document.querySelector(".btnLimpar");

botaoAnalisar.addEventListener("click", function(){
    const texto = campoTexto.value;

    spanQtdComEspaco.textContent = texto.length;

    const textoSemEspacos = texto.replace(/\s/g, "");
    spanQtdSemEspaco.textContent = textoSemEspacos.length;

    const textoAparado = texto.trim();

    const palavras = textoAparado === ""
    ? []
    : textoAparado.split(/\s+/);

    spanQtdPalavras.textContent = palavras.length;

    const minutosLeitura = Math.ceil(palavras.length / 200);
    spanQtdMinutos.textContent = minutosLeitura;

});

botaoLimpar.addEventListener("click", function () {
    campoTexto.value = "";

    spanQtdPalavras.textContent = 0;
    spanQtdComEspaco.textContent = 0;
    spanQtdSemEspaco.textContent = 0;
    spanQtdMinutos.textContent = 0;

    campoTexto.focus();
});
