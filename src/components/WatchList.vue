<script setup>
    import { ref, onMounted } from 'vue'
    import WatchCard from './WatchCard.vue'

    const watches = ref([]);
    const loading = ref(true);
    const error = ref('');

    onMounted(async () => {
        try {
            const response = await fetch('http://localhost:5000/watches');
            const data = await response.json();
            watches.value = data;
        } catch(err) {
            error.value = 'Kunde inte hämta klockorna. Är servern igång?'
        } finally {
            loading.value = false;
        }
        
    })

    //funktion för att delete en klocka från db
    async function deleteWatch(id) {
        const response = await fetch(`http://localhost:5000/watches/${id}`, {
            method: 'DELETE'
        })

        if( response.ok ) {
            watches.value = watches.value.filter(watch => watch.id !== id)
        }
    }

    // Funktion för att ändra status på owned på en klocka
    async function toggleOwned(watch) {
        const updatedWatch = {
            brand: watch.brand,
            model: watch.model,
            price: watch.price,
            is_owned: !watch.is_owned
        }

        const response = await fetch(`http://localhost:5000/watches/${watch.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedWatch)
        })

        if (response.ok) {
            watches.value = watches.value.map(w =>
            w.id === watch.id ? { ...w, is_owned: updatedWatch.is_owned } : w
            )
        }
    }
</script>

<template>
    <section class="watch-list">
        <div class="container">
            <h1>Klockor</h1>
            <p v-if="loading">Hämtar klockor...</p>
            <p v-else-if="error" class="error">{{ error }}</p>
            <p v-else-if="watches.length === 0">Inga klockor i samlingen än.</p>
            <div v-else class="grid">
                <WatchCard v-for="watch in watches" :key="watch.id" :watch="watch" @delete="deleteWatch" @toggle-owned="toggleOwned"/>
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