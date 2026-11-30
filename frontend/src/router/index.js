import { createRouter, createWebHistory } from 'vue-router'
import Feed from '../views/Feed.vue'
import PostDetail from '../views/PostDetail.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Feed },
    { path: '/knowledge/:id', component: PostDetail },
  ],
})
