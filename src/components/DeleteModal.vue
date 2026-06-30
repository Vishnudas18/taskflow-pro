<script setup>
import BaseButton from "./BaseButton.vue";

defineProps({
  taskTitle: String,
});

const emit = defineEmits(["confirm", "cancel"]);
</script>

<template>
  <div class="overlay">

    <div class="modal">

      <div class="icon">
        🗑️
      </div>

      <h2>Delete Task?</h2>

      <p>
        Are you sure you want to delete
        <strong>"{{ taskTitle }}"</strong>?
      </p>

      <p class="warning">
        This action cannot be undone.
      </p>

      <div class="buttons">

        <BaseButton
          bgColor="#64748b"
          @click="$emit('cancel')"
        >
          Cancel
        </BaseButton>

        <BaseButton
          variant="danger"
          @click="$emit('confirm')"
        >
          Delete
        </BaseButton>

      </div>

    </div>

  </div>
</template>

<style scoped>

.overlay{
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.55);
    backdrop-filter:blur(6px);
    display:flex;
    justify-content:center;
    align-items:center;
    z-index:999;
}

.modal{
    width:420px;
    background:white;
    border-radius:24px;
    padding:35px;
    text-align:center;
    box-shadow:0 30px 70px rgba(0,0,0,.25);
}

.icon{
    font-size:60px;
    margin-bottom:20px;
}

.modal h2{
    margin-bottom:12px;
}

.modal p{
    color:#64748b;
    line-height:1.6;
}

.warning{
    color:#dc2626;
    font-weight:600;
    margin-top:12px;
}

.buttons{
    display:flex;
    justify-content:center;
    gap:15px;
    margin-top:30px;
}

</style>