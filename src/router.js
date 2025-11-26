import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'home',
        component: () => import('./pages/HomePage.vue')
    },
    {
        path: '/auth',
        name: 'auth',
        component: () => import('./pages/AuthPage.vue'),
        meta: { requiresAuth: false }
    },
    {
        path: '/game',
        name: 'game',
        component: () => import('./pages/GamePage.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/profile',
        name: 'profile',
        component: () => import('./pages/AuthPage.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/bug',
        name: 'bug',
        component: () => import('./pages/Bug.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/binarygame',
        name: 'binarygame',
        component: () => import('./pages/BinaryGame.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/binarystars',
        name: 'binarystars',
        component: () => import('./pages/BinaryStars.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/memorygame',
        name: 'memorygame',
        component: () => import('./pages/MemoryGame.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/quiz',
        name: 'quiz',
        component: () => import('./pages/Quiz.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/securitygame',
        name: 'securitygame',
        component: () => import('./pages/SecurityGame.vue'),
        meta: { requiresAuth: true }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// Добавляем навигационный guard для проверки авторизации
router.beforeEach((to, from, next) => {
    const isAuthenticated = localStorage.getItem('currentUser') !== null

    if (to.meta.requiresAuth && !isAuthenticated) {
        // Перенаправляем на страницу авторизации, если пользователь не авторизован
        next({ name: 'auth' })
    } else if (to.name === 'auth' && isAuthenticated) {
        // Перенаправляем на главную, если пользователь уже авторизован
        next({ name: 'home' })
    } else {
        // В остальных случаях продолжаем навигацию
        next()
    }
})

export default router