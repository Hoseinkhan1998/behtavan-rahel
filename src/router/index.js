import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../components/HomePage/HomePage.vue";
import AboutUs from "../components/AboutUs.vue";
import ContactUs from "../components/ContactUs.vue";

const routes = [
  { path: "/", component: HomePage, name: "home" },
  { path: "/aboutus", component: AboutUs, name: "aboutus" },
  { path: "/contactus", component: ContactUs, name: "contactus" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
