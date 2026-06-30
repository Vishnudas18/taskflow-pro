import {createRouter, createWebHistory} from 'vue-router'

import MainLayout from "../layouts/MainLayout.vue";

import Dashboard from "../views/Dashboard.vue";
import Tasks from "../views/Tasks.vue";
import Analytics from "../views/Analytics.vue";
import Settings from "../views/Settings.vue";
import TaskDetails from '../views/TaskDetails.vue';


const router = createRouter({
    history: createWebHistory(),

    routes:[
        {
            path:"/",
            component: MainLayout,

            children: [
                {
                    path:"",
                    name: "dashboard",
                    component: Dashboard,
                },
                {
                    path: "tasks",
                    name: "tasks",
                    component: Tasks,
                },
                {
                    path: "tasks/:id",
                    name: "task-details",
                    component: TaskDetails,
                },
                {
                    path: "analytics",
                    name: "analytics",
                    component: Analytics,
                },
                {
                    path: "settings",
                    name: "settings",
                    component: Settings,
                },
            ],
        },
    ],
});

export default router;