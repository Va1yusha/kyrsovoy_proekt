<template>
  <div class="game-page">
    <div class="greeting">
      <h2>Игры</h2>
      <p>Развиваем логику, креативность и IT-навыки</p>
    </div>
    <section class="game-card">
      <article>
        <img src="../assets/img/Bug.jpg" alt="Bug">
        <div>
          <h2>Bug</h2>
          <p>Игра на поиск и поимку багов.<br>
            Цель — найти все баги за минимальное время.</p>
          <button><a href="/Bug">Играть</a></button>
        </div>
      </article>
      <article>
        <img src="../assets/img/BinaryGame.jpg" alt="BinaryGame">
        <div>
          <h2>BinaryGame</h2>
          <p>Игра на перевод чисел из десятичной системы в двоичную. <br>
            Нужно правильно расставить биты (0 и 1) и проверить ответ.</p>
          <button><a href="/BinaryGame">Играть</a></button>
        </div>
      </article>
      <article>
        <img src="../assets/img/BinaryStars.jpg" alt="BinaryStars">
        <div>
          <h2>BinaryStars</h2>
          <p>Игра на составление чисел в двоичной системе с использованием степеней двойки. <br>
            Цель — собрать заданное число.</p>
          <button><a href="/BinaryStars">Играть</a></button>
        </div>
      </article>
      <article>
        <img src="../assets/img/MemoryGame.jpg" alt="MemoryGame">
        <div>
          <h2>MemoryGame</h2>
          <p>Игра на сопоставление парных HTML-тегов. Нужно правильно соединить открывающие и закрывающие теги.

          </p>
          <button><a href="/MemoryGame">Играть</a></button>
        </div>
      </article>
      <article>
        <img src="../assets/img/Quiz.jpg" alt="Quiz">
        <div>
          <h2>Quiz</h2>
          <p>Викторина с вопросами о базовых IT-понятиях, например, о языках программирования. <br>
            Цель — правильно ответить на все вопросы.</p>
          <button><a href="/Quiz">Играть</a></button>
        </div>
      </article>
      <article>
        <img src="../assets/img/SecurityGame.jpg" alt="SecurityGame">
        <div>
          <h2>SecurityGame</h2>
          <p>Игра на выбор самого надежного пароля из предложенных вариантов. <br>
            Помогает понять основы кибербезопасности.</p>
          <button><a href="/SecurityGame">Играть</a></button>
        </div>
      </article>
    </section>
  </div>
</template>

<script setup>

</script>

<style>
.game-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 150px;
}
.greeting {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 990px;
}

.greeting h2 {
  font-size: 100px;
  color: white;
}

.greeting p {
  font-size: 20px;
  color: white;
}

.game-card {
  gap: 60px;
  width: 1540px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.game-card article {
  background-color: #170E1F;
  border-radius: 80px;
  display: flex;
  flex-direction: column;
  padding: 50px;
  width: fit-content;
  height: 720px;
}

.game-card img {
  width: 370px;
  height: 470px;
  border-radius: 50px;
}

.game-card div {
  height: 35%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.game-card h2 {
  margin-top: 10px;
  color: white;
  font-size: 48px;
}

.game-card p {
  color: white;
  font-size: 16px;
  width: 370px;
}

.game-card a {
  text-decoration: none;
  color: white;
}

.game-card button {
  max-width: min-content;
  font-size: 16px;
  padding: 16px 50px;
  color: white;
  background-color: #B13CFF;
  border: none;
  border-radius: 30px;
}
</style>