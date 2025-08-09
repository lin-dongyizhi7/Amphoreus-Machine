<template>
  <div class="system-dashboard card">
    <div class="dashboard-grid">
      <!-- 统计卡片 -->
      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div class="stat-content">
          <div class="stat-value">{{ worldStats.totalAgents }}</div>
          <div class="stat-label">总代理数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">🏛️</div>
        <div class="stat-content">
          <div class="stat-value">{{ worldStats.totalCities }}</div>
          <div class="stat-label">城市数量</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">📝</div>
        <div class="stat-content">
          <div class="stat-value">{{ worldStats.totalEvents }}</div>
          <div class="stat-label">事件总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">🔥</div>
        <div class="stat-content">
          <div class="stat-value">{{ worldStats.fireSeedsCollected }}</div>
          <div class="stat-label">火种收集</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">⚔️</div>
        <div class="stat-content">
          <div class="stat-value">{{ worldStats.titansRemaining }}</div>
          <div class="stat-label">泰坦剩余</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">🌑</div>
        <div class="stat-content">
          <div class="stat-value">{{ worldStats.corruptionLevel }}%</div>
          <div class="stat-label">黑潮侵蚀</div>
        </div>
      </div>
    </div>
    
    <!-- 进度条 -->
    <div class="progress-section">
      <div class="progress-item">
        <div class="progress-label">火种收集进度</div>
        <div class="progress-bar">
          <div 
            class="progress-fill" 
            :style="{ width: `${(worldStats.fireSeedsCollected / 12) * 100}%` }"
          ></div>
        </div>
        <div class="progress-text">{{ worldStats.fireSeedsCollected }}/12</div>
      </div>
      
      <div class="progress-item">
        <div class="progress-label">泰坦击败进度</div>
        <div class="progress-bar">
          <div 
            class="progress-fill" 
            :style="{ width: `${(worldStats.titansRemaining / 12) * 100}%` }"
          ></div>
        </div>
        <div class="progress-text">{{ 12 - worldStats.titansRemaining }}/12</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSimulationStore } from '../stores/simulation'

const { worldStats } = useSimulationStore()
</script>

<style scoped>
.system-dashboard {
  padding: 25px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin-bottom: 25px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.stat-icon {
  font-size: 24px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(102, 126, 234, 0.2);
  border-radius: 8px;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
  line-height: 1;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 4px;
}

.progress-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.progress-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.progress-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  min-width: 120px;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  min-width: 40px;
  text-align: right;
}

@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .progress-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .progress-label {
    min-width: auto;
  }
}
</style>
