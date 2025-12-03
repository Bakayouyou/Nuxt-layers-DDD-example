<template>
  <div>
    <h1>Liste des articles</h1>
    <ArticleCard
      v-for="article in articles"
      :key="article.id"
      :article="article"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ArticleCard from '../components/ArticleCard.vue'

const articles = ref([
  { id: 1, title: 'Premier article' },
  { id: 2, title: 'Deuxième article' }
])
</script>
