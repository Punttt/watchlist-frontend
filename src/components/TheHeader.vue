<script setup>
import { ref } from 'vue'
import logo from '../assets/logo.svg'

const isOpen = ref(false)
</script>

<template>
  <header class="header">
    <div class="container">
      <RouterLink to="/" @click="isOpen = false" class="logo">
        <img :src="logo" alt="Watchlist – startsida" />
      </RouterLink>

      <button
      type="button"
      class="menu-toggle"
      :aria-expanded="isOpen"
      aria-controls="main-nav"
      aria-label="Meny"
      @click="isOpen = !isOpen"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

      <nav id="main-nav" :class="{ open: isOpen }">
        <ul>
          <li><RouterLink to="/" @click="isOpen = false">Hem</RouterLink></li>
          <li><RouterLink to="/watches" @click="isOpen = false">Klockor</RouterLink></li>
          <li><RouterLink to="/add" @click="isOpen = false">Lägg till</RouterLink></li>
          <li><RouterLink to="/about" @click="isOpen = false">Om Vue</RouterLink></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: relative;
  padding-block: var(--space-md);
  border-bottom: 1px solid black;
  background-color: var(--color-white);
}

.header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo img {
  height: 25px;
  width: auto;
}

/* ===== Hamburgerknapp ===== */
.menu-toggle {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: var(--space-xs);
  background: none;
  border: none;
}

.menu-toggle span {
  display: block;
  width: 24px;
  height: 2px;
  background-color: var(--color-text);
}

/* ===== Meny: mobil (standard) ===== */
nav {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  background-color: var(--color-white);
  border-bottom: 1px solid black;
}

nav.open {
  display: block;
}

nav ul {
  display: flex;
  flex-direction: column;
  list-style: none;
}

nav a {
  display: block;
  padding: var(--space-md);
  text-decoration: none;
  font-weight: 500;
  font-size: 1rem;
}

nav a:hover {
  opacity: 0.7;
}

nav a.router-link-exact-active {
  text-decoration: underline;
  text-underline-offset: 6px;
}

/* ===== Meny: desktop ===== */
@media (min-width: 768px) {
  .menu-toggle {
    display: none;
  }

  nav {
    display: block;
    position: static;
    border: none;
  }

  nav ul {
    flex-direction: row;
    gap: var(--space-lg);
  }

  nav a {
    padding: 0;
    font-size: 0.875rem;
  }
}

</style>