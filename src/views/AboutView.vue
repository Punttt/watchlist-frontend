<script setup>
</script>

<template>
  <section class="container-sm">
    <h1>Om Vue</h1>

    <h2>Installation och uppstart</h2>
    <p>Jag följde Mattias startföreläsning och skapade projektet som ett npm-paket med npm create vue@latest. Det liknar hur vi har arbetat tidigare i utbildningen, så det kändes bekant. Vue Router installerade jag i efterhand med npm och kopplade in i applikationen.</p>

    <h2>Hur gick det att komma igång?</h2>
    <p>Det var smidigt att komma igång. Att varje komponent är uppdelad i script, template och style är en väldigt logisk metod som gör koden lätt att förstå. Man ser direkt vad en komponent gör, hur den ser ut och hur den är stylad, i en och samma fil.</p>

    <h2>Vad har gått bra?</h2>
    <p>Jag gillar att Vue är komponentbaserat. I en parallellkurs arbetar vi med PHP, och där såg jag en del likheter med just komponenttänket, att dela upp en sida i mindre, återanvändbara delar. Jag uppskattar också att man kan ha en global CSS-fil för grundstilar och variabler, och samtidigt lägga styling som bara gäller en specifik komponent med scoped CSS.</p>

    <h2>Vad var svårt?</h2>
    <p>Det som tog längst tid att förstå var hur komponenter pratar med varandra: att data skickas ned till en komponent med props, och att händelser skickas upp till föräldern med emits. Routingen krävde också lite felsökning i början, innan jag förstod hur router-filen, main.js och RouterView hänger ihop. Det tog även en stund att vänja sig vid att man skriver .value på reaktiva variabler i script-delen men inte i templaten.</p>

    <h2>Vill jag arbeta mer med Vue?</h2>
    <p>Kort och gott: jag gillar Vue. Det känns enklare och mer lättöverskådligt än andra ramverk jag har provat, och det är något jag gärna arbetar vidare med i projektuppgiften.</p>
  </section>
</template>

<style scoped>
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
</style>