<template>
  <div class="exam-page">
    <h2>开始考试</h2>
    
    <div v-if="!examInfo" class="exam-form">
      <div v-if="!token">
        <p>需要提供有效的token才能开始考试</p>
        <button @click="goToCheck" class="btn btn-secondary">
          返回检查信息
        </button>
      </div>
      <div v-else class="token-info">
        <p>正在使用token获取考试信息...</p>
      </div>
    </div>
    
    <div v-else class="exam-info">
      <h3>考试账号信息</h3>
      <div class="account-details">
        <div class="detail-item">
          <span class="label">学号：</span>
          <span class="value">{{ examInfo.studentId }}</span>
        </div>
        <div class="detail-item">
          <span class="label">账号：</span>
          <span class="value">{{ examInfo.account }}</span>
          <button @click="copyToClipboard(examInfo.account)" class="copy-btn">复制</button>
        </div>
        <div class="detail-item">
          <span class="label">密码：</span>
          <span class="value">{{ examInfo.password }}</span>
          <button @click="copyToClipboard(examInfo.password)" class="copy-btn">复制</button>
        </div>
      </div>
      <p class="exam-note">请使用以上账号密码登录考试系统开始答题</p>
      <p class="exam-note">考试完成后，请通过顶部导航栏的"考生签退"选项进行签退</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import api from '../api/api'

const router = useRouter()
const route = useRoute()
const token = ref('')
const examInfo = ref<{
  studentId: string
  account: string
  password: string
} | null>(null)

onMounted(() => {
  // 从URL参数或localStorage获取token
  const urlToken = route.query.token as string
  const savedToken = localStorage.getItem('examToken')
  
  token.value = urlToken || savedToken || ''
  
  if (token.value) {
    getExamInfo()
  }
})

const getExamInfo = async () => {
  try {
    // 添加token到请求头
    api.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
    const response = await api.get('/exam')
    
    examInfo.value = {
      studentId: response.data.student_id,
      account: response.data.account,
      password: response.data.password
    }
    
    // 保存账号信息到localStorage，方便签退时使用
    localStorage.setItem('examAccount', response.data.account)
  } catch (error) {
    console.error('获取考试信息失败', error)
    alert('获取考试信息失败，请检查token是否有效')
    router.push('/check')
  }
}

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text).then(() => {
    alert('已复制到剪贴板')
  }).catch(() => {
    alert('复制失败，请手动复制')
  })
}

const goToCheck = () => {
  router.push('/check')
}

const goToCheckOut = () => {
  router.push('/check-out')
}
</script>

<style scoped>
.exam-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.exam-page h2 {
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.exam-form {
  text-align: center;
  padding: 20px;
}

.token-info {
  color: #666;
  font-style: italic;
}

.exam-info {
  background-color: #fff;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.exam-info h3 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.account-details {
  background-color: #f8f9fa;
  border-radius: 4px;
  padding: 20px;
  margin-bottom: 20px;
}

.detail-item {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.label {
  font-weight: 500;
  color: #555;
  min-width: 60px;
}

.value {
  flex: 1;
  padding: 8px 12px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin: 0 10px;
  word-break: break-all;
}

.copy-btn {
  padding: 6px 12px;
  background-color: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.copy-btn:hover {
  background-color: #5a6268;
}

.exam-note {
  text-align: center;
  color: #666;
  margin-bottom: 20px;
  padding: 10px;
  background-color: #fff3cd;
  border-radius: 4px;
  border: 1px solid #ffeaa7;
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
  width: 100%;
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

/* 移动设备适配 */
@media (max-width: 768px) {
  .exam-page {
    padding: 20px 15px;
  }
  
  .exam-info {
    padding: 20px 15px;
    margin-bottom: 20px;
  }
  
  .detail-item {
    margin-bottom: 12px;
  }
}

@media (max-width: 480px) {
  .exam-page {
    padding: 15px 12px;
  }
  
  .exam-info {
    padding: 15px;
    margin-bottom: 15px;
    border-radius: 8px;
  }
  
  /* 调整账号信息在移动设备上的布局 */
  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 15px;
  }
  
  .label {
    min-width: auto;
    width: 100%;
    font-size: 14px;
  }
  
  .value {
    margin: 0;
    width: 100%;
    padding: 10px 12px;
    font-size: 16px; /* 增大字体确保可读性 */
  }
  
  .copy-btn {
    width: 100%;
    padding: 10px;
    font-size: 16px;
    min-height: 44px;
  }
  
  /* 确保按钮在移动设备上足够大 */
  .btn {
    min-height: 44px;
    padding: 12px 20px;
    font-size: 16px;
  }
}
</style>