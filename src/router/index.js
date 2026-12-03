import AboutView from "@/views/AboutView.vue";
import AddWatchView from "@/views/AddWatchView.vue";
import HomeView from "@/views/HomeView.vue";
import WatchView from "@/views/WatchView.vue";
import { createRouter } from "vue-router";
import { createWebHistory } from "vue-router";

const routes = [
    { path: '/', component: HomeView },
    { path: '/watches', component: WatchView },
    { path: '/add', component: AddWatchView },
    { path: '/about', component: AboutView },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router