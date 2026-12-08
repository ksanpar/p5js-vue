import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../components/Dashboard.vue";
import EjemploUno from "../components/EjemploUno.vue";
import EjemploDos from "../components/EjemploDos.vue";
import PlantillaBase from "../components/PlantillaBase.vue";

export const links = [
    {name: "Plantilla Base", to: "plantilla", component: PlantillaBase},
    {name: "Ejemplo 1", to: "ejemplo-1", component: EjemploUno},
    {name: "Ejemplo 2", to: "ejemplo-2", component: EjemploDos}
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Dashboard,
        children: [
                ...links.map(route => ({
          path: `${route.to}`,
          name: route.name,
          component: route.component
        }))
    ]
    }
  ]
})