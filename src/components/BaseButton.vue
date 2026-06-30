<script setup>
defineOptions({
  inheritAttrs: false,
});

defineProps({
  type: {
    type: String,
    default: "button",
  },
  variant: {
    type: String,
    default: "primary",
  },
  fullWidth: Boolean,
  bgColor: {
    type: String,
    default: "",
  },
});
</script>

<template>
  <button
    class="btn"
    :type="type"
    :class="[`btn-${variant}`, { 'btn-full': fullWidth }]"
    :style="bgColor ? { background: bgColor } : {}"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  border: none;
  padding: 14px 28px;
  border-radius: 14px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: 0.3s;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background: #2563eb;
  color: white;
}

.btn-danger {
  background: #dc2626;
  color: white;
}

.btn-success {
  background: #16a34a;
  color: white;
}

.btn-full {
  width: 100%;
}
</style>