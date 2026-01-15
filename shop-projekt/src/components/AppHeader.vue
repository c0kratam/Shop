<template>
  <nav class="navbar navbar-dark bg-dark">
    <div class="container">
      <router-link class="navbar-brand" to="/">Webshop</router-link>

      <div>
        <router-link class="btn btn-outline-light me-2" to="/">Termékek</router-link>
        <router-link class="btn btn-outline-light" to="/cart">
          Kosár
          <span class="badge bg-danger ms-1">{{ store.cartCount }}</span>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useProductStore } from '@/stores/productStore'
const store = useProductStore()
</script>