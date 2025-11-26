<template>
  <div class="footer">
    <div>
      <div class="site">
        <h2>BitKids</h2>
        <img src="../assets/icons/BitKids.png" alt="">
      </div>
      <p>Бесплатные игры для всех</p>
      <div class="social">
        <img src="../assets/icons/inst.png" alt="">
        <img src="../assets/icons/tiktok.png" alt="">
        <img src="../assets/icons/e-mail.png" alt="">
        <img src="../assets/icons/youtube.png" alt="">
      </div>
      <p>Авторское право BitKids © 2025. Все права защищены.</p>
    </div>
    <nav>
      <ul>
        <li>Главная</li>
        <li>Игры</li>
        <li>Условия предоставления услуг</li>
        <li>Политика конфиденциальности</li>
      </ul>
    </nav>
  </div>
</template>

<script setup>

</script>

<style scoped>
.footer {
  padding: 0px 320px;
  height: 300px;
  background-color: #170E1F;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer > div {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.site {
  display: flex;
  align-items: center;
  gap: 15px;
  color: white;
}

.social {
  display: flex;
  gap: 22px;
}

nav ul{
  display: flex;
  flex-direction: column;
  gap: 22px;
}

nav li {
  color: white;
  text-decoration: none;
  display: flex;
}

p {
  color: white;
  font-size: 14px;
}
</style>