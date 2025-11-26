<script setup>
import { ref, computed } from 'vue';

const decimalNumber = ref(5);
const userBits = ref(['0', '0', '0', '0']);
const message = ref('');

const bits = computed(() => [...userBits.value].reverse());

function toggleBit(index) {
  const realIndex = userBits.value.length - 1 - index;
  userBits.value[realIndex] = userBits.value[realIndex] === '0' ? '1' : '0';
}

function checkAnswer() {
  const userAnswer = parseInt(userBits.value.join(''), 2);
  if (userAnswer === decimalNumber.value) {
    message.value = '✅ Верно!';
  } else {
    message.value = '❌ Неправильно, попробуй еще!';
  }
}

function newQuestion() {
  decimalNumber.value = Math.floor(Math.random() * 16);
  userBits.value = ['0', '0', '0', '0'];
  message.value = '';
}
</script>

<template>
  <div class="game">
    <div class="binary-game">
      <h1>Бинарный переводчик</h1>
      <p>Переведи число {{ decimalNumber }} в двоичное:</p>
      <div class="bits">
        <button
            v-for="(bit, index) in bits"
            :key="index"
            @click="toggleBit(index)"
            :class="{ active: bit === '1' }"
        >
          {{ bit }}
        </button>
      </div>
      <button @click="checkAnswer" class="check-btn">Проверить</button>
      <p v-if="message" class="message">{{ message }}</p>
      <button @click="newQuestion" class="new-btn">Новое число</button>
    </div>
  </div>
</template>

<style scoped>

.binary-game {
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
}
.bits {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 20px 0;
}
.bits button {
  width: 50px;
  height: 50px;
  font-size: 20px;
  border: 2px solid #333;
  background: #f0f0f0;
  cursor: pointer;
}
.bits button.active {
  background: #4CAF50;
  color: white;
}
.check-btn, .new-btn {
  margin: 10px;
  padding: 10px 20px;
  font-size: 16px;
}
.message {
  font-size: 20px;
  margin: 15px 0;
}
</style>