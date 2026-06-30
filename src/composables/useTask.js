import { ref, computed, watch } from "vue";

const defaultTasks = [
  {
    id: 1,
    title: "Design Login UI",
    description: "Create responsive login page",
    priority: "High",
    status: "Pending",
    dueDate: "2026-07-10",
  },
  {
    id: 2,
    title: "Build Dashboard",
    description: "Create dashboard statistics",
    priority: "Medium",
    status: "Completed",
    dueDate: "2026-07-05",
  },
  {
    id: 3,
    title: "Connect API",
    description: "Integrate backend API",
    priority: "High",
    status: "Pending",
    dueDate: "2026-07-15",
  },
];

const storedTasks = localStorage.getItem("tasks");

const tasks = ref(
  storedTasks
    ? JSON.parse(storedTasks)
    : defaultTasks
);

const search = ref("");

const getLocalDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

watch(
  tasks,
  (newTasks) => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(newTasks)
    );
  },
  {
    deep: true,
  }
);

const useTasks = () => {


  const addTask = (task) => {

    tasks.value.push({
      id: Date.now(),
      ...task,
    });

  };


  const updateTask = (updatedTask) => {

    tasks.value = tasks.value.map((task) =>
      task.id === updatedTask.id
        ? updatedTask
        : task
    );

  };


  const deleteTask = (id) => {

    tasks.value = tasks.value.filter(
      (task) => task.id !== id
    );

  };

  

 const filteredTasks = computed(() => {

  const keyword = search.value.trim().toLowerCase();

  return tasks.value.filter((task) => {

    return (
      task.title.toLowerCase().includes(keyword) ||
      task.description.toLowerCase().includes(keyword) ||
      task.priority.toLowerCase().includes(keyword) ||
      task.status.toLowerCase().includes(keyword) ||
      task.dueDate.includes(keyword)
    );

  });

});


  const totalTasks = computed(() => tasks.value.length);

  const completedTasks = computed(() => {

    return tasks.value.filter(
      (task) => task.status === "Completed"
    ).length;

  });

  const pendingTasks = computed(() => {

    return tasks.value.filter(
      (task) => task.status === "Pending"
    ).length;

  });

  const highPriorityTasks = computed(() => {

    return tasks.value.filter(
      (task) => task.priority === "High"
    ).length;

  });

  const dueTodayTasks = computed(() => {
    const today = getLocalDateKey();

    return tasks.value.filter((task) => task.dueDate === today).length;
  });

  const overdueTasks = computed(() => {
    const today = getLocalDateKey();

    return tasks.value.filter((task) => task.dueDate < today).length;
  });

  return {
    tasks,
    search,
    filteredTasks,
    totalTasks,
    completedTasks,
    pendingTasks,
    highPriorityTasks,
    dueTodayTasks,
    overdueTasks,
    addTask,
    updateTask,
    deleteTask,

  };

};

export default useTasks;