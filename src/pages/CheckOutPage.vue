<template>
  <div class="check-out-page">
    <h2>考生签退</h2>
    
    <div v-if="!checkOutResult" class="check-out-form">
      <div v-if="!account" class="no-account">
        <p>请输入您的考试账号进行签退</p>
        <div class="form-group">
          <label for="accountInput">考试账号</label>
          <input
            id="accountInput"
            v-model="manualAccount"
            type="text"
            placeholder="请输入考试账号"
            class="form-input"
          />
        </div>
        <button @click="useManualAccount()" class="btn btn-primary" :disabled="!manualAccount">
          确认使用此账号
        </button>
      </div>
      <div v-else class="account-confirm">
        <p><strong>当前账号：</strong>{{ account }}</p>
        <p>确认已完成所有题目并准备提交？</p>
        <div class="btn-group">
          <button @click="checkOut" class="btn btn-primary" :disabled="loading">
            {{ loading ? '签退中...' : '确认签退' }}
          </button>
          <button @click="resetExam" class="btn btn-secondary">
            取消
          </button>
        </div>
      </div>
    </div>
    
    <div v-else class="check-out-result">
      <h3>考试完成</h3>
      <div class="result-info">
        <div class="result-item">
          <span class="label">学号：</span>
          <span class="value">{{ checkOutResult.studentId }}</span>
        </div>
        <div class="result-item">
          <span class="label">账号：</span>
          <span class="value">{{ account }}</span>
        </div>
        <div class="result-item score">
          <span class="label">考试成绩：</span>
          <span class="value">{{ checkOutResult.score }} 分</span>
        </div>
      </div>
      <p class="congrats-message">恭喜您完成考试！</p>
      <button @click="resetExam" class="btn btn-primary">
        返回首页
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const account = ref('')
const manualAccount = ref('')
const loading = ref(false)
const checkOutResult = ref<{
  studentId: string
  score: number
} | null>(null)

onMounted(() => {
  // 从localStorage获取账号信息
  const savedAccount = localStorage.getItem('examAccount')
  if (savedAccount) {
    account.value = savedAccount
  }
})

const useManualAccount = () => {
  if (manualAccount.value) {
    account.value = manualAccount.value
  }
}

const checkOut = async () => {
  if (!account.value) {
    alert('请先输入考试账号')
    return
  }

  if (!confirm('确定要提交考试吗？提交后将无法继续答题。')) {
    return
  }

  loading.value = true
  try {
    console.log('开始发送签退请求，账号:', account.value)
    // 添加请求配置和头部信息
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
      // 启用详细响应日志
      validateStatus: (status) => true, // 不抛出4xx和5xx错误，由我们自己处理
    }
    
    const requestData = {
      account: account.value
    }
    console.log('请求数据:', requestData)
    
    const response = await axios.post('/api/check-out', requestData, config)
    
    console.log('签退请求响应状态:', response.status)
    console.log('签退请求响应头部:', response.headers)
    console.log('签退请求响应数据:', response.data)
    
    // 根据后端代码调整响应处理逻辑
    if (response.status === 200) {
      // 后端可能返回多种情况
      if (typeof response.data === 'object' && response.data !== null) {
        // 情况1: 正常返回学生ID和成绩
        // 支持两种格式的响应: {StudentID, Score} 和 {student_id, score}
        if ((response.data.StudentID && typeof response.data.Score === 'number') || 
            (response.data.student_id && typeof response.data.score === 'number')) {
          checkOutResult.value = {
            studentId: response.data.StudentID || response.data.student_id,
            score: response.data.Score || response.data.score
          }
          
          // 签退后清除localStorage中的相关信息
          localStorage.removeItem('examToken')
          localStorage.removeItem('studentId')
          localStorage.removeItem('examAccount')
        }
        // 情况2: 账号或密码错误
        else if (response.data.StudentID === '账号或密码错误') {
          alert('签退失败: 账号或密码错误')
        }
        // 情况3: 该账号还没签到
        else if (response.data.StudentID === '该账号还没签到') {
          alert('签退失败: 请先完成签到')
        }
        // 其他情况
        else {
          console.error('未知的响应格式:', response.data)
          alert('签退失败: 服务器返回未知格式的数据')
        }
      } else {
        console.error('无效的响应数据类型:', typeof response.data)
        alert('签退失败: 服务器返回无效数据')
      }
    } else {
      // 处理非200状态码
      let errorMessage = `签退失败: ${response.status} ${response.statusText || '未知错误'}`
      
      if (response.data) {
        if (typeof response.data === 'string') {
          errorMessage += `: ${response.data}`
        } else if (response.data.error) {
          errorMessage += `: ${response.data.error}`
        } else {
          errorMessage += `: ${JSON.stringify(response.data)}`
        }
      }
      
      alert(errorMessage)
      console.error('服务器错误响应:', response.data)
    }
  } catch (error) {
    console.error('签退失败详细信息:', error)
    if (error.response) {
      let errorMessage = `签退失败: ${error.response.status} ${error.response.statusText}`
      
      if (error.response.data) {
        if (typeof error.response.data === 'string') {
          errorMessage += `: ${error.response.data}`
        } else if (error.response.data.error) {
          errorMessage += `: ${error.response.data.error}`
        } else {
          errorMessage += `: ${JSON.stringify(error.response.data)}`
        }
      }
      
      alert(errorMessage)
      console.error('服务器错误响应:', error.response.data)
    } else if (error.request) {
      alert('签退失败: 无法连接到服务器，请检查网络')
    } else {
      alert(`签退失败: ${error.message}`)
    }
  } finally {
    loading.value = false
  }
}

const resetExam = () => {
  // 清除所有考试相关的localStorage数据
  localStorage.removeItem('examToken')
  localStorage.removeItem('studentId')
  localStorage.removeItem('examAccount')
  
  // 重定向到首页
  router.push('/check')
}
</script>

<style scoped>
.check-out-page {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.check-out-page h2 {
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.check-out-form {
  text-align: center;
  padding: 20px;
}

.no-account {
  color: #666;
  text-align: left;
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

.account-confirm {
  text-align: left;
}

.account-confirm p {
  margin-bottom: 15px;
  color: #555;
}

.btn-group {
  display: flex;
  gap: 10px;
  margin-top: 20px;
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
  flex: 1;
}

.btn-primary:hover:not(:disabled) {
  background-color: #3a5ce7;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
  flex: 1;
}

.btn-secondary:hover {
  background-color: #5a6268;
}

.check-out-result {
  padding: 20px;
  text-align: center;
}

.check-out-result h3 {
  color: #28a745;
  margin-bottom: 20px;
}

.result-info {
  background-color: #f8f9fa;
  border-radius: 4px;
  padding: 20px;
  margin-bottom: 20px;
}

.result-item {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.result-item:last-child {
  margin-bottom: 0;
}

.result-item.score .value {
  color: #28a745;
  font-size: 24px;
  font-weight: bold;
}

.label {
  font-weight: 500;
  color: #555;
  min-width: 80px;
}

.value {
  flex: 1;
  text-align: right;
  color: #333;
}

.congrats-message {
  font-size: 18px;
  color: #666;
  margin-bottom: 20px;
  font-style: italic;
}
</style>