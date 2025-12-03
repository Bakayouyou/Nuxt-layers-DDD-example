<template>
  <div class="p-6 space-y-6">
    <h1 class="text-3xl font-bold">Liste des Articles</h1>

    <UInput placeholder="Rechercher un article..." clearable />

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <ArticleCard
        v-for="article in articles"
        :key="article.id"
        :article="article"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ArticleCard from '../../ui/components/ArticleCard.vue'
import { ref } from 'vue'

const articles = ref([
  { id: 1, title: 'Premier article', summary: 'Résumé rapide 1' },
  { id: 2, title: 'Deuxième article', summary: 'Résumé rapide 2' },
  { id: 3, title: 'Troisième article', summary: 'Résumé rapide 3' }
])
</script>
