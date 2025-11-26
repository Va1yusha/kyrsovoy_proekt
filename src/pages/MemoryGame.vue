<script setup>
import { ref, onMounted } from 'vue';

const cardPairs = [
  ['<div>', '</div>'],
  ['<p>', '</p>'],
  ['<span>', '</span>'],
  ['<nav>', '</nav>'],
  ['<body>', '</body>'],
  ['<button>', '</button>'],
];

const cards = ref([]);
const flippedCards = ref([]);
const tries = ref(0);
let lockBoard = false;

function initializeGame() {
  cards.value = [];
  cardPairs.flat().forEach((value, index) => {
    cards.value.push({
      id: index,
      value,
      flipped: false,
      matched: false
    });
  });
  shuffleCards();
}

function shuffleCards() {
  cards.value = cards.value.sort(() => Math.random() - 0.5);
}

function flipCard(index) {
  if (lockBoard || cards.value[index].flipped || cards.value[index].matched) return;

  cards.value[index].flipped = true;
  flippedCards.value.push(index);

  if (flippedCards.value.length === 2) {
    tries.value++;
    checkForMatch();
  }
}

function checkForMatch() {
  const [firstIndex, secondIndex] = flippedCards.value;
  const firstCard = cards.value[firstIndex];
  const secondCard = cards.value[secondIndex];

  const isMatch = firstCard.value.replace('/', '') === secondCard.value.replace('/', '');

  if (isMatch) {
    firstCard.matched = true;
    secondCard.matched = true;
  }

  lockBoard = true;
  setTimeout(() => {
    if (!isMatch) {
      firstCard.flipped = false;
      secondCard.flipped = false;
    }
    flippedCards.value = [];
    lockBoard = false;
  }, 1000);
}

function resetGame() {
  tries.value = 0;
  initializeGame();
}

onMounted(initializeGame);
</script>

<template>
  <div class="game">
    <div class="memory-game">
      <h1>Найди парные теги</h1>
      <div class="cards">
        <div
            v-for="(card, index) in cards"
            :key="index"
            class="card"
            :class="{ flipped: card.flipped, matched: card.matched }"
            @click="flipCard(index)"
        >
          {{ card.flipped || card.matched ? card.value : '?' }}
        </div>
      </div>
      <p>Попытки: {{ tries }}</p>
      <button @click="resetGame">Начать заново</button>
    </div>
  </div>
</template>

<style scoped>

.memory-game {
  width: 800px;
  margin: 0 auto;
  text-align: center;
}
.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin: 20px auto;
}
.card {
  height: 80px;
  background: #3498db;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}
.card.flipped {
  background: #f1c40f;
  color: #2c3e50;
}
.card.matched {
  background: #2ecc71;
  cursor: default;
}
button {
  margin-top: 20px;
  padding: 10px 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>