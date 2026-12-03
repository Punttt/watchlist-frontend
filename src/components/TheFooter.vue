<template>
    <footer class="footer">
        <div class="container">
            <p>&copy; Stenstan Digital</p>
        </div>
    </footer>
</template>

<style scoped>
    .footer {
        padding-block: var(--space-md);
        background-color: var(--color-bg);
        border-top: 1px solid black;
    }

    .footer .container {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    p {
        font-size: 12px;
        color: var(--color-white);
    }
</style>