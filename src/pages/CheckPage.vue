<template>
  <div class="check-page">
    <div class="page-header">
      <h2>检查学生信息</h2>
      <div class="header-icon">📋</div>
    </div>
    
    <div class="info-tip">
      <div class="tip-icon">💡</div>
      <p>请输入您的学号以验证身份并获取考试账号</p>
    </div>
    
    <form @submit.prevent="checkStudent" class="check-form">
      <div class="form-group">
        <label for="studentId">
          <span class="icon">🎓</span> 学号
        </label>
        <input
          id="studentId"
          v-model="studentId"
          type="text"
          placeholder="请输入学号"
          required
          class="form-input"
        />
        <div class="input-decoration"></div>
      </div>
      <button type="submit" class="btn btn-primary" :disabled="loading">
        <span class="btn-icon">{{ loading ? '⏳' : '🔍' }}</span>
        {{ loading ? '检查中...' : '检查信息' }}
      </button>
    </form>
    
    <div class="divider" v-if="studentInfo">
      <span class="divider-text">学生信息</span>
    </div>
    
    <div v-if="studentInfo" class="student-info">
      <div class="student-header">
        <h3>学生信息确认</h3>
        <div class="verification-badge">已验证 ✅</div>
      </div>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">
            <span class="icon">🆔</span> 学号
          </span>
          <span class="info-value">{{ studentInfo.studentId }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">
            <span class="icon">👤</span> 姓名
          </span>
          <span class="info-value">{{ studentInfo.name }}</span>
        </div>
        <!-- 模拟添加一些额外信息 -->
        <div class="info-item">
          <span class="info-label">
            <span class="icon">📚</span> 考试类型
          </span>
          <span class="info-value">OJ机试</span>
        </div>
        <div class="info-item">
          <span class="info-label">
            <span class="icon">⏰</span> 考试状态
          </span>
          <span class="info-value status-pending">待签到</span>
        </div>
      </div>
      <div class="next-step-info">
        <p>请确认信息无误后，点击下方按钮前往签到页面</p>
      </div>
      <button @click="goToCheckIn" class="btn btn-secondary">
        <span class="btn-icon">➡️</span>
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
  max-width: 600px;
  min-height: 600px;
  margin: 40px auto;
  padding: 40px 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

/* 页面标题区域 */
.page-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
}

.page-header h2 {
  margin: 0;
  color: #333;
  font-size: 28px;
}

.header-icon {
  font-size: 32px;
}

/* 提示信息区域 */
.info-tip {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background-color: #f0f7ff;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #4a6cf7;
  margin-bottom: 30px;
}

.tip-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.info-tip p {
  margin: 0;
  color: #555;
  font-size: 16px;
  line-height: 1.6;
}

/* 表单样式 */
.check-form {
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 25px;
  position: relative;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
  font-size: 18px;
}

.icon {
  font-size: 18px;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 18px;
  transition: border-color 0.3s, box-shadow 0.3s;
  background-color: #fafafa;
}

.form-input:focus {
  outline: none;
  border-color: #4a6cf7;
  box-shadow: 0 0 0 3px rgba(74, 108, 247, 0.1);
  background-color: white;
}

.input-decoration {
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, transparent, #4a6cf7, transparent);
  opacity: 0;
  transition: opacity 0.3s;
}

.form-input:focus + .input-decoration {
  opacity: 1;
}

/* 按钮样式 */
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 24px;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;
  font-weight: 500;
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.btn-icon {
  font-size: 18px;
}

.btn-primary {
  background-color: #4a6cf7;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #3a5ce7;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(74, 108, 247, 0.3);
}

.btn-secondary {
  background-color: #28a745;
  color: white;
  margin-top: 20px;
}

.btn-secondary:hover {
  background-color: #218838;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(40, 167, 69, 0.3);
}

/* 分隔线 */
.divider {
  position: relative;
  height: 1px;
  background-color: #eee;
  margin: 40px 0;
}

.divider-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: white;
  padding: 0 20px;
  color: #666;
  font-size: 16px;
  font-weight: 500;
}

/* 学生信息区域 */
.student-info {
  padding: 30px;
  background-color: #f8f9fa;
  border-radius: 12px;
  border: 2px solid #e9ecef;
  position: relative;
  overflow: hidden;
}

.student-info::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #4a6cf7, #28a745);
}

.student-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;
}

.student-header h3 {
  margin: 0;
  color: #333;
  font-size: 24px;
}

.verification-badge {
  background-color: #e6f4ea;
  color: #28a745;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;
}

/* 信息网格 */
.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-bottom: 25px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: white;
  border-radius: 8px;
  border-left: 3px solid #4a6cf7;
}

.info-label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #555;
  font-size: 16px;
  font-weight: 500;
}

.info-value {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.status-pending {
  color: #ffc107;
}

/* 下一步提示 */
.next-step-info {
  background-color: #fff3cd;
  padding: 15px;
  border-radius: 8px;
  border-left: 3px solid #ffc107;
  margin-bottom: 20px;
}

.next-step-info p {
  margin: 0;
  color: #856404;
  font-size: 16px;
  line-height: 1.6;
}
</style>