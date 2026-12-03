<script setup>
import logo from '../assets/logo.svg'
</script>

<template>
  <header class="header">
    <div class="container">
      <RouterLink to="/" class="logo">
        <img :src="logo" alt="Watchlist – startsida" />
      </RouterLink>

      <nav>
        <ul>
          <li><RouterLink to="/">Hem</RouterLink></li>
          <li><RouterLink to="/watches">Klockor</RouterLink></li>
          <li><RouterLink to="/add">Lägg till</RouterLink></li>
          <li><RouterLink to="/about">Om Vue</RouterLink></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  padding-block: var(--space-md);
  border-bottom: 1px solid black;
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

nav ul {
  display: flex;
  gap: var(--space-lg);
  list-style: none;
}

nav a {
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
}

nav a:hover {
    opacity: 0.7;
}

</style>