<template>
  <div class="home-page">
    <div class="greeting">
      <h2>BitKids</h2>
      <p>Присоединяйся к BitKids и стань самым умным исследователем цифрового мира!</p>
    </div>
    <div class="popular">
      <h2>Популярная Игра</h2>
      <div class="designer">
        <div class="content">
          <div>
            <h2>Bug</h2>
            <p>Игра на поиск и поимку багов.<br>
              Цель — найти все баги за минимальное время.</p>
            <button onclick="document.location='/bug'">Играть</button>
          </div>
          <img src="../assets/img/BugHome.jpg" alt="Bug">
        </div>
      </div>
    </div>
    <div class="about">
      <h2>Что такое BitKids?</h2>
      <p>BitKids – играй, учись, программируй!<br>
        BitKids – это увлекательный мир мини-игр по IT для детей, где каждый ребёнок<br>
        может освоить основы программирования, логики и цифровых технологий в<br>
        игровой форме. Простые головоломки, весёлые задания и интерактивные уроки<br>
        помогут юным гениям сделать первые шаги в мире кода!</p>
    </div>
  </div>
</template>

<script setup>
import Bug from "@/pages/Bug.vue";
</script>

<style scoped>
.designer {
  height: 720px;
  width: 1540px;
}

.content {
  display: flex;
  background-color: #170E1F;
  border-radius: 80px;
  justify-content: space-between;
  padding: 110px 160px;
}

.content > div {
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  padding: 130px 0;
}

.content h2 {
  font-size: 56px;
  color: white;
}

.content p {
  font-size: 16px;
  color: white;
}

.content button {
  font-size: 16px;
  padding: 15px 50px;
  background-color: #B13CFF;
  color: white;
  border-radius: 80px;
  border: none;
  max-width: min-content;
}

.content img {
  width: 700px;
  height: 500px;
  border-radius: 80px;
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

.popular {
  height: 1080px;
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.popular > h2 {
  font-size: 48px;
  color: white;
  margin-bottom: 20px;
}

.about {
  gap: 10px;
  display: flex;
  height: 1080px;
  align-items: center;
  flex-direction: column;
  justify-content: center;
}

.about h2 {
  font-size: 64px;
  color: white;
}

.about p {
  font-size: 24px;
  text-align: center;
  color: white;
  line-height: 40px;
}
</style>