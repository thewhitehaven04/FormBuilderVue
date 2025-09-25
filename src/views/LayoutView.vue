<script setup lang="ts">
import AppHeader from '@/features/app/AppHeader.vue'
import { useRouter } from 'vue-router'
import { CircleArrowLeftIcon } from 'lucide-vue-next'
import { Button } from 'primevue'

const router = useRouter()

const goBack = () => {
    router.back()
}
</script>

<template>
    <div class="body-wrapper">
        <AppHeader />
        <main>
            <div class="container">
                <div class="button-wrapper">
                    <Button variant="text" @click="goBack">
                        <CircleArrowLeftIcon />
                        Back
                    </Button>
                </div>
                <RouterView v-slot="{ Component }">
                    <Transition name="fade">
                        <component :is="Component" />
                    </Transition>
                </RouterView>
            </div>
        </main>
    </div>
</template>

<style scoped>
.body-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 375px;
    position: relative;
    padding-bottom: 4px;
    height: 100vh;
    width: 100vw;
}

main {
    width: 100%;
    overflow-y: scroll;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.container {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    max-width: 1440px;
    padding-bottom: 2px;
    padding-inline: var(--p-lg);
}

.button-wrapper {
    position: sticky;
    top: 8px;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    width: 100%;
    margin-bottom: 8px;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.07s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0.4;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}
</style>