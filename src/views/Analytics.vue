<script setup>
import useTasks from "../composables/useTask";

const {
  totalTasks,
  completedTasks,
  pendingTasks,
  highPriorityTasks,
} = useTasks();

const completionPercentage = () => {
  if (totalTasks.value === 0) return 0;

  return Math.round(
    (completedTasks.value / totalTasks.value) * 100
  );
};
</script>

<template>
  <section class="analytics-page">

    <div class="page-header">
      <div>
        <p class="subtitle">Analytics</p>
        <h1>Task Analytics Dashboard</h1>
        <p>
          Monitor your productivity and task progress.
        </p>
      </div>
    </div>

    <!-- Statistics -->

    <div class="stats-grid">

      <div class="card total">
        <h3>Total Tasks</h3>
        <h1>{{ totalTasks }}</h1>
      </div>

      <div class="card completed">
        <h3>Completed</h3>
        <h1>{{ completedTasks }}</h1>
      </div>

      <div class="card pending">
        <h3>Pending</h3>
        <h1>{{ pendingTasks }}</h1>
      </div>

      <div class="card priority">
        <h3>High Priority</h3>
        <h1>{{ highPriorityTasks }}</h1>
      </div>

    </div>

    <!-- Progress -->

    <div class="progress-card">

      <div class="progress-header">
        <h2>Completion Progress</h2>

        <span>{{ completionPercentage() }}%</span>
      </div>

      <div class="progress-bar">

        <div
          class="progress-fill"
          :style="{ width: completionPercentage() + '%' }"
        ></div>

      </div>

    </div>

  </section>
</template>

<style scoped>

.analytics-page{
    display:flex;
    flex-direction:column;
    gap:35px;
}

.subtitle{
    color:#2563eb;
    font-weight:600;
}

.page-header h1{
    margin:10px 0;
}

.stats-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
    gap:25px;
}

.card{
    background:white;
    padding:25px;
    border-radius:20px;
    box-shadow:0 10px 25px rgba(0,0,0,.08);
}

.card h3{
    color:#64748b;
    margin-bottom:15px;
}

.card h1{
    font-size:42px;
}

.total h1{
    color:#2563eb;
}

.completed h1{
    color:#16a34a;
}

.pending h1{
    color:#d97706;
}

.priority h1{
    color:#dc2626;
}

.progress-card{
    background:white;
    border-radius:20px;
    padding:30px;
    box-shadow:0 10px 25px rgba(0,0,0,.08);
}

.progress-header{
    display:flex;
    justify-content:space-between;
    margin-bottom:20px;
}

.progress-bar{
    width:100%;
    height:16px;
    background:#e5e7eb;
    border-radius:20px;
    overflow:hidden;
}

.progress-fill{
    height:100%;
    background:#2563eb;
    transition:.4s;
}

</style>