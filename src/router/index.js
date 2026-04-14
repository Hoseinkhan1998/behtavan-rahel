import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../components/HomePage/HomePage.vue";
// import HomePageMob from "../components/HomePageMobile/HomePageMob.vue";
// import TaskModule from "../components/Modules/TaskModule.vue";
// import ProjectModule from "../components/Modules/ProjectModule.vue";

const routes = [
  { path: "/", component: HomePage, name: "home" },
  // { path: "/task-module", component: TaskModule, name: "task-module" },
  // { path: "/project-module", component: ProjectModule, name: "project-module" },
  // { path: "/people-module", component: PeopleModule, name: "people-module" }, 
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;