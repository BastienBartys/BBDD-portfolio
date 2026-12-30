<script setup lang="ts"></script>

<!-- A thin paper band with ruler ticks between hairlines. Case study pages pin it to the
     top and bottom of the content. It appears several times per page: no id. -->
<template>
    <div class="separator-band h-8 w-full" aria-hidden="true"></div>
</template>

<style scoped>
.separator-band {
    background:
        repeating-linear-gradient(90deg, var(--color-hairline) 0 1px, transparent 1px 32px) center / 100% 8px no-repeat,
        var(--color-paper-2);
    border-block: 1px solid var(--color-hairline);
}
</style>
