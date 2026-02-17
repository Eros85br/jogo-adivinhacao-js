// script.js

// 1. Variáveis Globais para o Jogo
let secretNumber;
let maxAttempts = 10;
let attemptsLeft;
let gameOver = false; // Flag para controlar o estado do jogo

// 2. Referências aos elementos HTML
const palpiteInput = document.getElementById('palpiteInput');
const chutarBtn = document.getElementById('chutarBtn');
const mensagemJogo = document.getElementById('mensagemJogo');
const tentativasRestantesSpan = document.getElementById('tentativasRestantes');
const reiniciarBtn = document.getElementById('reiniciarBtn');

// 3. Função para Gerar o Número Secreto
function generateSecretNumber() {
    secretNumber = Math.floor(Math.random() * 100) + 1; // Número entre 1 e 100
    console.log('Número secreto (para depuração):', secretNumber); // Apenas para debug no console
}

// 4. Função para Atualizar as Tentativas Restantes na Interface
function updateAttemptsDisplay() {
    tentativasRestantesSpan.textContent = attemptsLeft;
}

// 5. Função para Iniciar/Reiniciar o Jogo
function initializeGame() {
    generateSecretNumber(); // Gera um novo número secreto
    attemptsLeft = maxAttempts; // Reseta o contador de tentativas
    gameOver = false; // O jogo não está mais terminado

    // Limpa mensagens e habilita/desabilita elementos
    mensagemJogo.textContent = 'Aguardando seu primeiro palpite...';
    palpiteInput.value = ''; // Limpa o campo de input
    palpiteInput.disabled = false; // Habilita o input
    chutarBtn.disabled = false; // Habilita o botão 'Chutar'
    reiniciarBtn.classList.add('hidden'); // Esconde o botão 'Reiniciar'

    updateAttemptsDisplay(); // Atualiza a exibição de tentativas
}

// 6. Função para Comparar o Palpite do Jogador
function checkGuess() {
    if (gameOver) { // Se o jogo já terminou, não faz nada
        return;
    }

    let palpite = parseInt(palpiteInput.value); // Pega o valor do input e converte para número

    // 6.1. Validação do Palpite
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagemJogo.textContent = 'Por favor, insira um número válido entre 1 e 100.';
        mensagemJogo.style.color = '#dc3545'; // Cor vermelha para erro
        palpiteInput.value = ''; // Limpa o campo
        return; // Sai da função, não decrementa tentativas para palpite inválido
    }

    // Reseta a cor da mensagem para a padrão após um erro
    mensagemJogo.style.color = '#333';

    // 6.2. Decrementa o contador de tentativas
    attemptsLeft--;
    updateAttemptsDisplay(); // Atualiza a exibição

    // 6.3. Compara o palpite com o número secreto
    if (palpite === secretNumber) {
        mensagemJogo.textContent = `🎉 Parabéns! Você acertou o número secreto (${secretNumber})!`;
        mensagemJogo.style.color = '#28a745'; // Cor verde para acerto
        endGame(true); // Termina o jogo com vitória
    } else if (attemptsLeft === 0) {
        mensagemJogo.textContent = `Game Over! Você perdeu! O número secreto era ${secretNumber}.`;
        mensagemJogo.style.color = '#dc3545'; // Cor vermelha para derrota
        endGame(false); // Termina o jogo com derrota
    } else if (palpite < secretNumber) {
        mensagemJogo.textContent = 'O número secreto é MAIOR. Tente novamente!';
    } else { // palpite > secretNumber
        mensagemJogo.textContent = 'O número secreto é MENOR. Tente novamente!';
    }

    palpiteInput.value = ''; // Limpa o campo de palpite para a próxima tentativa
    palpiteInput.focus(); // Coloca o cursor de volta no input para facilitar
}

// 7. Função para Terminar o Jogo
function endGame(win) {
    gameOver = true; // Define a flag de game over
    palpiteInput.disabled = true; // Desabilita o input
    chutarBtn.disabled = true; // Desabilita o botão 'Chutar'
    reiniciarBtn.classList.remove('hidden'); // Mostra o botão 'Reiniciar'

    // Opcional: Animação ou som para vitória/derrota
    if (win) {
        // Ex: disparar confetes
    } else {
        // Ex: exibir um triste emoji
    }
}

// 8. Event Listeners (O que acontece quando o usuário interage)
chutarBtn.addEventListener('click', checkGuess);
reiniciarBtn.addEventListener('click', initializeGame);

// Permite chutar apertando Enter no campo de input
palpiteInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Impede o comportamento padrão de submit do formulário
        chutarBtn.click(); // Simula o clique no botão
    }
});


// 9. Inicializa o jogo quando a página é carregada
window.onload = initializeGame;