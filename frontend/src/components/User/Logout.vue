<template></template>

<script setup>
import { useRouter } from 'vue-router';
import { onBeforeMount } from 'vue';

const router = useRouter()

async function handleLogout() {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    await router.push({path: '/login'})
}

onBeforeMount(async () => {
    await handleLogout()
})
</script>