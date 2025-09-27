<template>
    <BCard class="mx-auto mt-3" style="max-width: 400px;">
        <template #header>
            <h3 class="text-center mb-0">Register</h3>
        </template>
        <BForm @submit.prevent="handleSubmit">
            <BFormGroup label="Username">
                <BFormInput type="text" required v-model="user.username"/>
            </BFormGroup>
            <BFormGroup label="Password">
                <BFormInput type="password" required v-model="user.password"/>
            </BFormGroup>
            <div class="d-grid mt-3">
                <BButton type="submit" variant="primary">Register</BButton>
            </div>
        </BForm>
        <div class="text-center mt-3">
            Already have an account?
            <RouterLink to="/login">Login</RouterLink>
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
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/users/`, user)
        console.log(response)
        await router.push({path: '/login'})
    } catch (error) {
        console.log(error)
        alert(error.response.data.password)
    }
}
</script>