<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import BaseButton from "../components/BaseButton.vue";
import useTasks from "../composables/useTasks.js";

const route = useRoute();
const router = useRouter();

const { tasks } = useTasks();

const task = computed(() => {
  console.log("Route Params:", route.params);
  console.log("Route ID:", route.params.id);
  console.log("Tasks:", tasks.value);

  const foundTask = tasks.value.find(
    (item) => item.id === Number(route.params.id),
  );

  console.log("Found Task:", foundTask);

  return foundTask;
});

const goBack = () => {
  router.back();
};

const editTask = () => {
  alert("Edit feature will be connected here.");
};

const deleteTask = () => {
  alert("Delete feature will be connected here.");
};
</script>

<template>
  <section v-if="task" class="details-page">
    <!-- Header -->

    <div class="top-bar">
      <BaseButton bgColor="#64748b" @click="goBack"> ← Back </BaseButton>

      <div class="actions">
        <BaseButton bgColor="#2563eb" @click="editTask"> ✏️ Edit </BaseButton>

        <BaseButton variant="danger" @click="deleteTask">
          🗑 Delete
        </BaseButton>
      </div>
    </div>

    <!-- Hero -->

    <div class="hero-card">
      <div class="hero-top">
        <div>
          <p class="small-title">Task Details</p>

          <h1>
            {{ task.title }}
          </h1>
        </div>

        <span class="priority" :class="task.priority.toLowerCase()">
          {{ task.priority }}
        </span>
      </div>

      <p class="description">
        {{ task.description }}
      </p>
    </div>

    <!-- Information -->

    <div class="info-grid">
      <div class="info-card">
        <h3>Task ID</h3>

        <p>#{{ task.id }}</p>
      </div>

      <div class="info-card">
        <h3>Status</h3>

        <span class="status" :class="task.status.toLowerCase()">
          {{ task.status }}
        </span>
      </div>

      <div class="info-card">
        <h3>Priority</h3>

        <span class="priority" :class="task.priority.toLowerCase()">
          {{ task.priority }}
        </span>
      </div>

      <div class="info-card">
        <h3>Due Date</h3>

        <p>📅 {{ task.dueDate }}</p>
      </div>
    </div>

    <!-- Description -->

    <div class="content-card">
      <h2>Description</h2>

      <p>
        {{ task.description }}
      </p>
    </div>

    <!-- Activity -->

    <div class="content-card">
      <h2>Activity</h2>

      <ul>
        <li>✅ Task Created</li>

        <li>✏️ Last Updated</li>

        <li>📅 Due on {{ task.dueDate }}</li>
      </ul>
    </div>
  </section>

  <!-- Not Found -->

  <section v-else class="not-found">
    <h1>404</h1>

    <h2>Task Not Found</h2>

    <p>The requested task does not exist.</p>

    <BaseButton @click="goBack"> ← Go Back </BaseButton>
  </section>
</template>

<style scoped>
.details-page {
  display: flex;

  flex-direction: column;

  gap: 30px;
}

/* Header */

.top-bar {
  display: flex;

  justify-content: space-between;

  align-items: center;

  flex-wrap: wrap;

  gap: 20px;
}

.actions {
  display: flex;

  gap: 12px;
}

/* Hero */

.hero-card {
  background: linear-gradient(135deg, #2563eb, #3b82f6);

  color: white;

  border-radius: 24px;

  padding: 40px;

  box-shadow: 0 25px 60px rgba(37, 99, 235, 0.25);
}

.hero-top {
  display: flex;

  justify-content: space-between;

  align-items: flex-start;

  gap: 20px;
}

.small-title {
  opacity: 0.8;

  margin-bottom: 8px;
}

.hero-card h1 {
  margin: 0;

  font-size: 42px;
}

.description {
  margin-top: 25px;

  line-height: 1.8;

  opacity: 0.95;
}

/* Grid */

.info-grid {
  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));

  gap: 20px;
}

.info-card {
  background: white;

  border-radius: 18px;

  padding: 25px;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.info-card h3 {
  margin-bottom: 12px;

  color: #64748b;
}

/* Content */

.content-card {
  background: white;

  border-radius: 20px;

  padding: 30px;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.content-card h2 {
  margin-bottom: 20px;
}

.content-card p {
  color: #475569;

  line-height: 1.8;
}

.content-card ul {
  padding-left: 20px;

  color: #475569;

  line-height: 2;
}

/* Badges */

.priority,
.status {
  display: inline-block;

  padding: 8px 16px;

  border-radius: 30px;

  font-size: 14px;

  font-weight: 600;
}

.high {
  background: #fee2e2;

  color: #dc2626;
}

.medium {
  background: #fef3c7;

  color: #d97706;
}

.low {
  background: #dcfce7;

  color: #16a34a;
}

.pending {
  background: #fef3c7;

  color: #d97706;
}

.completed {
  background: #dcfce7;

  color: #15803d;
}

/* Not Found */

.not-found {
  text-align: center;

  padding: 100px 20px;
}

.not-found h1 {
  font-size: 90px;

  color: #2563eb;

  margin: 0;
}

.not-found h2 {
  margin: 15px 0;
}

.not-found p {
  color: #64748b;

  margin-bottom: 30px;
}

/* Responsive */

@media (max-width: 768px) {
  .hero-card {
    padding: 30px;
  }

  .hero-top {
    flex-direction: column;
  }

  .hero-card h1 {
    font-size: 32px;
  }

  .top-bar {
    flex-direction: column;

    align-items: flex-start;
  }

  .actions {
    width: 100%;

    display: grid;

    grid-template-columns: 1fr 1fr;
  }
}
</style>
