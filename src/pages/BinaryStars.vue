<script setup>
import { ref, computed, onMounted } from 'vue';

const bits = ref(Array(8).fill(false));
const targetNumber = ref(0);
const highScore = ref(0);

onMounted(() => {
  generateNewNumber();
});

const currentNumber = computed(() => {
  return bits.value.reduce((acc, val, idx) => {
    return acc + (val ? Math.pow(2, 7 - idx) : 0);
  }, 0);
});

const binaryString = computed(() => {
  return bits.value.map(b => b ? '1' : '0').join('');
});

function toggleBit(index) {
  bits.value[index] = !bits.value[index];
}

function generateNewNumber() {
  targetNumber.value = Math.floor(Math.random() * 256);
  bits.value = Array(8).fill(false);
}

function checkSolution() {
  if (currentNumber.value === targetNumber.value) {
    highScore.value += 10;
    alert('Правильно!');
    generateNewNumber();
  } else {
    alert(`Неверно! Попробуй ещё.`);
  }
}
</script>

<template>
  <div class="game">
    <div class="binary-game">
      <h2>🌟 Бинарные звёзды</h2>
      <p>Собери число {{ targetNumber }} в двоичной системе</p>

      <div class="bits-grid">
        <div v-for="(bit, i) in bits"
             :key="i"
             class="bit"
             :class="{ 'active': bit }"
             @click="toggleBit(i)">
          2<sup>{{ 7-i }}</sup>
        </div>
      </div>

      <div class="current-number">
        Текущее: {{ currentNumber }} ({{ binaryString }})
      </div>

      <button @click="checkSolution" class="check-btn">Проверить</button>
      <div class="score">Рекорд: {{ highScore }}</div>
    </div>
  </div>
</template>

<style scoped>

.binary-game {
  font-family: 'Courier New', monospace;
  max-width: 500px;
  margin: 0 auto;
  text-align: center;
}

.bits-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 5px;
  margin: 20px 0;
}

.bit {
  background: #2c3e50;
  color: white;
  padding: 15px 0;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;
}

.bit.active {
  background: #f39c12;
  transform: scale(1.05);
}

.current-number {
  margin: 20px 0;
  font-size: 18px;
  font-weight: bold;
}

.check-btn {
  background: #3498db;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

.check-btn:hover {
  background: #2980b9;
}
</style>