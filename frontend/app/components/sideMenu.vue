<template>
  <aside
    :class="[
      'min-h-screen bg-base-200 transition-all duration-300',
      collapsed ? 'w-20' : 'w-64'
    ]"
  >
    <!-- Header -->
    <div class="h-16 flex items-center justify-between px-4">
      <span v-if="!collapsed" class="text-lg font-bold">
        My App
      </span>

      <button
        class="btn btn-sm btn-ghost"
        @click="collapsed = !collapsed"
      >
        ☰
      </button>
    </div>

    <!-- Menu -->
    <ul class="menu px-2">
      <li>
        <NuxtLink to="/" class="flex items-center gap-3">
          <span class="text-xl">🏠</span>
          <span v-if="!collapsed">Dashboard</span>
        </NuxtLink>
      </li>

      <li>
        <NuxtLink to="/" class="flex items-center gap-3">
          <span class="text-xl">👤</span>
          <span v-if="!collapsed">Users</span>
        </NuxtLink>
      </li>

      <li>
        <NuxtLink to="/dashboardIOT" class="flex items-center gap-3">
          <span class="text-xl">🔍</span>
          <span v-if="!collapsed">dashboradIOT</span>
        </NuxtLink>
      </li>

      <li class="">
        <NuxtLink to="/user/user1" class="flex items-center gap-3">
          <span class="text-xl">🔧</span>
          <span v-if="!collapsed">Settings</span>
        </NuxtLink>
      </li>

      <li class="">
        <NuxtLink to="/user2/user2" class="flex items-center gap-3">
          <span class="text-xl">🔧</span>
          <span v-if="!collapsed">Settings</span>
        </NuxtLink>
      </li>
      <li class="">
        <NuxtLink to="/admin/admin" class="flex items-center gap-3">
          <span class="text-xl">🔧</span>
          <span v-if="!collapsed">admin</span>
        </NuxtLink>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { ref } from "vue"

const collapsed = ref(false)
</script>
