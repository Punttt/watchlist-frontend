<script setup>
    import { ref, onMounted } from 'vue'
    import WatchCard from './WatchCard.vue'

    const watches = ref([]);

    onMounted(async () => {
        const respones = await fetch('https://localhost:5000/watches');
        const data = await respones.json();
        watches.value = data;
    })
</script>

<template>
    <section class="watch-list">
        <div class="container">
            <h1>Klockor</h1>
            <div class="grid">
                <WatchCard v-for="watch in watches" :key="watch.id" :watch="watch" />     
            </div>     
        </div>
    </section>
</template>

<style scoped>
    h1 {
        font-size: 2.5rem;
        margin-bottom: 1rem;
    }
    .watch-list {
        padding: var(--space-md);
    }
    .grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1rem;
    }
</style>