<script setup>
    import {watches} from '../data/watches.js'
    import WatchCard from './WatchCard.vue'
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