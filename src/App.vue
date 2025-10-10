<template>
  <div class="app-container">
    <header class="app-header" v-if="route.path !== '/exam'">
      <div class="header-content">
        <div class="logo-container">
          <img src="/vite.svg" alt="OJ系统 logo" class="logo" />
          <h1>软件部OJ机试系统</h1>
        </div>
        <nav class="main-nav">
          <ul class="nav-list">
            <li class="nav-item">
              <router-link to="/" class="nav-link">首页</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/check" class="nav-link">检查学生信息</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/check-out" class="nav-link">考生签退</router-link>
            </li>
            <li class="nav-item">
              <div class="apply-container">
                <button class="nav-link apply-button" @click="toggleQRCode">报名</button>
                <div v-if="showQRCode" class="qrcode-popup">
                  <div class="qrcode-header">
                    <h4>报名链接二维码</h4>
                    <button class="close-button" @click="toggleQRCode">×</button>
                  </div>
                  <div class="qrcode-content">
                    <div class="qrcode-placeholder">
                        <img :src="`/qrcode.svg?t=${timestamp}`" alt="报名二维码" class="qrcode-image" />
                        <p>扫码报名</p>
                      <a href="http://hello.csd.vin/apply" target="_blank" class="apply-link">或直接点击链接</a>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </header>
    <main class="app-main" :class="{ 'no-header': route.path === '/exam' }">
      <router-view />
    </main>
    <footer class="app-footer" v-if="route.path !== '/exam'">
      <div class="footer-content">
        <p>&copy; 2025 软件部OJ机试服务</p>
        <div class="contact-info">
          <p>联系我们: support@example.com</p>
          <p>技术支持: lyr1cs</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';

// 控制二维码显示状态
const showQRCode = ref(false);
const route = useRoute();

// 添加时间戳以避免缓存问题
const timestamp = computed(() => Date.now());

// 切换二维码显示/隐藏
const toggleQRCode = () => {
  showQRCode.value = !showQRCode.value;
}

// 点击页面其他地方关闭二维码弹窗
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  const applyContainer = document.querySelector('.apply-container');
  if (showQRCode.value && applyContainer && !applyContainer.contains(target)) {
    showQRCode.value = false;
  }
}

// 监听点击事件
if (typeof window !== 'undefined') {
  window.addEventListener('click', handleClickOutside);
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #f8f9fa;
}

.app-header {
  background-color: #4a6cf7;
  color: white;
  padding: 15px 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo {
  height: 40px;
  width: 40px;
  object-fit: contain;
}

.app-header h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
}

.main-nav {
  flex-grow: 0;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 0;
  align-items: center;
}

.nav-item {
  display: inline-block;
}

/* 报名按钮样式 */
.apply-container {
  position: relative;
  display: inline-block;
}

.apply-button {
  background-color: #ff6b6b;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
  display: inline-block;
  min-width: 120px;
  text-align: center;
  font-size: 14px;
}

.apply-button:hover {
  background-color: #ff5252;
  transform: translateY(-1px);
}

/* 二维码弹窗样式 */
.qrcode-popup {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 10px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  padding: 0;
  width: 250px;
  z-index: 1000;
  overflow: hidden;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.qrcode-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
}

.qrcode-header h4 {
  margin: 0;
  color: #333;
  font-size: 16px;
}

.close-button {
  background: none;
  border: none;
  font-size: 24px;
  color: #666;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
}

.close-button:hover {
  background-color: #e9ecef;
  color: #333;
}

.qrcode-content {
  padding: 20px;
}

.qrcode-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.qrcode-image {
    width: 180px;
    height: 180px;
    object-fit: contain;
    margin-bottom: 15px;
    background-color: white;
    padding: 5px;
    border: 1px solid #e9ecef;
  }

.qrcode-placeholder p {
  margin: 0 0 10px 0;
  color: #555;
  font-weight: 500;
}

.apply-link {
  color: #4a6cf7;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.apply-link:hover {
  color: #3a5ce7;
  text-decoration: underline;
}

/* 确保弹窗正确定位 */
.qrcode-popup::before {
  content: '';
  position: absolute;
  top: -10px;
  right: 20px;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-bottom: 10px solid white;
}

/* 导航链接统一样式 */
.nav-link {
  color: white;
  text-decoration: none;
  padding: 10px 16px;
  border-radius: 4px;
  transition: all 0.3s;
  font-weight: 500;
  display: inline-block;
  min-width: 120px;
  text-align: center;
  font-size: 14px;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-1px);
}

.nav-link.router-link-exact-active {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: 600;
}

.app-main {
  flex: 1;
  padding: 30px 20px;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.app-main.no-header {
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

.app-footer {
  background-color: #343a40;
  color: white;
  padding: 30px 20px;
  border-top: none;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.contact-info {
  display: flex;
  gap: 20px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    text-align: center;
  }

  .nav-list {
    justify-content: center;
  }

  .contact-info {
    flex-direction: column;
    text-align: center;
    gap: 5px;
  }
}

/* 卡片样式 */
.card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  padding: 20px;
  margin-bottom: 20px;
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #333;
}

/* 按钮样式 */
.btn {
  display: inline-block;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background-color: #4a6cf7;
  color: white;
}

.btn-primary:hover {
  background-color: #3a5ce7;
  transform: translateY(-2px);
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #5a6268;
  transform: translateY(-2px);
}
</style>