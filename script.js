const coin = document.getElementById('coin');
const flipButton = document.getElementById('flip-button');
const resultDiv = document.getElementById('result');
const leftZone = document.getElementById('left-zone');
const rightZone = document.getElementById('right-zone');

let forceResult = null; // 'heads', 'tails', or null

leftZone.addEventListener('click', () => {
    forceResult = 'heads';
    showHint('');
});

rightZone.addEventListener('click', () => {
    forceResult = 'tails';
    showHint('');
});

flipButton.addEventListener('click', () => {
    flipCoin();
});

function flipCoin() {
    const isHeads = forceResult === 'heads' || (forceResult !== 'tails' && Math.random() < 0.5);
    forceResult = null; // Сброс после использования

    // Воспроизведение звука
    playFlipSound();

    // Запуск 4D-анимации: вращение по Y и X для эффекта глубины
    const rotationsY = 5 + (isHeads ? 0 : 0.5); // 5 полных оборотов для орла, 5.5 для решки
    const rotationsX = 2 + (Math.random() * 2); // Случайное вращение по X для 4D-эффекта
    coin.style.transform = `rotateY(${rotationsY * 360}deg) rotateX(${rotationsX * 360}deg) scale(1.2)`;

    setTimeout(() => {
        // Сброс трансформа для следующего броска с плавным возвратом
        coin.style.transform = isHeads ? 'rotateY(0deg) rotateX(0deg) scale(1)' : 'rotateY(180deg) rotateX(0deg) scale(1)';
        resultDiv.textContent = isHeads ? 'Орел!' : 'Решка!';
        resultDiv.classList.add('show');
        setTimeout(() => {
            resultDiv.classList.remove('show');
        }, 2500);
    }, 2000);
}

function playFlipSound() {
    // Создание простого звука броска монеты с помощью Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(300, audioContext.currentTime + 0.15);

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.15);
}

function showHint(message) {
    const hint = document.querySelector('.hint');
    hint.textContent = message;
    hint.style.opacity = '1';
    setTimeout(() => {
        hint.style.opacity = '0.7';
    }, 1000);
}