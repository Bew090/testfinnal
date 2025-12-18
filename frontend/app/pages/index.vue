<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold">หน้าแอดมิน (CRUD)</h1>
      <button class="btn btn-primary" @click="openAdd">+ เพิ่มข้อมูล</button>
     <NuxtLink to="/login" class="btn btn-primary">
  ไปหน้า Login
</NuxtLink>
    </div>

    <div class="overflow-x-auto  ">
      <table class="table table-zebra w-full">
        <thead>
          <tr>
            <th>#</th>
            <th>ชื่อ</th>
            <th>Email</th>
            <th>สถานะ</th>
            <th class="text-center">จัดการ</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in users" :key="item.id">
            <th>{{ index + 1 }}</th>
            <td>{{ item.name }}</td>
            <td>{{ item.email }}</td>
            <td>
              <span class="badge badge-success" v-if="item.active">Active</span>
              <span class="badge badge-error" v-else>Inactive</span>
            </td>
            <td class="text-center space-x-2">
              <button class="btn btn-sm btn-warning" @click="openEdit(item)">แก้ไข</button>
              <button class="btn btn-sm btn-error" @click="remove(item.id)">ลบ</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal เพิ่ม / แก้ไข -->
    <dialog class="modal" :class="{ 'modal-open': showModal }">
      <div class="modal-box">
        <h3 class="font-bold text-lg mb-4">
          {{ isEdit ? 'แก้ไขข้อมูล' : 'เพิ่มข้อมูล' }}
        </h3>

        <div class="form-control mb-3">
          <label class="label">ชื่อ</label>
          <input v-model="form.name" class="input input-bordered" />
        </div>

        <div class="form-control mb-3">
          <label class="label">Email</label>
          <input v-model="form.email" class="input input-bordered" />
        </div>

        <div class="form-control mb-3">
          <label class="label cursor-pointer">
            <span class="label-text">Active</span>
            <input type="checkbox" class="toggle" v-model="form.active" />
          </label>
        </div>

        <div class="modal-action">
          <button class="btn" @click="close">ยกเลิก</button>
          <button class="btn btn-primary" @click="save">บันทึก</button>
        </div>
      </div>
    </dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// mock data
const users = ref([
  { id: 1, name: 'Admin', email: 'admin@test.com', active: true },
  { id: 2, name: 'User A', email: 'user@test.com', active: false },
  
])

const showModal = ref(false)
const isEdit = ref(false)

const form = ref({
  id: null,
  name: '',
  email: '',
  active: true,
})

function openAdd() {
  isEdit.value = false
  form.value = { id: null, name: '', email: '', active: true }
  showModal.value = true
}

function openEdit(item) {
  isEdit.value = true
  form.value = { ...item }
  showModal.value = true
}

function save() {
  if (isEdit.value) {
    const index = users.value.findIndex(u => u.id === form.value.id)
    if (index !== -1) users.value[index] = { ...form.value }
  } else {
    users.value.push({
      ...form.value,
      id: Date.now(),
    })
  }
  close()
}

function remove(id) {
  if (confirm('ยืนยันการลบข้อมูล?')) {
    users.value = users.value.filter(u => u.id !== id)
  }
}

function close() {
  showModal.value = false
}
</script>
