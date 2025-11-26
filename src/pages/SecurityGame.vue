<script setup>
import { ref, computed } from 'vue';

const questions = ref([
  {
    text: "Какой пароль самый надёжный?",
    options: [
      { text: "123456", correct: false },
      { text: "password", correct: false },
      { text: "qwerty", correct: false },
      { text: "D0g@2023!", correct: true }
    ]
  },
  {
    text: "Какое действие безопасно?",
    options: [
      { text: "Открыть вложение от неизвестного отправителя", correct: false },
      { text: "Использовать один пароль на всех сайтах", correct: false },
      { text: "Обновить антивирус", correct: true },
      { text: "Скачать программу с пиратского сайта", correct: false }
    ]
  },
  {
    text: "Какой метод аутентификации самый безопасный?",
    options: [
      { text: "SMS-код", correct: false },
      { text: "Приложение-аутентификатор", correct: true },
      { text: "Секретный вопрос", correct: false },
      { text: "Почтовый код", correct: false }
    ]
  },
  {
    text: "Что делает ссылку подозрительной?",
    options: [
      { text: "Ошибки в доменном имени", correct: true },
      { text: "Короткий URL", correct: false },
      { text: "HTTPS в начале", correct: false },
      { text: "Официальный домен", correct: false }
    ]
  },
  {
    text: "Как часто нужно менять пароли?",
    options: [
      { text: "Каждую неделю", correct: false },
      { text: "Каждый месяц", correct: false },
      { text: "Только при утечке данных", correct: true },
      { text: "Никогда", correct: false }
    ]
  }
]);

const currentQuestionIndex = ref(0);
const selectedIndex = ref(null);
const correctAnswers = ref(0);
const showResult = ref(false);

const currentQuestion = computed(() => questions.value[currentQuestionIndex.value]);
const hasNextQuestion = computed(() => currentQuestionIndex.value < questions.value.length - 1);

function selectOption(index) {
  selectedIndex.value = index;
  showResult.value = true;
  
  if (currentQuestion.value.options[index].correct) {
    correctAnswers.value++;
  }
}

function nextQuestion() {
  currentQuestionIndex.value++;
  selectedIndex.value = null;
  showResult.value = false;
}

function restartGame() {
  currentQuestionIndex.value = 0;
  correctAnswers.value = 0;
  selectedIndex.value = null;
  showResult.value = false;
}
</script>

<template>
  <div class="game">
    <div class="security-game">
      <h2>🛡️ Защити сервер от хакеров!</h2>
      <p class="question">{{ currentQuestion.text }}</p>

      <div class="passwords">
        <button
            v-for="(option, i) in currentQuestion.options"
            :key="i"
            @click="selectOption(i)"
            :class="{
          'selected': selectedIndex === i,
          'correct': showResult && option.correct,
          'incorrect': showResult && !option.correct && selectedIndex === i
        }"
            :disabled="showResult"
        >
          {{ option.text }}
        </button>
      </div>

      <div class="progress">
        <progress :value="currentQuestionIndex + 1" :max="questions.length"></progress>
        <span>Вопрос {{ currentQuestionIndex + 1 }} из {{ questions.length }}</span>
      </div>

      <div class="score">Правильных ответов: {{ correctAnswers }}/{{ questions.length }}</div>

      <button
          v-if="showResult && hasNextQuestion"
          @click="nextQuestion"
          class="next-btn"
      >
        Следующий вопрос →
      </button>

      <div v-if="showResult && !hasNextQuestion" class="final-results">
        <h3>🎉 Тест завершён!</h3>
        <p>Ваш результат: {{ correctAnswers }} из {{ questions.length }}</p>
        <button @click="restartGame" class="restart-btn">Начать заново</button>
      </div>
    </div>
  </div>
</template>

<style scoped>

.security-game {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f9f9f9;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.question {
  font-size: 1.2rem;
  margin-bottom: 25px;
  color: #2c3e50;
  font-weight: 500;
}

.passwords {
  display: grid;
  gap: 12px;
  margin: 25px 0;
}

.passwords button {
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 1rem;
  text-align: left;
}

.passwords button:hover:not(:disabled) {
  border-color: #3498db;
  transform: translateY(-2px);
}

.passwords button.selected {
  background: #3498db;
  color: white;
  border-color: #3498db;
}

.passwords button.correct {
  background: #2ecc71;
  color: white;
  border-color: #2ecc71;
}

.passwords button.incorrect {
  background: #e74c3c;
  color: white;
  border-color: #e74c3c;
}

.passwords button:disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

.progress {
  margin: 25px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

progress {
  width: 100%;
  height: 10px;
  border-radius: 5px;
  margin-bottom: 5px;
}

progress::-webkit-progress-bar {
  background-color: #eee;
  border-radius: 5px;
}

progress::-webkit-progress-value {
  background-color: #3498db;
  border-radius: 5px;
}

.score {
  font-weight: bold;
  margin: 20px 0;
  font-size: 1.1rem;
  color: #2c3e50;
}

.next-btn, .restart-btn {
  background: #3498db;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 15px;
  transition: background 0.3s;
}

.next-btn:hover, .restart-btn:hover {
  background: #2980b9;
}

.final-results {
  margin-top: 30px;
  padding: 20px;
  background: #e8f4fc;
  border-radius: 8px;
}

.final-results h3 {
  color: #2c3e50;
  margin-top: 0;
}
</style>