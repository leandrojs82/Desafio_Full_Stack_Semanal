// Sorteia um número inteiro entre 1 e 100.
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Quantidade inicial de tentativas.
let tentativasRestantes = 10;

// Busca os elementos do HTML.
const campoPalpite = document.getElementById("palpite");
const botaoEnviar = document.getElementById("enviar-palpite");
const textoDica = document.getElementById("dica"); 
const textoTentativas = document.getElementById("tentativas");
const botaoReiniciar = document.getElementById("reiniciar");
// Acessa o parágrafo do recorde.
const textoRecorde = document.getElementById("recorde");
// Busca um recorde salvo anteriormente.
// Se ainda não existir, getItem() retorna null.
const recordeSalvo = localStorage.getItem("recordeAdivinhacao");

// O armazenamento devolve texto: convertemos para número quando existe.
let recorde = recordeSalvo === null ? null : Number(recordeSalvo);


// Mostra o recorde ao abrir a página.
if(recorde != null){
    textoRecorde.textContent = `Recorde: ${recorde} tentativa(s).`;
}

// Tudo dentro desta função acontece a cada clique.
botaoEnviar.addEventListener("click", function () {
    // Lê o campo novamente a cada clique e remove espaços.
    const entrada = campoPalpite.value.trim();

    // Impede que um campo vazio seja convertido para zero.
    if (entrada === "") {
        console.log("Digite um número.");
        return; // Encerra este clique, sem executar o restante.
    }

    const palpite = Number(entrada);

    // Rejeita decimais e números fora do intervalo.
    if (!Number.isInteger(palpite) || palpite < 1 || palpite > 100) {
        console.log("Digite um número inteiro entre 1 e 100.");
        return;
    }

    // Cada palpite válido consome um tentativa.
    tentativasRestantes = tentativasRestantes - 1;

    // Atualiza o contador na página.
    textoTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Verificar o acerto primeiro: acertar na décima tentantiva também é vitório
    if(palpite === numeroSecreto){
        textoDica.textContent = "Você acertou!";

        // Calcula quantas tentativas foram usadas nesta partida.
        const tentativasUsadas = 10 - tentativasRestantes;

        // Salva se for a primeira vitória ou se usou menos tentativas.
        if(recorde === null || tentativasUsadas < recorde){
            recorde = tentativasUsadas;

            // Converte o número para texto e salva no navegador.
            localStorage.setItem("recordeAdivinhacao", String(recorde));

            textoRecorde.textContent = `Recorde: ${recorde} tentativa(s)`;
        }

        // Impede novos palpites após a vitória.
        campoPalpite.disabled = true;
        botaoEnviar.disabled = true;

    }else if(tentativasRestantes === 0){
        textoDica.textContent =`Fim de jogo! O número secreto era ${numeroSecreto}.`;

        // Impede novos palpites após a derrota.
        campoPalpite.disabled = true;
        botaoEnviar.disabled = true;
    }else if(palpite < numeroSecreto){
        textoDica.textContent = "O número secreto é maior.";
    }else{
        textoDica.textContent = "O número secreto é menor.";
    }
}); // A função do clique termina somente aqui.

// Este evento é separdo do evento de enviar palpite.
botaoReiniciar.addEventListener("click", function(){
    // Restaura os valores iniciais
    numeroSecreto = Math.floor(Math.random() * 100) + 1;

    tentativasRestantes = 10;

    // Limpa o campo e restaura os mensagens.
    campoPalpite.value = "";
    textoDica.textContent = "Digite um número para começar.";
    textoTentativas.textContent = "Tentativas restantes: 10";

    // Habilita os controles novamente.
    campoPalpite.disabled = false;
    botaoEnviar.disabled = false;

    // Coloca o cursor no campo para facilitar a próxima jogada.
    campoPalpite.focus();
});

