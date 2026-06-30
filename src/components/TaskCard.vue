<script setup>
import { useRouter } from "vue-router";
import BaseButton from "./BaseButton.vue";

const router = useRouter();

const props = defineProps({
  id: Number,
  title: String,
  description: String,
  priority: String,
  status: String,
  dueDate: String,
});

const emit = defineEmits(["edit", "delete"]);

const openTask = () => {
  router.push(`/tasks/${props.id}`);
};

const editTask = () => {
  emit("edit", {
    id: props.id,
    title: props.title,
    description: props.description,
    priority: props.priority,
    status: props.status,
    dueDate: props.dueDate,
  });
};

const deleteTask = () => {
  emit("delete");
};
</script>

<template>
  <div
    class="task-card"
    @click="openTask"
  >
    <!-- Header -->

    <div class="top">

      <h2>{{ title }}</h2>

      <span
        class="priority"
        :class="priority.toLowerCase()"
      >
        {{ priority }}
      </span>

    </div>

    <!-- Description -->

    <p class="description">
      {{ description }}
    </p>

    <!-- Footer -->

    <div class="bottom">

      <span
        class="status"
        :class="status.toLowerCase()"
      >
        {{ status }}
      </span>

      <span class="date">
        📅 {{ dueDate }}
      </span>

    </div>

    <!-- Buttons -->

    <div class="actions">

      <BaseButton
        bgColor="#2563eb"
        @click.stop="editTask"
      >
        ✏️ Edit
      </BaseButton>

      <BaseButton
        variant="danger"
        @click.stop="deleteTask"
      >
        🗑 Delete
      </BaseButton>

    </div>

  </div>
</template>

<style scoped>

.task-card{

    background:white;
    border-radius:22px;
    padding:24px;
    box-shadow:0 12px 28px rgba(0,0,0,.08);
    cursor:pointer;
    transition:.3s;

}

.task-card:hover{

    transform:translateY(-6px);
    box-shadow:0 18px 35px rgba(37,99,235,.15);

}

.top{

    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    gap:15px;

}

.top h2{

    margin:0;
    font-size:24px;
    color:#1e293b;

}

.description{

    color:#64748b;
    margin:18px 0;
    line-height:1.7;

}

.bottom{

    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-top:20px;
    flex-wrap:wrap;
    gap:12px;

}

.priority,
.status{

    padding:8px 14px;
    border-radius:30px;
    font-size:14px;
    font-weight:600;

}

.high{

    background:#fee2e2;
    color:#dc2626;

}

.medium{

    background:#fef3c7;
    color:#d97706;

}

.low{

    background:#dcfce7;
    color:#16a34a;

}

.pending{

    background:#fef3c7;
    color:#d97706;

}

.completed{

    background:#dcfce7;
    color:#15803d;

}

.date{

    color:#64748b;

}

.actions{

    display:flex;
    justify-content:flex-end;
    gap:12px;
    margin-top:25px;

}

@media(max-width:768px){

.top,
.bottom{

    flex-direction:column;
    align-items:flex-start;

}

.actions{

    justify-content:center;
    flex-wrap:wrap;

}

}

</style>