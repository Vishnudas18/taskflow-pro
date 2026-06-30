<script setup>
import BaseInput from "./BaseInput.vue";
import useTasks from "../composables/useTask.js";

const { search } = useTasks();
</script>

<template>
  <div class="search-wrapper">
    <BaseInput
      v-model="search"
      placeholder="Search by title, description, priority, status..."
      aria-label="Search tasks"
    />
  </div>
</template>

<style scoped>
.search-wrapper {
  width: 100%;
}
</style>