<template>
  <div class="success-page">
    <div class="success-icon">
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="40" fill="#28a745" fill-opacity="0.1"/>
        <path d="M25 40L35 50L55 30" stroke="#28a745" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <h2>{{ title || '操作成功' }}</h2>
    <p class="success-message">{{ message || '您的操作已成功完成' }}</p>
    <div v-if="details" class="success-details">
      <div v-for="(value, key) in details" :key="key" class="detail-item">
        <span class="label">{{ key }}：</span>
        <span class="value">{{ value }}</span>
      </div>
    </div>
    <div class="btn-group">
      <button @click="goBack" class="btn btn-secondary">
        返回
      </button>
      <button @click="goHome" class="btn btn-primary">
        回到首页
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

interface Props {
  title?: string
  message?: string
  details?: Record<string, string | number>
}

const router = useRouter()
const props = withDefaults(defineProps<Props>(), {
  title: '操作成功',
  message: '您的操作已成功完成',
  details: () => ({})
})

const goBack = () => {
  router.back()
}

const goHome = () => {
  router.push('/check')
}
</script>

<style scoped>
.success-page {
  max-width: 500px;
  margin: 0 auto;
  padding: 40px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.success-icon {
  margin-bottom: 20px;
}

.success-page h2 {
  margin-bottom: 15px;
  color: #333;
}

.success-message {
  margin-bottom: 30px;
  color: #666;
  font-size: 16px;
}

.success-details {
  background-color: #f8f9fa;
  border-radius: 4px;
  padding: 20px;
  margin-bottom: 30px;
  text-align: left;
}

.detail-item {
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.label {
  font-weight: 500;
  color: #555;
}

.value {
  color: #333;
}

.btn-group {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background-color: #4a6cf7;
  color: white;
}

.btn-primary:hover {
  background-color: #3a5ce7;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #5a6268;
}
</style>