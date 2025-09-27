<template>
    <div class="d-flex flex-row-reverse mt-3 mx-auto" style="max-width: 400px;">
        <div>
            <BButton :to="'/logout'" variant="danger" size="sm" class="ms-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box-arrow-left" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M6 12.5a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-8a.5.5 0 0 0-.5.5v2a.5.5 0 0 1-1 0v-2A1.5 1.5 0 0 1 6.5 2h8A1.5 1.5 0 0 1 16 3.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 12.5v-2a.5.5 0 0 1 1 0z"/>
                    <path fill-rule="evenodd" d="M.146 8.354a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L1.707 7.5H10.5a.5.5 0 0 1 0 1H1.707l2.147 2.146a.5.5 0 0 1-.708.708z"/>
                </svg>
            </BButton>
        </div>
        <div>
            <BButton :to="'/todos/create'" variant="success" size="sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus" viewBox="0 0 16 16">
                    <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/>
                </svg>
            </BButton>
        </div>
    </div>
    <BCard class="mx-auto mt-3" style="max-width: 400px;">
        <template #header>
            <h3 class="text-center mb-0">Todo List</h3>
        </template>
        <p v-if="!todos.length">No todos yet</p>
        <BCard v-for="todo in todos" :key="todo.pk" class="mt-3">
            <div class="d-flex justify-content-between">
                <div class="d-flex">
                    <BFormCheckbox v-model="todo.completed" disabled></BFormCheckbox>
                    <span class="ms-2">{{ todo.task }}</span>
                </div>
                <div class="d-flex gap-2">
                    <BButton :to="`/todos/${todo.pk}/edit`" variant="primary" size="sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                            <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                        </svg>
                    </BButton>
                    <BButton @click="() => confirmDelete(todo.pk)" variant="danger" size="sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eraser" viewBox="0 0 16 16">
                            <path d="M8.086 2.207a2 2 0 0 1 2.828 0l3.879 3.879a2 2 0 0 1 0 2.828l-5.5 5.5A2 2 0 0 1 7.879 15H5.12a2 2 0 0 1-1.414-.586l-2.5-2.5a2 2 0 0 1 0-2.828zm2.121.707a1 1 0 0 0-1.414 0L4.16 7.547l5.293 5.293 4.633-4.633a1 1 0 0 0 0-1.414zM8.746 13.547 3.453 8.254 1.914 9.793a1 1 0 0 0 0 1.414l2.5 2.5a1 1 0 0 0 .707.293H7.88a1 1 0 0 0 .707-.293z"/>
                        </svg>
                    </BButton>
                </div>
            </div>
        </BCard>
    </BCard>  
</template>

<script setup>
import api from '../../axios';
import { ref, onBeforeMount } from 'vue';

const todos = ref([])

async function getTodos() {
    try {
       const response = await api.get('/todos/')
       console.log(response)
       todos.value = response.data
    } catch (error) {
       console.log(error) 
    }
}

onBeforeMount(async () => {
    await getTodos()
})

async function confirmDelete(pk) {
  if (confirm("Are you sure you want to delete this todo?")) {
    await handleDelete(pk)
  }
}

async function handleDelete(pk) {
    try {
        const response = await api.delete(`/todos/${pk}/`)
        console.log(response)
        await getTodos()
    } catch (error) {
        console.log(error)
    }
}
</script>