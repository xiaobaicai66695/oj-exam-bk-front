<template>
  <div class="check-out-page">
    <div class="page-header">
      <h2>考生签退</h2>
      <div class="header-icon">📝</div>
    </div>
    
    <div v-if="!checkOutResult" class="check-out-form">
      <div class="form-card">
        <div class="card-header">
          <h3>签退确认</h3>
          <div class="step-indicator">
            <div class="step completed">1. 身份验证</div>
            <div class="step completed">2. 考试</div>
            <div class="step active">3. 签退</div>
          </div>
        </div>
        
        <div v-if="!account" class="no-account">
          <div class="info-tip">
            <div class="tip-icon">💡</div>
            <p>请输入您的考试账号进行签退操作</p>
          </div>
          <div class="form-group">
            <label for="accountInput">
              <span class="icon">🆔</span> 考试账号
            </label>
            <input
              id="accountInput"
              v-model="manualAccount"
              type="text"
              placeholder="请输入考试账号"
              class="form-input"
            />
            <div class="input-decoration"></div>
          </div>
          <button @click="useManualAccount()" class="btn btn-primary" :disabled="!manualAccount">
            <span class="btn-icon">✓</span>
            确认使用此账号
          </button>
        </div>
        
        <div v-else class="account-confirm">
          <div class="warning-badge">⚠️ 重要提示</div>
          <div class="account-details">
            <div class="detail-item">
              <span class="detail-label">
                <span class="icon">👤</span> 考试账号
              </span>
              <span class="detail-value">{{ account }}</span>
            </div>
          </div>
          
          <div class="confirmation-steps">
            <div class="step-item">
              <div class="step-number">1</div>
              <div class="step-content">
                <p>请确保已完成所有题目</p>
              </div>
            </div>
            <div class="step-item">
              <div class="step-number">2</div>
              <div class="step-content">
                <p>检查代码是否已全部提交</p>
              </div>
            </div>
            <div class="step-item">
              <div class="step-number">3</div>
              <div class="step-content">
                <p>确认准备结束本次考试</p>
              </div>
            </div>
          </div>
          
          <div class="btn-group">
            <button @click="checkOut" class="btn btn-primary" :disabled="loading">
              <span class="btn-icon">{{ loading ? '⏳' : '📤' }}</span>
              {{ loading ? '签退中...' : '确认签退' }}
            </button>
            <button @click="resetExam" class="btn btn-secondary">
              <span class="btn-icon">↩️</span>
              取消
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="check-out-result">
      <div class="success-card">
        <div class="success-header">
          <div class="success-icon">{{ checkOutResult.score === 0 ? '⚠️' : '🎉' }}</div>
          <h3>{{ checkOutResult.score === 0 ? '考试结束' : '考试完成' }}</h3>
        </div>
        
        <div class="result-info">
          <div class="info-section">
            <h4>考试信息</h4>
            <div class="result-grid">
              <div class="result-item">
                <span class="label">
                  <span class="icon">🆔</span> 学号
                </span>
                <span class="value">{{ checkOutResult.studentId }}</span>
              </div>
              <div class="result-item">
                <span class="label">
                  <span class="icon">👤</span> 账号
                </span>
                <span class="value">{{ account }}</span>
              </div>
              <div class="result-item score" :class="{ 'zero-score': checkOutResult.score === 0 }">
                <span class="label">
                  <span class="icon">{{ checkOutResult.score === 0 ? '⚠️' : '🏆' }}</span> 考试成绩
                </span>
                <span class="value">{{ checkOutResult.score }} 分</span>
              </div>
              <div class="result-item">
                <span class="label">
                  <span class="icon">✅</span> 考试状态
                </span>
                <span class="value status-completed">已完成</span>
              </div>
            </div>
          </div>
          
          <div v-if="checkOutResult.score === 0" class="warning-badge">
            <div class="badge-icon">⚠️</div>
            <p>您的成绩为0分，请检查您的考试情况</p>
          </div>
          <div v-else class="achievement-badge">
            <div class="badge-icon">🏅</div>
            <p>成功完成考试！</p>
          </div>
        </div>
        
        <p class="result-message" :class="{ 'warning-message': checkOutResult.score === 0 }">
          {{ checkOutResult.score === 0 ? '请检查您的考试答题情况，如有疑问请联系监考老师。' : '恭喜您完成本次OJ机试！' }}
        </p>
        
        <div class="next-actions">
          <button @click="resetExam" class="btn btn-primary">
            <span class="btn-icon">🏠</span>
            返回首页
          </button>
        </div>
      </div>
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

// 移除自动从localStorage获取账号的逻辑，确保用户必须手动输入考试账号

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

/* 表单卡片 */
.form-card {
  background-color: white;
  border-radius: 12px;
  border: 2px solid #e9ecef;
  overflow: hidden;
  transition: box-shadow 0.3s;
}

.form-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

/* 卡片头部 */
.card-header {
  background-color: #f8f9fa;
  padding: 25px;
  border-bottom: 1px solid #e9ecef;
}

.card-header h3 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 22px;
}

