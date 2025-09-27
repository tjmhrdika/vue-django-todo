<template>
    <BCard class="mx-auto mt-3" style="max-width: 400px;">
        <template #header>
            <h3 class="text-center mb-0">Login</h3>
        </template>
        <BForm @submit.prevent="handleSubmit">
            <BFormGroup label="Username">
                <BFormInput type="text" required v-model="user.username"/>
            </BFormGroup>
            <BFormGroup label="Password">
                <BFormInput type="password" required v-model="user.password"/>
            </BFormGroup>
            <div class="d-grid mt-3">
                <BButton type="submit" variant="primary">Login</BButton>
            </div>
        </BForm>
        <div class="text-center mt-3">
            Don't have an account?
            <RouterLink to="/register">Register</RouterLink>
        </div>
    </BCard>  
</template>

<script setup>
import { reactive } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter()

const user = reactive({
    username: '',
    password: ''
})

async function handleSubmit() {
    try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/jwt/create/`, user)
        console.info(response)
        localStorage.setItem('access', response.data.access)
        localStorage.setItem('refresh', response.data.refresh)
        await router.push({path: '/todos'})
    } catch (error) {
        console.info(error)
        alert(error.response.data.detail)
    }
}
</script>