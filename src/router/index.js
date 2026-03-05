import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import LibraryPage from '@/pages/LibraryPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    {
      path: '/:category(agents|skills|plugins|mcp|best-practices)',
      name: 'library',
      component: LibraryPage
    },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

export default router
