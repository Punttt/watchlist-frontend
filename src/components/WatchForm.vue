<script setup>
  import { ref } from 'vue'

  const watch = ref({
    brand: '',
    model: '',
    price: 0,
    is_owned: false,
  })

  const emit = defineEmits(['add-watch'])

  function handleSubmit() {
    emit('add-watch', { ...watch.value })
  }
</script>

<template>
  <form class="watch-form" @submit.prevent="handleSubmit">
    <div class="field">
      <label for="brand">Märke</label>
      <input v-model="watch.brand" id="brand" type="text" placeholder="t.ex. Omega" required />
    </div>

    <div class="field">
      <label for="model">Modell</label>
      <input v-model="watch.model" id="model" type="text" placeholder="t.ex. Seamaster 300M" required />
    </div>

    <div class="field">
      <label for="price">Pris (kr)</label>
      <input v-model="watch.price" id="price" type="number" min="0" placeholder="0" required />
    </div>

    <label class="checkbox" for="is_owned">
      <input v-model="watch.is_owned" id="is_owned" type="checkbox" />
      Jag äger den här klockan
    </label>

    <button type="submit" class="submit">Spara klocka</button>
  </form>
</template>

<style scoped>
  /* ===== Formulär ===== */
  .watch-form {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
  }

  /* ===== Fält: label + input ===== */
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  label {
    font-family: var(--font-heading);
    font-size: 0.8rem;
    font-weight: 500;
  }

  input[type="text"],
  input[type="number"] {
    width: 100%;
    padding: 0.75rem var(--space-md);
    font-size: 0.9rem;
    background-color: var(--color-white);
    border: 1px solid #ccc;
    border-radius: 6px;
    transition: border-color 0.2s;
  }

  input::placeholder {
    color: #888;
  }

  input[type="text"]:focus,
  input[type="number"]:focus {
    outline: none;
    border-color: var(--color-text);
  }

  /* ===== Checkbox ===== */
  .checkbox {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding: 0.75rem var(--space-md);
    font-family: var(--font-body);
    font-size: 0.85rem;
    font-weight: 400;
    border: 1px solid #ccc;
    border-radius: 6px;
    cursor: pointer;
  }

  .checkbox input {
    width: 1.1rem;
    height: 1.1rem;
    accent-color: var(--color-accent);
    cursor: pointer;
  }

  /* ===== Knapp ===== */
  .submit {
    margin-top: var(--space-sm);
    padding: 0.85rem;
    font-family: var(--font-heading);
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--color-text);
    background-color: var(--color-accent);
    border: 1px solid var(--color-text);
    border-radius: 6px;
    transition: opacity 0.2s;
  }

  .submit:hover {
    opacity: 0.85;
  }

  .submit:focus-visible {
    outline: 2px solid var(--color-text);
    outline-offset: 2px;
  }
</style>