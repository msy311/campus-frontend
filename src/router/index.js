import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/about',
        name: 'about',
        component: () => import('../views/About.vue')
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('../views/LoginView.vue')
    },
    {
        path: '/register',
        name: 'register',
        component: () => import('../views/RegisterView.vue')
    },
    {
        path: '/courses',
        name: 'courses',
        component: () => import('../views/CourseList.vue')
    },
    {
        path: '/scores',
        name: 'scores',
        component: () => import('../views/ScoreView.vue')
    },
    {
        path: '/my-enrollments',
        name: 'my-enrollments',
        component: () => import('../views/MyEnrollments.vue')
    },
    {
    path: '/notices',
    name: 'notices',
    component: () => import('../views/Notices.vue')
    },
    {
    path: '/admin',
    name: 'admin',
    component: () => import('../views/AdminView.vue')
    }
    
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router