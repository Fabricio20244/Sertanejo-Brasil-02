// Menu de acessibilidade
const botaoAcess = document.getElementById('botao-acessibilidade');
const opcoes = document.getElementById('opcoes-acessibilidade');

botaoAcess.addEventListener('click', () => {
    opcoes.style.display = opcoes.style.display === 'flex' ? 'none' : 'flex';
});

// Aumentar e diminuir fonte
const aumentarFonte = document.getElementById('aumentar-fonte');
const diminuirFonte = document.getElementById('diminuir-fonte');

aumentarFonte.addEventListener('click', () => {
    document.body.style.fontSize = (parseFloat(getComputedStyle(document.body).fontSize) + 2) + "px";
});

diminuirFonte.addEventListener('click', () => {
    document.body.style.fontSize = (parseFloat(getComputedStyle(document.body).fontSize) - 2) + "px";
});

// Alto contraste
const altoContraste = document.getElementById('alto-contraste');

altoContraste.addEventListener('click', () => {
    document.body.classList.toggle('alto-contraste');
});
