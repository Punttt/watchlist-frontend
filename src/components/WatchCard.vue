<script setup>
defineProps({
  watch: Object
})

const emit = defineEmits(['delete', 'toggle-owned'])
</script>

<template>
  <article class="card">
    <div class="top">
      <span class="badge" :class="{ 'badge--owned': watch.is_owned }">
        {{ watch.is_owned ? 'Äger' : 'Önskelista' }}
      </span>
      <button type="button" class="delete" :aria-label="'Ta bort ' + watch.model" @click="emit('delete', watch.id)">×</button>
    </div>

    <div class="middle">
      <p class="brand">{{ watch.brand }}</p>
      <h3 class="model">{{ watch.model }}</h3>
    </div>

    <div class="bottom">
      <p class="price">{{ watch.price.toLocaleString('sv-SE') }} kr</p>
      <button type="button" class="toggle-owned" @click="emit('toggle-owned', watch)">
        {{ watch.is_owned ? 'Äger inte längre' : 'Markera som ägd' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
/* ===== Kort ===== */
.card {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  padding: var(--space-md);
  background-color: var(--color-white);
  border: 1px solid var(--color-text);
  border-radius: var(--radius);
}

/* ===== Topp: badge + kryss ===== */
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.badge {
  padding: var(--space-xs) var(--space-md);
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
  border: 1px solid var(--color-text);
  border-radius: 999px;
}

.badge--owned {
  background-color: var(--color-bg);
  border-color: var(--color-bg);
}

.delete {
  padding: 0;
  font-size: 1.25rem;
  line-height: 1;
  color: inherit;
  background: none;
  border: none;
}

/* ===== Mitten: märke + modell ===== */
.brand {
  font-size: 0.9rem;
  text-transform: uppercase;
}

.model {
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.2;
}

/* ===== Botten: pris + knapp ===== */
.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: var(--space-md);
  border-top: 1px solid var(--color-text);
}

.toggle-owned {
  padding: 0;
  font-size: 0.75rem;
  color: inherit;
  text-decoration: underline;
  background: none;
  border: none;
}

.delete:hover,
.toggle-owned:hover {
  opacity: 0.6;
}
</style>