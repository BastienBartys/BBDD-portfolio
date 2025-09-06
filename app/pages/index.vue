<script setup lang="ts"></script>
<template>
  <div class="h-full flex bg-local-gradient">
    <Sidebar></Sidebar>
    <!-- <ProjectGrid></ProjectGrid> -->
  </div>
</template>
<style scoped>
/* Custom local gradient backgrounds */
.bg-local-gradient {
  background: linear-gradient(180deg, #a4bcd6 0%, #a4bbe4 20%, #fbd3a0 50%, #fcb77c 70%, #f99d5b 90%, #f37645 100%);
}

.bg-local-gradient-night {
  background: linear-gradient(180deg, #191970 0%, #002 100%);
}
</style>
