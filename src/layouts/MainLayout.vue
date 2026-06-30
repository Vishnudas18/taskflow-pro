<script setup>
import Navbar from "../components/Navbar.vue";
import { RouterView } from "vue-router";
</script>

<template>
  <Navbar />

  <main class="page-content">
    <RouterView />
  </main>
</template>

<style scoped>
.page-content {
  width: 92%;
  max-width: 1400px;
  margin: 40px auto;
}
</style>