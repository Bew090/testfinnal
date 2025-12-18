<template><div class="bg-gray-400">
  <div class="min-h-screen flex items-center justify-center bg-black-800">
    <div class="card w-full max-w-md shadow-2xl bg-base-100">
      <div class="card-body bg-gray-800 rounded-lg">
        <h2 class="text-2xl font-bold text-center">เข้าสู่ระบบ</h2>

       

        <!-- Username -->
        <div class="form-control">
          <label class="label">
            <span class="label-text pr-[20px] text-lg">ชื่อผู้ใช้</span>
          </label>
          <input
            v-model="form.username"
            type="text"
            placeholder="username"
            class="input input-bordered"
          />
        </div>

        <!-- Password -->
        <div class="form-control">
          <label class="label">
            <span class="label-text pr-[12px] text-lg">รหัสผ่าน</span>
          </label>
          <input
            v-model="form.password" 
            :type="showPassword ? 'text' : 'password'"
            type="password"
            placeholder="password"
            class="input input-bordered"
            required
          />

        </div>

        <!-- Button -->
        <div class="form-control mt-4 jsutify-center text-center">
          <button class="btn btn-primary text-lg" @click="login">
            เข้าสู่ระบบ
          </button>
        </div>
        <div class="form-control mt-4 jsutify-center text-center">
        <label class="label">
            <NuxtLink to="/forgot-password" class="label-text-alt link link-hover">
              ลืมรหัสผ่าน?
            </NuxtLink>
          </label>
        </div>
        <!-- Register -->
        <p class="text-center mt-4 text-sm">
          ยังไม่มีบัญชี?
          <NuxtLink to="/register" class="link link-primary">สมัครสมาชิก</NuxtLink>
        </p>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup>
     definePageMeta({
        layout: 'login'
    })

import { reactive } from 'vue'

const form = reactive({
  email: '',
  username: '',
  password: ''
})

const login = () => {
  console.log('login data:', form)
  // TODO: เรียก API backend (Express / Auth)
}
</script>