/* 步骤指示器 */
.step-indicator {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.step {
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
}

.step.completed {
  background-color: #e6f4ea;
  color: #28a745;
}

.step.active {
  background-color: #4a6cf7;
  color: white;
}

/* 提示信息 */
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

/* 警告徽章 */
.warning-badge {
  background-color: #fff3cd;
  color: #856404;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 25px;
  text-align: center;
}

/* 账号详情 */
.account-details {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #555;
  font-size: 16px;
  font-weight: 500;
}

.detail-value {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

/* 确认步骤 */
.confirmation-steps {
  margin-bottom: 30px;
}

.step-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 15px;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.step-item:last-child {
  margin-bottom: 0;
}

.step-number {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: #4a6cf7;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  flex-shrink: 0;
}

.step-content p {
  margin: 0;
  color: #555;
  font-size: 16px;
  line-height: 1.6;
}

/* 表单样式 */
.no-account,
.account-confirm {
  padding: 30px;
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
  font-weight: 500;
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.btn-icon {
  font-size: 18px;
}

.btn-group {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}

.btn-primary {
  background-color: #4a6cf7;
  color: white;
  flex: 1;
}

.btn-primary:hover:not(:disabled) {
  background-color: #3a5ce7;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(74, 108, 247, 0.3);
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
  flex: 1;
}

.btn-secondary:hover {
  background-color: #5a6268;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(108, 117, 125, 0.3);
}

/* 成功卡片 */
.success-card {
  background-color: white;
  border-radius: 12px;
  border: 2px solid #e6f4ea;
  overflow: hidden;
  transition: box-shadow 0.3s;
}

.success-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

/* 成功头部 */
.success-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 25px 20px;
  background-color: #e6f4ea;
  text-align: center;
}

.success-icon {
  font-size: 64px;
  margin-bottom: 15px;
}

.success-header h3 {
  margin: 0;
  color: #28a745;
  font-size: 28px;
}

/* 结果信息 */
.result-info {
  padding: 30px 25px;
}

.info-section {
  margin-bottom: 30px;
}

.info-section h4 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 20px;
}

.result-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.result-item.score {
  border-left: 4px solid #28a745;
  background-color: #e6f4ea;
}

.result-item .label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  color: #555;
  font-size: 16px;
}

.result-item .value {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.result-item.score .value {
  color: #28a745;
  font-size: 28px;
  font-weight: bold;
}

.status-completed {
  color: #28a745;
  font-weight: 600;
}

/* 成就徽章 */
.achievement-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  background-color: #fff8e6;
  padding: 20px;
  border-radius: 12px;
  border-left: 4px solid #ffc107;
  margin-bottom: 25px;
}

.warning-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  background-color: #fff5f5;
  padding: 20px;
  border-radius: 12px;
  border-left: 4px solid #f44336;
  margin-bottom: 25px;
}

.badge-icon {
  font-size: 32px;
}

.achievement-badge p {
  margin: 0;
  font-size: 18px;
  color: #856404;
  font-weight: 500;
}

.warning-badge p {
  margin: 0;
  font-size: 18px;
  color: #c62828;
  font-weight: 500;
}

.result-message {
  text-align: center;
  font-size: 18px;
  color: #333;
  margin-bottom: 30px;
  line-height: 1.6;
}

.result-message.warning-message {
  color: #c62828;
  font-weight: 500;
}

.zero-score {
  border-left: 4px solid #f44336 !important;
  background-color: #fff5f5 !important;
}

.zero-score .value {
  color: #c62828 !important;
}

/* 后续操作 */
.next-actions {
  padding: 0 25px 30px;
}

.next-actions .btn {
  width: 100%;
}

/* 移动设备适配 */
@media (max-width: 768px) {
  .checkout-page {
    padding: 20px 15px;
  }
  
  .form-group {
    margin-bottom: 20px;
  }
  
  .form-control {
    padding: 12px 16px;
    font-size: 16px;
  }
  
  .btn {
    min-height: 44px;
    padding: 12px 20px;
    font-size: 16px;
  }
  
  .result-message {
    font-size: 16px;
    margin-bottom: 20px;
  }
}

@media (max-width: 480px) {
  .checkout-page {
    padding: 15px 12px;
    max-width: 100%;
  }
  
  .checkout-form {
    padding: 20px 15px;
  }
  
  .form-group {
    margin-bottom: 20px;
  }
  
  .form-label {
    font-size: 16px;
    margin-bottom: 8px;
  }
  
  .form-control {
    min-height: 44px;
    padding: 12px 16px;
    font-size: 16px;
  }
  
  /* 调整结果展示区域在移动设备上的样式 */
  .result-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 15px;
  }
  
  .result-item .label {
    font-size: 14px;
  }
  
  .result-item.score .value {
    font-size: 24px;
  }
  
  /* 调整成就徽章和警告徽章 */
  .achievement-badge,
  .warning-badge {
    padding: 15px;
    margin-bottom: 20px;
    flex-direction: column;
    gap: 10px;
  }
  
  .badge-icon {
    font-size: 28px;
  }
  
  .achievement-badge p,
  .warning-badge p {
    font-size: 16px;
    text-align: center;
  }
  
  /* 调整后续操作区域 */
  .next-actions {
    padding: 0 15px 20px;
  }
}
</style>