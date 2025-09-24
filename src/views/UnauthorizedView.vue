<template>
    <div class="overlay">
        <RouterView v-slot="{ Component }">
            <Transition name="fade">
                <component :is="Component" />
            </Transition>
        </RouterView>
    </div>
</template>

<style scoped>
.overlay {
    width: 100vw;
    height: 100vh;
    backdrop-filter: brightness(0.7); 
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
