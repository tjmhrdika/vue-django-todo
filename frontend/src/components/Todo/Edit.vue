<template>
    <BCard class="mx-auto mt-3" style="max-width: 400px;">
        <template #header>
            <h3 class="text-center mb-0">Edit</h3>
        </template>
        <BForm @submit.prevent="handleSubmit">
            <BFormGroup label="Task">
                <BFormInput type="text" required v-model="todo.task"/>
            </BFormGroup>
            <BFormCheckbox v-model="todo.completed" class="mt-3">Completed</BFormCheckbox>
            <div class="d-grid mt-3">
                <BButton type="submit" variant="primary">Edit</BButton>
            </div>
        </BForm>
    </BCard>  
</template>

<script setup>
import { reactive, onBeforeMount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../../axios'

const route = useRoute()
const {pk} = route.params
const router = useRouter()
const todo = reactive({
    pk: pk,
    task: '',
    completed: false
})

async function getTodo() {
    try {
       const response = await api.get(`/todos/${pk}/`)
       console.log(response)
       Object.assign(todo, response.data)
    } catch (error) {
       console.log(error) 
    }
}

onBeforeMount(async () => {
    await getTodo()
})

async function handleSubmit() {
    try {
        const response = await api.put(`/todos/${pk}/`, todo)
        console.log(response)
        await router.push({path: '/todos'})
    } catch (error) {
        console.log(error)
    }
}
</script>