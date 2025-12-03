<template>
  <div class="p-6 space-y-6">
    <h1 class="text-3xl font-bold">Liste des Clients</h1>
    
    <UInput placeholder="Rechercher un client..." clearable />

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <ClientCard
        v-for="client in clients"
        :key="client.id"
        :client="client"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ClientCard from '../../ui/components/ClientCard.vue'
import { ref } from 'vue'

const clients = ref([
  { id: 1, name: 'Client A', email: 'a@example.com' },
  { id: 2, name: 'Client B', email: 'b@example.com' },
  { id: 3, name: 'Client C', email: 'c@example.com' }
])
</script>
