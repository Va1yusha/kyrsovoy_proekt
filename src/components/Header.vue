<template>
  <header>
    <img src="../assets/icons/BitKids.png" alt="">
    <nav>
      <router-link to="/">Главная</router-link>
      <router-link to="/game">Игры</router-link>
      <router-link to="/profile">Профиль</router-link>

    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { LocalStorageService } from '../utils/localStorageService';

const isAuthenticated = computed(() => LocalStorageService.isAuthenticated());
</script>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 90px;
  padding: 0px 40px;
}

nav {
  display: flex;
  gap: 30px;
}

nav a {
  font-size: 20px;
  text-decoration: none;
  color: white;
}
</style>