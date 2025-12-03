<template>
  <UCard>
    <template #header>
      <h2 class="text-lg font-semibold">{{ client.name }}</h2>
    </template>

    <p>Email: {{ client.email }}</p>

    <template #footer>
      <div class="flex justify-end gap-2">
        <UButton color="primary">
          <UIcon name="mdi:pencil" /> Éditer
        </UButton>
        <UButton color="error">
          <UIcon name="mdi:delete" /> Supprimer
        </UButton>
      </div>
    </template>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ client: { id: number, name: string, email: string } }>()
</script>
