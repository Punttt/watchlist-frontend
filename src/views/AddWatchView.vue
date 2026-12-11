<script setup>
import { useRouter } from 'vue-router'
import WatchForm from '@/components/WatchForm.vue'

const router = useRouter();

async function addWatch(newWatch) {
  const response = await fetch('http://localhost:5000/watches', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newWatch)
  })

  // Skickas vidare till watches om ny klocka lades till.
  if (response.ok) {
    router.push('/watches')
  }
}
</script>

<template>
  <section class="container-sm">
    <h1>Lägg till</h1>
    <WatchForm @add-watch="addWatch" />
  </section>
</template>

<style scoped>
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
</style>