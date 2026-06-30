<script setup>
defineOptions({
  inheritAttrs: false,
});

const model = defineModel();

defineProps({
  type: {
    type: String,
    default: "text",
  },

  placeholder: {
    type: String,
    default: "",
  },
});
</script>

<template>
  <input
    v-model="model"
    :type="type"
    :placeholder="placeholder"
    class="base-input"
    v-bind="$attrs"
  />
</template>

<style scoped>
.base-input {
  width: 100%;

  padding: 14px 18px;

  border: 2px solid #e2e8f0;

  border-radius: 14px;

  font-size: 15px;

  outline: none;

  transition: 0.3s;

  background: white;

  color: #1e293b;

  box-sizing: border-box;
}

.base-input::placeholder {
  color: #94a3b8;
}

.base-input:focus {
  border-color: #2563eb;

  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.15);
}
</style>