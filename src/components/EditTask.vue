<script setup>
import { reactive, watch } from "vue";

import BaseInput from "./BaseInput.vue";
import BaseSelect from "./BaseSelect.vue";
import BaseButton from "./BaseButton.vue";

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits([
  "update",
  "close",
]);

const form = reactive({
  id: null,
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
});

watch(
  () => props.task,
  (task) => {

    if (!task) return;

    form.id = task.id;
    form.title = task.title;
    form.description = task.description;
    form.priority = task.priority;
    form.status = task.status;
    form.dueDate = task.dueDate;

  },
  {
    immediate: true,
  }
);

const updateTask = () => {

  if (!form.title.trim()) return;

  emit("update", {
    ...form,
  });

};

const closeModal = () => {
  emit("close");
};
</script>

<template>

<div class="overlay">

    <div class="modal">

        <div class="header">

            <div>

                <h2>✏️ Edit Task</h2>

                <p>Update task information</p>

            </div>

            <button
                class="close-btn"
                @click="closeModal"
            >
                ✕
            </button>

        </div>

        <div class="body">

            <BaseInput
                v-model="form.title"
                placeholder="Task Title"
            />

            <BaseInput
                v-model="form.description"
                placeholder="Task Description"
            />

            <div class="row">

                <BaseSelect
                    v-model="form.priority"
                >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </BaseSelect>

                <BaseSelect
                    v-model="form.status"
                >
                    <option>Pending</option>
                    <option>Completed</option>
                </BaseSelect>

            </div>

            <BaseInput
                type="date"
                v-model="form.dueDate"
            />

        </div>

        <div class="footer">

            <BaseButton
                variant="danger"
                @click="closeModal"
            >
                Cancel
            </BaseButton>

            <BaseButton
                @click="updateTask"
            >
                💾 Update Task
            </BaseButton>

        </div>

    </div>

</div>

</template>

<style scoped>

.overlay{

    position:fixed;

    inset:0;

    background:rgba(15,23,42,.6);

    backdrop-filter:blur(6px);

    display:flex;

    justify-content:center;

    align-items:center;

    z-index:1000;

}

.modal{

    width:95%;

    max-width:650px;

    background:white;

    border-radius:22px;

    overflow:hidden;

    box-shadow:0 25px 60px rgba(0,0,0,.25);

}

.header{

    display:flex;

    justify-content:space-between;

    align-items:center;

    padding:25px 30px;

    background:#2563eb;

    color:white;

}

.header h2{

    margin:0;

}

.header p{

    margin-top:8px;

    opacity:.9;

}

.close-btn{

    width:42px;

    height:42px;

    border:none;

    border-radius:50%;

    background:rgba(255,255,255,.2);

    color:white;

    font-size:18px;

    cursor:pointer;

}

.body{

    padding:30px;

    display:flex;

    flex-direction:column;

    gap:20px;

}

.row{

    display:grid;

    grid-template-columns:1fr 1fr;

    gap:20px;

}

.footer{

    padding:25px 30px;

    display:flex;

    justify-content:flex-end;

    gap:15px;

    border-top:1px solid #e2e8f0;

}

@media(max-width:768px){

.row{

    grid-template-columns:1fr;

}

.footer{

    flex-direction:column;

}

}

</style>