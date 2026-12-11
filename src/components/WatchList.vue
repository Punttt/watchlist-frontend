<script setup>
    import { ref, onMounted } from 'vue'
    import WatchCard from './WatchCard.vue'

    const watches = ref([]);

    onMounted(async () => {
        const response = await fetch('http://localhost:5000/watches');
        const data = await response.json();
        watches.value = data;
    })

    async function deleteWatch(id) {
        const response = await fetch(`http://localhost:5000/watches/${id}`, {
            method: 'DELETE'
        })

        if( response.ok ) {
            watches.value = watches.value.filter(watch => watch.id !== id)
        }
    }
</script>

<template>
    <section class="watch-list">
        <div class="container">
            <h1>Klockor</h1>
            <div class="grid">
                <WatchCard v-for="watch in watches" :key="watch.id" :watch="watch" @delete="deleteWatch"/>     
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
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    /* ======= Media queries ====== */
    /* Tablet (600px och uppåt) */
    @media (min-width: 600px) {
        .grid {
            grid-template-columns: repeat(2, 1fr);
        }
    }

    /* Desktop (900px och uppåt) */
    @media (min-width: 900px) {
        .grid {
            grid-template-columns: repeat(4, 1fr);
        }
    }
</style>