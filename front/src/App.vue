<template>
    <div id="app">
        <NavBar v-if="showNav" />
        <main class="main-content">
            <router-view />
        </main>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import NavBar from '@/components/NavBar.vue';

const route = useRoute();

const showNav = computed(() => {
    return !['/login', '/register'].includes(route.path);
});
</script>

<style>
#app {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: #2c3e50;
    min-height: 100vh;
}

.main-content {
    min-height: calc(100vh - 60px);
    background: #f5f7fa;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
</style>
