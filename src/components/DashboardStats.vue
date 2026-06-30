<script setup>
import { computed } from "vue";

const props = defineProps({
  total: {
    type: Number,
    default: 0,
  },
  completed: {
    type: Number,
    default: 0,
  },
  pending: {
    type: Number,
    default: 0,
  },
  priority: {
    type: Number,
    default: 0,
  },
  dueToday: {
    type: Number,
    default: 0,
  },
  overdue: {
    type: Number,
    default: 0,
  },
});

const completionRate = computed(() => {
  if (!props.total) {
    return 0;
  }

  return Math.round((props.completed / props.total) * 100);
});

const stats = computed(() => [
  {
    title: "Total Tasks",
    value: props.total,
    icon: "📋",
    class: "total",
  },
  {
    title: "Completed",
    value: props.completed,
    icon: "✅",
    class: "completed",
  },
  {
    title: "Pending",
    value: props.pending,
    icon: "⏳",
    class: "pending",
  },
  {
    title: "High Priority",
    value: props.priority,
    icon: "🔥",
    class: "priority",
  },
  {
    title: "Completion",
    value: `${completionRate.value}%`,
    icon: "📈",
    class: "completion",
  },
  {
    title: "Due Today",
    value: props.dueToday,
    icon: "📅",
    class: "today",
  },
  {
    title: "Overdue",
    value: props.overdue,
    icon: "⚠️",
    class: "overdue",
  },
]);
</script>

<template>
  <section class="stats-grid">

    <div
      v-for="stat in stats"
      :key="stat.title"
      class="stat-card"
      :class="stat.class"
    >
      <div class="card-top">

        <div class="icon">
          {{ stat.icon }}
        </div>

        <span class="label">
          {{ stat.title }}
        </span>

      </div>

      <h1>{{ stat.value }}</h1>

    </div>

  </section>
</template>

<style scoped>

.stats-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(240px,1fr));
    gap:25px;
}

.stat-card{
    position:relative;
    overflow:hidden;
    padding:30px;
    border-radius:24px;
    color:white;
    transition:.35s;
    cursor:pointer;
    box-shadow:0 18px 35px rgba(0,0,0,.12);
}

.stat-card:hover{
    transform:translateY(-8px);
}

.card-top{
    display:flex;
    justify-content:space-between;
    align-items:center;
}

.icon{
    width:60px;
    height:60px;
    border-radius:18px;
    display:flex;
    justify-content:center;
    align-items:center;
    background:rgba(255,255,255,.18);
    font-size:28px;
}

.label{
    font-size:15px;
    opacity:.9;
}

.stat-card h1{
    margin-top:35px;
    font-size:48px;
    font-weight:700;
}

.total{
    background:linear-gradient(135deg,#2563eb,#3b82f6);
}

.completed{
    background:linear-gradient(135deg,#16a34a,#22c55e);
}

.pending{
    background:linear-gradient(135deg,#ea580c,#f59e0b);
}

.priority{
    background:linear-gradient(135deg,#dc2626,#ef4444);
}

.completion{
    background:linear-gradient(135deg,#7c3aed,#8b5cf6);
}

.today{
    background:linear-gradient(135deg,#0891b2,#06b6d4);
}

.overdue{
    background:linear-gradient(135deg,#991b1b,#b91c1c);
}

@media(max-width:768px){

.stat-card{
    padding:24px;
}

.stat-card h1{
    font-size:40px;
}

}

</style>