<script setup>
definePageMeta({
  layout: 'admin'
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">Admin Dashboard</h1>

    <div class="grid grid-cols-3 gap-4">
      <div class="card bg-primary text-primary-content p-4">
        ผู้ใช้ทั้งหมด 120
      </div>
      <div class="card bg-secondary text-secondary-content p-4">
        ระบบออนไลน์
      </div>
      <div class="card bg-accent text-accent-content p-4">
        แจ้งเตือน 3
      </div>
    </div>
  </div>
</template>
