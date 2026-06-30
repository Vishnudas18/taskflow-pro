<script setup>
import { ref } from "vue";

import BaseButton from "../components/BaseButton.vue";
import TaskForm from "../components/TaskForm.vue";
import EditTask from "../components/EditTask.vue";
import DeleteModal from "../components/DeleteModal.vue";
import SearchBar from "../components/SearchBar.vue";
import TaskCard from "../components/TaskCard.vue";

import useTasks from "../composables/useTask.js";

const {
  filteredTasks,
  search,
  addTask,
  updateTask,
  deleteTask,
} = useTasks();

/* -----------------------------
   Add Task
------------------------------*/

const showTaskForm = ref(false);

const handleAddTask = (task) => {
  addTask(task);
  showTaskForm.value = false;
};

/* -----------------------------
   Edit Task
------------------------------*/

const showEditForm = ref(false);
const selectedTask = ref(null);

const handleEditTask = (task) => {
  selectedTask.value = { ...task };
  showEditForm.value = true;
};

const handleUpdateTask = (updatedTask) => {
  updateTask(updatedTask);

  showEditForm.value = false;
  selectedTask.value = null;
};

const closeEditForm = () => {
  showEditForm.value = false;
  selectedTask.value = null;
};

/* -----------------------------
   Delete Task
------------------------------*/

const showDeleteModal = ref(false);

const deleteTaskId = ref(null);

const deleteTaskTitle = ref("");

const openDeleteModal = (task) => {
  deleteTaskId.value = task.id;
  deleteTaskTitle.value = task.title;

  showDeleteModal.value = true;
};

const confirmDelete = () => {
  deleteTask(deleteTaskId.value);

  showDeleteModal.value = false;

  deleteTaskId.value = null;
  deleteTaskTitle.value = "";
};

const closeDeleteModal = () => {
  showDeleteModal.value = false;

  deleteTaskId.value = null;
  deleteTaskTitle.value = "";
};
</script>

<template>
  <section class="tasks-page">

    <!-- Header -->

    <div class="page-header">

      <div>

        <p class="subtitle">
          Task Management
        </p>

        <h1>
          Manage Your Tasks
        </h1>

        <p class="description">
          Create, organize and manage all your tasks from one place.
        </p>

      </div>

      <BaseButton
        @click="showTaskForm = !showTaskForm"
      >
        {{ showTaskForm ? "Close Form" : "+ Add Task" }}
      </BaseButton>

    </div>

    <!-- Add Task -->

    <TaskForm
      v-if="showTaskForm"
      @add="handleAddTask"
    />

    <!-- Edit Task -->

    <EditTask
      v-if="showEditForm && selectedTask"
      :task="selectedTask"
      @update="handleUpdateTask"
      @close="closeEditForm"
    />

    <!-- Delete Modal -->

    <DeleteModal
      v-if="showDeleteModal"
      :taskTitle="deleteTaskTitle"
      @confirm="confirmDelete"
      @cancel="closeDeleteModal"
    />

    <!-- Search -->

    <SearchBar
      v-model="search"
    />

    <!-- Task Grid -->

    <div class="task-grid">

      <TaskCard
        v-for="task in filteredTasks"
        :key="task.id"

        :id="task.id"
        :title="task.title"
        :description="task.description"
        :priority="task.priority"
        :status="task.status"
        :dueDate="task.dueDate"

        @edit="handleEditTask"
        @delete="openDeleteModal(task)"
      />

    </div>

  </section>
</template>

<style scoped>

.tasks-page{
    display:flex;
    flex-direction:column;
    gap:30px;
}

.page-header{
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:20px;
    flex-wrap:wrap;
}

.subtitle{
    color:#2563eb;
    font-weight:600;
    margin-bottom:8px;
}

.page-header h1{
    margin:0;
    font-size:42px;
}

.description{
    color:#64748b;
    margin-top:12px;
    max-width:700px;
    line-height:1.7;
}

.task-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(340px,1fr));
    gap:25px;
}

@media(max-width:768px){

.page-header{
    flex-direction:column;
    align-items:flex-start;
}

.page-header button{
    width:100%;
}

.task-grid{
    grid-template-columns:1fr;
}

}

</style>