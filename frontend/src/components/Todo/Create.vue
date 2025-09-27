<template>
    <BCard class="mx-auto mt-3" style="max-width: 400px;">
        <template #header>
            <h3 class="text-center mb-0">Create</h3>
        </template>
        <BForm @submit.prevent="handleSubmit">
            <BFormGroup label="Task">
                <BFormInput type="text" required v-model="todo.task"/>
            </BFormGroup>
            <BFormCheckbox v-model="todo.completed" class="mt-3">Completed</BFormCheckbox>
            <div class="d-grid mt-3">
                <BButton type="submit" variant="primary">Create</BButton>
            </div>
        </BForm>
    </BCard>  
</template>

<script setup>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import api from '../../axios'

const router = useRouter()
const todo = reactive({
    task: '',
    completed: false
})

async function handleSubmit() {
    try {
        const response = await api.post('/todos/', todo)
        console.log(response)
        await router.push({path: '/todos'})
    } catch (error) {
        console.log(error)
    }
}
</script>