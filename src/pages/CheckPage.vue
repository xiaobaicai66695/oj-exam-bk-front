<template>
  <div class="check-page">
    <h2>检查学生信息</h2>
    <form @submit.prevent="checkStudent" class="check-form">
      <div class="form-group">
        <label for="studentId">学号</label>
        <input
          id="studentId"
          v-model="studentId"
          type="text"
          placeholder="请输入学号"
          required
          class="form-input"
        />
      </div>
      <button type="submit" class="btn btn-primary" :disabled="loading">
        {{ loading ? '检查中...' : '检查信息' }}
      </button>
    </form>
    
    <div v-if="studentInfo" class="student-info">
      <h3>学生信息</h3>
      <p><strong>学号：</strong>{{ studentInfo.studentId }}</p>
      <p><strong>姓名：</strong>{{ studentInfo.name }}</p>
      <button @click="goToCheckIn" class="btn btn-secondary">
        前往签到
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const studentId = ref('')
const loading = ref(false)
const studentInfo = ref<{
  studentId: string
  name: string
  token: string
} | null>(null)

const checkStudent = async () => {
  if (!studentId.value) {
    alert('请输入学号')
    return
  }

  loading.value = true
  try {
    const response = await axios.post('/api/check', {
      student_id: studentId.value
    })
    
    studentInfo.value = {
      studentId: response.data.student_id,
      name: response.data.name,
      token: response.data.token
    }
    
    // 保存token到localStorage
    localStorage.setItem('examToken', response.data.token)
    localStorage.setItem('studentId', response.data.student_id)
  } catch (error) {
    console.error('检查学生信息失败', error)
    alert('检查学生信息失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

const goToCheckIn = () => {
  router.push('/check-in')
}
</script>

<style scoped>
.check-page {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.check-page h2 {
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.check-form {
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

.form-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form-input:focus {
  outline: none;
  border-color: #4a6cf7;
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
  margin-top: 10px;
}

.btn-secondary:hover {
  background-color: #218838;
}

.student-info {
  margin-top: 20px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 4px;
  border-left: 4px solid #4a6cf7;
}

.student-info h3 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #333;
}

.student-info p {
  margin: 8px 0;
  color: #555;
}
</style>