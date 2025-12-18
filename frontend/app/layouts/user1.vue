<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar (ไม่เลื่อน) -->
    <Sidebar />

    <!-- Content -->
    <div class="flex flex-col flex-1 bg-base-100">
      <!-- Navbar (ไม่เลื่อน) -->
      <div class="navbar bg-base-100 shadow shrink-0">
        <div class="text-xl font-bold px-4">
          Dashboard
        </div>
      </div>

      <!-- Page Content (เลื่อนเฉพาะตรงนี้) -->
      <main class="flex-1 p-6 overflow-y-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from "~/components/sideMenu.vue"
</script>
