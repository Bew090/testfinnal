<script setup>
import { onMounted, ref } from 'vue'
import mqtt from 'mqtt'
import { Chart } from 'chart.js/auto'

const temp = ref('--')
const status = ref('OFFLINE 🔴')
const alertText = ref('No Alert')
const rows = ref([])

let chart

onMounted(() => {
  const client = mqtt.connect('ws://192.168.10.10:9001', {
    username: 'esp32user',
    password: '1234',
  })

  const ctx = document.getElementById('chart')

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [
        {
          label: 'Temperature (°C)',
          data: [],
          borderColor: '#3b82f6',
          tension: 0.3,
        },
      ],
    },
  })

  client.on('connect', () => {
    client.subscribe('vecskill/sensor')
  })

  client.on('message', (_, message) => {
    const d = JSON.parse(message.toString())

    temp.value = d.temp + ' °C'
    status.value = 'ONLINE 🟢'

    chart.data.labels.push(new Date().toLocaleTimeString())
    chart.data.datasets[0].data.push(d.temp)
    chart.update()

    rows.value.unshift({
      time: new Date().toLocaleString(),
      t: d.temp,
      p: d.press,
      a: d.alt,
    })

    alertText.value = d.temp > 35
      ? '⚠️ High Temperature!'
      : 'Normal'
  })
})
</script>

<template>
  <div class="p-6 bg-base-200 min-h-screen">
    <h1 class="text-2xl font-bold mb-4">ESP32 Web Dashboard</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

      <!-- Temp -->
      <div class="card bg-base-100 shadow">
        <div class="card-body">
          <h2 class="card-title">Temperature</h2>
          <p class="text-4xl font-bold">{{ temp }}</p>
        </div>
      </div>

      <!-- Status -->
      <div class="card bg-base-100 shadow">
        <div class="card-body">
          <h2 class="card-title">Status</h2>
          <p class="text-2xl">{{ status }}</p>
        </div>
      </div>

      <!-- Chart -->
      <div class="card bg-base-100 shadow md:col-span-2">
        <div class="card-body">
          <canvas id="chart"></canvas>
        </div>
      </div>

      <!-- Table -->
      <div class="card bg-base-100 shadow md:col-span-2">
        <div class="card-body overflow-x-auto">
          <table class="table table-zebra">
            <thead>
              <tr>
                <th>Time</th>
                <th>Temp</th>
                <th>Press</th>
                <th>Alt</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(r, i) in rows" :key="i">
                <td>{{ r.time }}</td>
                <td>{{ r.t }}</td>
                <td>{{ r.p }}</td>
                <td>{{ r.a }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Alert -->
      <div class="card bg-base-100 shadow md:col-span-2">
        <div class="card-body">
          <h2 class="card-title">Alert</h2>
          <p
            class="font-bold"
            :class="alertText.includes('⚠️') ? 'text-error' : 'text-success'"
          >
            {{ alertText }}
          </p>
        </div>
      </div>

    </div>
  </div>
</template>
