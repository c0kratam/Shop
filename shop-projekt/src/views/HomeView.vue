<template>
  <div class="row">
    <div class="col-md-4 mb-3" v-for="p in store.products" :key="p.id">
      <ProductCard :product="p" />
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from '@/stores/productStore'
import ProductCard from '@/components/ProductCard.vue'

const store = useProductStore()
</script>