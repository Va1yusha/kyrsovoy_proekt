<template>
  <div class="app">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
</script>

<style>
/* Глобальные стили */
body {
  background-color: #B13CFF;
}

* {
  margin: 0 ;
  padding: 0;
  font-family: 'Rubik', sans-serif;
}

.game{
  display: flex;
  justify-content: center;
  align-items: center;
  height: 990px;
}
</style>