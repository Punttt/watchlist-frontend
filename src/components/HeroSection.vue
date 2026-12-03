<script setup>
</script>

<template>
    <section class="hero">
        <div class="container hero__content">
            <h1>Klockor med karaktär</h1>
            <p>Upptäck handplockade klockor för alla tillfällen.</p>
            <RouterLink to="/watches" class="hero__btn">Se klockorna</RouterLink>
        </div>
    </section>
</template>

<style scoped>
    .hero {
        min-height: 95vh;
        display: flex;
        align-items: center;
        background-image:
            linear-gradient(rgba(0, 0, 0, 0.45), rgba(206, 52, 52, 0.45)),
            url('../assets/hero-wallpaper.webp');
        background-size: cover;
        background-position: center;
        color: var(--color-white);    
    }

    .hero__content {
        max-width: 700px;
        margin-inline: auto;
        text-align: center; 
    }

    .hero__content p {
        margin-block: var(--space-md) var(--space-lg);
        font-size: 1.125rem;
    }

    .hero__btn {
        display: inline-block;
        padding: var(--space-sm) var(--space-lg);
        background: var(--color-bg);
        color: var(--color-white);
        border-radius: 50px;
        text-decoration: none;
        font-weight: 600;
    }

    .hero__btn:hover {
        box-shadow: 0 4px 20px var(--color-bg)
    }
</style>