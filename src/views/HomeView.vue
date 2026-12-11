<script setup>
    import HeroSection from '@/components/HeroSection.vue';
</script>

<template>
    <HeroSection />
    <section class="intro container">
        <h2>För dig som gillar klockor</h2>
        <p>Klockor är mer än ett sätt att hålla koll på tiden. För många är det ett intresse som handlar om hantverk, design och historia, oavsett om det gäller en Casio för några hundralappar eller en Rolex som man drömt om i flera år.</p>
        <p>Watchlist är byggd för dig som delar det intresset. Här samlar du klockorna du redan äger och klockorna du önskar dig på ett och samma ställe. Lägg till nya modeller, markera när en önskeklocka har blivit din, och få en tydlig överblick över din samling.</p>
    </section>
</template>

<style scoped>
    .intro {
        padding-block: var(--space-xl);
        text-align: center;
    }

    .intro h2 {
        margin-bottom: var(--space-md);
    }
</style>