<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import BaseButton from "../components/BaseButton.vue";
import useTasks from "../composables/useTask.js";

const route = useRoute();
const router = useRouter();

const { tasks } = useTasks();

const taskId = computed(() => Number(route.params.id));

const task = computed(() => {
  return tasks.value.find((item) => item.id === taskId.value) ?? null;
});

const goBack = () => {
  router.push({ name: "tasks" });
};
</script>

<template>
  <section class="task-details">
    <BaseButton
      class="back-button"
      @click="goBack"
    >
      ← Back to Tasks
    </BaseButton>

    <div
      v-if="task"
      class="details-card"
    >
      <div class="header">
        <div>
          <p class="label">Task Details</p>
          <h1>{{ task.title }}</h1>
        </div>

        <div class="badges">
          <span
            class="badge priority"
            :class="task.priority.toLowerCase()"
          >
            {{ task.priority }}
          </span>

          <span
            class="badge status"
            :class="task.status.toLowerCase()"
          >
            {{ task.status }}
          </span>
        </div>
      </div>

      <p class="description">
        {{ task.description }}
      </p>

      <div class="meta-grid">
        <div>
          <span class="meta-label">Task ID</span>
          <strong>#{{ task.id }}</strong>
        </div>

        <div>
          <span class="meta-label">Due Date</span>
          <strong>{{ task.dueDate }}</strong>
        </div>
      </div>
    </div>

    <div
      v-else
      class="details-card empty-state"
    >
      <h1>Task not found</h1>
      <p>
        The task ID in the URL does not match any existing task.
      </p>
    </div>
  </section>
</template>

<style scoped>
.task-details {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.back-button {
  width: fit-content;
}

.details-card {
  background: white;
  border-radius: 24px;
  padding: 28px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  flex-wrap: wrap;
}

.label {
  color: #2563eb;
  font-weight: 700;
  margin: 0 0 8px;
}

h1 {
  margin: 0;
  font-size: 38px;
  color: #0f172a;
}

.description {
  margin: 24px 0;
  color: #475569;
  line-height: 1.8;
  font-size: 16px;
}

.badges {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.badge {
  padding: 8px 14px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
}

.meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin-top: 24px;
}

.meta-grid > div {
  background: #f8fafc;
  border-radius: 18px;
  padding: 16px;
}

.meta-label {
  display: block;
  color: #64748b;
  font-size: 13px;
  margin-bottom: 6px;
}

.empty-state {
  text-align: center;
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
</style>