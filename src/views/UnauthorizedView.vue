<template>
    <div class="overlay">
        <RouterView />
    </div>
</template>

<style scoped>
.overlay {
    width: 100vw;
    height: 100vh;
    backdrop-filter: brightness(0.7);
}
</style>
