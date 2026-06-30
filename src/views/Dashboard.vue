<script setup>
import DashboardStats from "../components/DashboardStats.vue";
import useTasks from "../composables/useTask.js";

const {
  totalTasks,
  completedTasks,
  pendingTasks,
  highPriorityTasks,
  dueTodayTasks,
  overdueTasks,
} = useTasks();
</script>

<template>
  <section class="dashboard">

    <!-- Hero Section -->
    <div class="hero">

      <div>
        <p class="subtitle">Welcome Back 👋</p>

        <h1>Task Management Dashboard</h1>

        <p class="description">
          Organize your work, track progress, and manage every task from one
          beautiful dashboard.
        </p>
      </div>

    </div>

    <!-- Statistics -->
    <DashboardStats
      :total="totalTasks"
      :completed="completedTasks"
      :pending="pendingTasks"
      :priority="highPriorityTasks"
      :dueToday="dueTodayTasks"
      :overdue="overdueTasks"
    />

  </section>
</template>

<style scoped>

.dashboard{
    display:flex;
    flex-direction:column;
    gap:35px;
}

.hero{
    background:linear-gradient(135deg,#0f172a,#2563eb);

    color:white;

    padding:60px;

    border-radius:28px;

    box-shadow:0 25px 60px rgba(37,99,235,.2);
}

.subtitle{
    opacity:.8;
    font-size:18px;
}

.hero h1{
    margin:15px 0;
    font-size:54px;
}

.description{
    max-width:700px;
    line-height:1.7;
    opacity:.9;
}

@media(max-width:768px){

.hero{
    padding:35px 25px;
}

.hero h1{
    font-size:36px;
}

}

</style>