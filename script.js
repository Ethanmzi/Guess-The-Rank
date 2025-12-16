// --- CONFIGURATION DU JEU ---
// IMPORTANT : Les chemins doivent correspondre à ton dossier "assets/videos/"
const clipsData = [
    { file: 'assets/videos/clip1.mp4', answer: 'gold' },      // Change 'gold' par le vrai rang
    { file: 'assets/videos/clip2.mp4', answer: 'diamond' },   // Change 'diamond' par le vrai rang
    { file: 'assets/videos/clip3.mp4', answer: 'iron' },
    { file: 'assets/videos/clip4.mp4', answer: 'challenger' },
    { file: 'assets/videos/clip5.mp4', answer: 'silver' }
];

// --- VARIABLES ---
let currentClipIndex = 0;
let score = 0;

// Sélection des éléments HTML
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

const playBtn = document.getElementById('play-lol');
const gameInterface = document.getElementById('game-interface');
const quitBtn = document.getElementById('quit-game');
const videoPlayer = document.getElementById('game-video');
const rankButtons = document.querySelectorAll('.rank-btn');
const resultOverlay = document.getElementById('result-overlay');
const nextBtn = document.getElementById('next-clip-btn');

const resultTitle = document.getElementById('result-title');
const rankImage = document.getElementById('rank-image');
const trueRankText = document.getElementById('true-rank-text');
const scoreDisplay = document.getElementById('score');

// --- MENU BURGER ---
burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle'); // On remet le burger à l'état initial
    });
});

// --- LOGIQUE DU JEU ---

// 1. Démarrer le jeu
playBtn.addEventListener('click', () => {
    gameInterface.classList.remove('hidden');
    currentClipIndex = 0;
    score = 0;
    scoreDisplay.textContent = score;
    loadClip(currentClipIndex);
});

// 2. Quitter le jeu
quitBtn.addEventListener('click', () => {
    videoPlayer.pause();
    gameInterface.classList.add('hidden');
});

// 3. Charger un clip
function loadClip(index) {
    // Si on a fini tous les clips
    if (index >= clipsData.length) {
        endGame();
        return;
    }
    
    // Cacher le résultat précédent
    resultOverlay.classList.add('result-hidden');
    
    // Charger la vidéo (Le chemin est déjà défini dans clipsData avec 'assets/videos/...')
    videoPlayer.src = clipsData[index].file;
    videoPlayer.play();
}

// 4. Vérifier la réponse
rankButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Utilise currentTarget au lieu de target pour bien cibler le BOUTON et non l'image
        const selectedRank = e.currentTarget.getAttribute('data-rank');
        const correctRank = clipsData[currentClipIndex].answer;
        
        checkAnswer(selectedRank, correctRank);
    });
});

function checkAnswer(selected, correct) {
    videoPlayer.pause(); // Stop la vidéo

    // --- C'EST ICI QUE JE CHANGE LE CHEMIN POUR LES IMAGES ---
    // On va chercher l'image dans assets/ranks/
    rankImage.src = `assets/ranks/${correct}.webp`; 
    trueRankText.textContent = "C'était " + correct.toUpperCase();

    // Logique Win/Lose
    if (selected === correct) {
        score++;
        scoreDisplay.textContent = score;
        resultTitle.textContent = "GG ! BIEN JOUÉ";
        resultTitle.className = "text-win";
    } else {
        resultTitle.textContent = "DOMMAGE !";
        resultTitle.className = "text-lose";
    }

    // Afficher l'écran de résultat
    resultOverlay.classList.remove('result-hidden');
}

// 5. Clip suivant
nextBtn.addEventListener('click', () => {
    currentClipIndex++;
    loadClip(currentClipIndex);
});

// Sélection des nouveaux éléments (Ajoute ça avec tes autres const au début ou juste ici)
const endScreen = document.getElementById('end-screen');
const finalScoreNumber = document.getElementById('final-score-number');
const finalMessage = document.getElementById('final-message');
const restartBtn = document.getElementById('restart-btn');
const quitFinalBtn = document.getElementById('quit-final-btn');

// ... (Fonctions loadClip, checkAnswer, etc. inchangées) ...

// --- MODIFICATION DE LA FONCTION ENDGAME ---
function endGame() {
    // 1. Mettre à jour le texte du score
    finalScoreNumber.textContent = score;

    // 2. Message personnalisé selon le score
    if (score === 5) {
        finalMessage.textContent = "INCROYABLE ! TU ES CHALLENGER ?";
        finalMessage.style.color = "#fbbf24"; // Or
    } else if (score >= 3) {
        finalMessage.textContent = "Bien joué ! Tu as du potentiel.";
        finalMessage.style.color = "#38bdf8"; // Bleu
    } else {
        finalMessage.textContent = "Aïe... Retourne en normal game !";
        finalMessage.style.color = "#f87171"; // Rouge
    }

    // 3. Afficher l'écran de fin (en enlevant la classe hidden)
    endScreen.classList.remove('result-hidden');
}

// --- LOGIQUE POUR REJOUER ---

restartBtn.addEventListener('click', () => {
    // Cacher l'écran de fin
    endScreen.classList.add('result-hidden');
    
    // Reset des variables
    currentClipIndex = 0;
    score = 0;
    scoreDisplay.textContent = score;
    
    // Relancer le premier clip
    loadClip(currentClipIndex);
});

quitFinalBtn.addEventListener('click', () => {
    // Cacher l'écran de fin
    endScreen.classList.add('result-hidden');
    // Cacher l'interface de jeu complète
    gameInterface.classList.add('hidden');
    // Couper la vidéo au cas où
    videoPlayer.pause();
});