<script setup>
import { reactive } from "vue";

import BaseInput from "./BaseInput.vue";
import BaseSelect from "./BaseSelect.vue";
import BaseButton from "./BaseButton.vue";

const emit = defineEmits(["add"]);

const form = reactive({
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
});

const submitTask = () => {
  if (
    !form.title.trim() ||
    !form.description.trim() ||
    !form.dueDate
  ) {
    alert("Please fill all fields.");
    return;
  }

  emit("add", { ...form });

  form.title = "";
  form.description = "";
  form.priority = "Medium";
  form.status = "Pending";
  form.dueDate = "";
};
</script>

<template>
  <div class="task-form">

    <h2>Create New Task</h2>

    <BaseInput
      v-model="form.title"
      placeholder="Task Title"
    />

    <BaseInput
      v-model="form.description"
      placeholder="Task Description"
    />

    <div class="row">

      <BaseSelect v-model="form.priority">
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </BaseSelect>

      <BaseSelect v-model="form.status">
        <option>Pending</option>
        <option>Completed</option>
      </BaseSelect>

    </div>

    <BaseInput
      type="date"
      v-model="form.dueDate"
    />

    <BaseButton
      fullWidth
      @click="submitTask"
    >
      ➕ Add Task
    </BaseButton>

  </div>
</template>

<style scoped>

.task-form{

    background:white;

    padding:30px;

    border-radius:22px;

    display:flex;

    flex-direction:column;

    gap:20px;

    box-shadow:0 15px 35px rgba(0,0,0,.08);

    margin:30px 0;

}

.task-form h2{

    margin:0;

    color:#1e293b;

}

.row{

    display:grid;

    grid-template-columns:1fr 1fr;

    gap:18px;

}

@media(max-width:768px){

.row{

    grid-template-columns:1fr;

}

}

</style>