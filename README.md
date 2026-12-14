# Watchlist – frontend

En Single Page Application byggd med Vue.js för att hålla koll på en klocksamling. Webbplatsen hämtar data från min egen webbtjänst från moment 2, och man kan visa, lägga till, uppdatera och ta bort klockor.

Laboration 3 i kursen Fullstack-utveckling med ramverk, Mittuniversitetet.

## Videodemonstration

▶️ **[Se videodemonstrationen på YouTube](https://youtu.be/MOEZLKqkRWo)**

## Funktioner

- Startsida med banner och kort information om klocksamlande
- Lista över klockor som hämtas från webbtjänsten
- Formulär för att lägga till en klocka
- Möjlighet att ta bort klockor
- Markera en klocka som ägd eller inte
- Info-sida med reflektioner kring Vue.js
- Responsiv design med navigering för mobil

## Tekniker

- [Vue 3](https://vuejs.org/) med Composition API (`<script setup>`)
- [Vue Router](https://router.vuejs.org/) för navigering mellan sidor
- [Vite](https://vite.dev/) som utvecklingsserver och byggverktyg
- Fetch API för anrop till webbtjänsten
- Komponentspecifik (scoped) CSS

## Projektstruktur

```
src/
├── assets/       # Global CSS, bilder och logga
├── components/   # Återanvändbara komponenter (header, footer, kort, formulär)
├── router/       # Routes för applikationen
├── views/        # Sidor: Hem, Klockor, Lägg till, Om Vue
├── App.vue       # Grundlayout med header, RouterView och footer
└── main.js       # Startpunkt för appen
```

## Installation

Klona repot och installera beroenden:

```sh
git clone https://github.com/Punttt/watchlist-frontend.git
cd watchlist-frontend
npm install
```

Starta utvecklingsservern:

```sh
npm run dev
```

Bygg för produktion:

```sh
npm run build
```

## Webbtjänst

Webbplatsen hämtar data från min webbtjänst [watch-api](https://github.com/Punttt/watch-api), som körs lokalt.

För att webbplatsen ska fungera behöver webbtjänsten vara igång först:

1. Starta MySQL i XAMPP
2. Starta webbtjänsten med `npm run dev` i watch-api-mappen
3. Webbtjänsten körs på `http://localhost:5000`

## Av

Pontus Johansson
