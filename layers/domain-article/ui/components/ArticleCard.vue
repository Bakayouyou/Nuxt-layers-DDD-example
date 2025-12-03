<template>
  <UCard>
    <template #header>
      <h2 class="text-lg font-semibold">{{ article.title }}</h2>
    </template>

    <p>{{ article.summary }}</p>

    <template #footer>
      <UButton color="primary">
        <UIcon name="mdi:eye" /> Voir
      </UButton>
    </template>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ article: { id: number, title: string, summary: string } }>()
</script>
