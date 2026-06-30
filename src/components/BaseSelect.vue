<script setup>
defineOptions({
  inheritAttrs: false,
});

const model = defineModel();
</script>

<template>
  <select
    v-model="model"
    class="base-select"
    v-bind="$attrs"
  >
    <slot />
  </select>
</template>

<style scoped>

.base-select{

    width:100%;

    padding:14px 18px;

    border:2px solid #e2e8f0;

    border-radius:14px;

    background:white;

    font-size:15px;

    color:#1e293b;

    outline:none;

    cursor:pointer;

    transition:.3s;

    box-sizing:border-box;

}

.base-select:focus{

    border-color:#2563eb;

    box-shadow:0 0 0 4px rgba(37,99,235,.15);

}

</style>