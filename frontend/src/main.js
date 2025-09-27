import { createApp } from 'vue'
import { createBootstrap } from 'bootstrap-vue-next/plugins/createBootstrap'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Register from './components/User/Register.vue'
import Login from './components/User/Login.vue'
import Logout from './components/User/Logout.vue'
import List from './components/Todo/List.vue'
import Create from './components/Todo/Create.vue'
import Edit from './components/Todo/Edit.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '',
            redirect: '/todos'
        }, {
            path: '/register',
            component: Register
        }, {
            path: '/login',
            component: Login
        }, {
            path: '/logout',
            component: Logout,
            meta: {requiresAuth: true}
        }, {
            path: '/todos',
            component: List,
            meta: {requiresAuth: true}
        }, {
            path: '/todos/create',
            component: Create,
            meta: {requiresAuth: true}
        }, {
            path: '/todos/:pk/edit',
            component: Edit,
            meta: {requiresAuth: true}
        }
    ]
})

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('access')

    if (to.meta.requiresAuth && !token) {
        next('/login')
    } else {
        next()
    }
})

createApp(App).use(router).use(createBootstrap()).mount('#app')