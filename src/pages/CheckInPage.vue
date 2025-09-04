<template>
  <div class="check-in-page">
    <h2>考生签到</h2>
    
    <div v-if="!qrCode" class="check-in-form">
      <div class="student-details">
        <h3>确认签到信息</h3>
        <p><strong>学号：</strong>{{ studentId }}</p>
        <p>请确认您的信息并点击下方按钮完成签到</p>
      </div>
      <button @click="checkIn" class="btn btn-primary" :disabled="loading">
        {{ loading ? '签到中...' : '确认签到' }}
      </button>
    </div>
    
    <div v-else class="qr-code-container">
      <h3>签到成功</h3>
      <p>请使用飞书扫描下方二维码确认身份</p>
      <img :src="qrCode" alt="签到二维码" class="qr-code" />
      <p class="scan-note">扫描完成后，请前往考试系统开始答题</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const studentId = ref('')
const loading = ref(false)
const qrCode = ref('')

onMounted(() => {
  // 从localStorage获取学生ID
  const savedStudentId = localStorage.getItem('studentId')
  if (savedStudentId) {
    studentId.value = savedStudentId
  } else {
    // 如果没有学生ID，重定向到检查页面
    router.push('/check')
  }
})

const checkIn = async () => {
  if (!studentId.value) {
    alert('请先完成学生信息检查')
    router.push('/check')
    return
  }

  loading.value = true
  try {
    console.log('开始发送签到请求，学号:', studentId.value)
    // 告诉axios我们期望接收二进制数据
    const response = await axios.post('/api/check-in', {
      student_id: studentId.value
    }, {
      responseType: 'arraybuffer'
    })
    
    console.log('签到请求成功，接收到二进制数据长度:', response.data.byteLength)
    
    // 将二进制数据转换为Base64
    const blob = new Blob([response.data], { type: 'image/png' })
    qrCode.value = URL.createObjectURL(blob)
    
    // 也可以转换为Base64格式
    // const reader = new FileReader()
    // reader.onloadend = () => {
    //   qrCode.value = reader.result as string
    // }
    // reader.readAsDataURL(blob)
  } catch (error) {
    console.error('签到失败详细信息:', error)
    if (error.response) {
      alert(`签到失败: ${error.response.status} ${error.response.statusText}`)
    } else if (error.request) {
      alert('签到失败: 无法连接到服务器，请检查网络')
    } else {
      alert('签到失败: ' + error.message)
    }
  } finally {
    loading.value = false
  }
}

// 前往考试按钮已移除
// const goToExam = () => {
//   // 获取保存在localStorage中的token
//   const token = localStorage.getItem('examToken')
//   if (token) {
//     // 使用token跳转到考试页面
//     router.push({ path: '/exam', query: { token } })
//   } else {
//     alert('请先完成信息检查获取token')
//     router.push('/check')
//   }
// }
</script>

<style scoped>
.check-in-page {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.check-in-page h2 {
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.check-in-form {
  text-align: center;
}

.student-details {
  margin-bottom: 20px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 4px;
  text-align: left;
}

.student-details h3 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #333;
}

.student-details p {
  margin: 8px 0;
  color: #555;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.btn-primary {
  background-color: #4a6cf7;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #3a5ce7;
}

.btn-secondary {
  background-color: #28a745;
  color: white;
}

.btn-secondary:hover {
  background-color: #218838;
}

.qr-code-container {
  text-align: center;
  padding: 20px;
}

.qr-code-container h3 {
  color: #28a745;
  margin-bottom: 15px;
}

.qr-code {
  max-width: 250px;
  margin: 20px auto;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 10px;
  background: white;
}

.scan-note {
  margin-top: 20px;
  color: #666;
  font-size: 14px;
  line-height: 1.5;
}
</style>