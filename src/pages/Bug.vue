<template>
  <div class="game">
    <div class="game-container">
      <h1>Поймано багов: {{ score }}</h1>
      <div class="game-area" ref="gameArea" @click="handleClick">
        <transition name="fade">
          <div
              v-if="bugVisible"
              class="bug"
              :style="bugStyle"
          >🐛</div>
        </transition>
      </div>
      <p class="timer">Время: {{ formattedTime }}</p>
      <button @click="startGame" class="restart-btn">
        {{ gameActive ? 'Перезапустить' : 'Начать игру' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';

// Состояние игры
const score = ref(0);
const bugVisible = ref(false);
const timeLeft = ref(30);
const gameActive = ref(false);
const gameArea = ref(null);
const bugPosition = ref({ x: 0, y: 0 });

// Таймеры
let bugTimer = null;
let gameTimer = null;
let hideBugTimer = null;

// Форматирование времени (00:30)
const formattedTime = computed(() => {
  const minutes = Math.floor(timeLeft.value / 60);
  const seconds = timeLeft.value % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
});

// Стиль для позиционирования бага
const bugStyle = computed(() => ({
  left: `${bugPosition.value.x}px`,
  top: `${bugPosition.value.y}px`,
}));

// Генерация случайной позиции бага
function getRandomPosition() {
  if (!gameArea.value) return { x: 50, y: 50 };
  
  const maxX = gameArea.value.clientWidth - 60;
  const maxY = gameArea.value.clientHeight - 60;
  
  return {
    x: Math.max(0, Math.floor(Math.random() * maxX)),
    y: Math.max(0, Math.floor(Math.random() * maxY))
  };
}

// Показать бага
function showBug() {
  if (!gameActive.value) return;
  
  clearTimeout(hideBugTimer);
  bugPosition.value = getRandomPosition();
  bugVisible.value = true;
  
  // Автоматическое скрытие бага через 1 секунду
  hideBugTimer = setTimeout(() => {
    bugVisible.value = false;
  }, 1000);
}

// Обработка клика
function handleClick(event) {
  if (!gameActive.value || !bugVisible.value) return;
  
  const clickedBug = event.target.classList.contains('bug');
  if (clickedBug) {
    score.value++;
    bugVisible.value = false;
    clearTimeout(hideBugTimer);
    showBug(); // Показать нового бага сразу после попадания
  }
}

// Завершение игры
function endGame() {
  gameActive.value = false;
  bugVisible.value = false;
  
  clearInterval(bugTimer);
  clearInterval(gameTimer);
  clearTimeout(hideBugTimer);
  
  alert(`Игра окончена! Вы поймали ${score.value} багов!`);
}

// Запуск игры
function startGame() {
  // Сброс состояния
  endGame();
  
  score.value = 0;
  timeLeft.value = 30;
  gameActive.value = true;
  
  // Показать первого бага
  showBug();
  
  // Интервал появления багов (каждые 1.5 секунды)
  bugTimer = setInterval(showBug, 1500);
  
  // Таймер игры
  gameTimer = setInterval(() => {
    timeLeft.value--;
    
    if (timeLeft.value <= 0) {
      endGame();
    }
  }, 1000);
}

// Очистка при размонтировании
onUnmounted(endGame);
</script>

<style>
.game-container {
  text-align: center;
  margin: 20px auto;
  max-width: 600px;
  font-family: 'Arial', sans-serif;
}

.game-area {
  position: relative;
  width: 100%;
  height: 300px;
  margin: 20px auto;
  border: 2px solid #42b983;
  border-radius: 10px;
  background-color: #f0f8ff;
  overflow: hidden;
}

.bug {
  position: absolute;
  font-size: 50px;
  cursor: pointer;
  width: 60px;
  height: 60px;
  user-select: none;
  transition: transform 0.2s;
}

.bug:hover {
  transform: scale(1.1);
}

.timer {
  font-size: 24px;
  font-weight: bold;
  margin: 15px 0;
  color: #2c3e50;
}

.restart-btn {
  padding: 12px 24px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.restart-btn:hover {
  background-color: #3aa876;
}

/* Анимации */
.fade-enter-active {
  animation: bounce-in 0.5s;
}
.fade-leave-active {
  animation: bounce-in 0.5s reverse;
}
@keyframes bounce-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}
</style>