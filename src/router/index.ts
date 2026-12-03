import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../components/Dashboard.vue";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Dashboard 
    }
  ]
})