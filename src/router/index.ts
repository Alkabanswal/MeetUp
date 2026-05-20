import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/views/Home.vue'
import AddMeetup from '@/views/AddMeetup.vue'
import EditMeetup from '@/views/EditMeetup.vue'

const routes = [
  {
    path: '/',
    component: Home,
  },
  {
    path: '/add',
    component: AddMeetup,
  },
  {
    path: '/edit/:id',
    component: EditMeetup,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router