<template>
  <div class="home-page">
    <div class="hero-section">
      <h2>欢迎使用软件部OJ机试系统</h2>
      <p>高效、公平、便捷的编程考试平台</p>
      <div class="btn-group">
        <router-link to="/check" class="btn btn-primary">
          开始考试
        </router-link>
        <router-link to="/check-out" class="btn btn-secondary">
          考生签退
        </router-link>
      </div>
    </div>

    <div class="features-section">
      <div class="feature-card card">
        <div class="feature-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4a6cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h3 class="card-title">身份验证</h3>
        <p>通过学号验证身份，确保考试公平公正</p>
      </div>

      <div class="feature-card card">
        <div class="feature-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4a6cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="16" x2="12" y2="12"></line>
            <line x1="8" y1="8" x2="12" y2="12"></line>
          </svg>
        </div>
        <h3 class="card-title">二维码签到</h3>
        <p>扫描二维码快速签到，实时通知考试状态</p>
      </div>

      <div class="feature-card card">
        <div class="feature-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4a6cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
        </div>
        <h3 class="card-title">自动评分</h3>
        <p>考试结束后自动评分，快速获取成绩反馈</p>
      </div>
    </div>

    <div class="exam-info card">
      <h3 class="card-title">考试须知</h3>
      <ul class="info-list">
        <li>请确保网络连接稳定，避免考试中断</li>
        <li>考试过程中请勿刷新页面或关闭浏览器</li>
        <li>完成答题后请及时签退，获取最终成绩</li>
        <li>如遇技术问题，请联系现场工作人员</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
}

.hero-section {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #4a6cf7 0%, #3a5ce7 100%);
  color: white;
  border-radius: 10px;
  margin-bottom: 40px;
}

.hero-section h2 {
  font-size: 32px;
  margin-bottom: 15px;
  font-weight: 700;
}

.hero-section p {
  font-size: 18px;
  margin-bottom: 30px;
  opacity: 0.9;
}

.btn-group {
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

/* 按钮样式 */
.btn {
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.btn-primary {
  background-color: #ffffff;
  color: #4a6cf7;
}

.btn-primary:hover {
  background-color: #f8f9fa;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-decoration: none;
}

.btn-secondary {
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-decoration: none;
}

.features-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
  margin-bottom: 40px;
}

.feature-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 30px 20px;
}

.feature-icon {
  margin-bottom: 20px;
  color: #4a6cf7;
}

.info-list {
  padding-left: 20px;
}

.info-list li {
  margin-bottom: 10px;
  position: relative;
}

.info-list li::before {
  content: "•";
  color: #4a6cf7;
  font-weight: bold;
  position: absolute;
  left: -15px;
}

@media (max-width: 768px) {
  .hero-section {
    padding: 40px 15px;
  }

  .hero-section h2 {
    font-size: 26px;
  }

  .features-section {
    grid-template-columns: 1fr;
  }
}
</style>