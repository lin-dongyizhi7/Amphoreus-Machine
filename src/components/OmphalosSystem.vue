<template>
  <div class="omphalos-system">
    <!-- 系统仪表板 -->
    <SystemDashboard />
    
    <!-- 主要内容区域 -->
    <div class="main-grid">
      <!-- 左侧面板 -->
      <div class="left-panel">
        <div class="panel-section">
          <h3>世界概览</h3>
          <WorldOverview />
        </div>
        
        <div class="panel-section">
          <h3>代理状态</h3>
          <AgentStatus />
        </div>
      </div>
      
      <!-- 中央内容 -->
      <div class="center-content">
        <div class="panel-section">
          <h3>事件日志</h3>
          <EventLog />
        </div>
      </div>
      
      <!-- 右侧面板 -->
      <div class="right-panel">
        <div class="panel-section">
          <h3>城市信息</h3>
          <CityInfo />
        </div>
        
        <div class="panel-section">
          <h3>系统控制</h3>
          <SystemControls />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SystemDashboard from './SystemDashboard.vue'
import WorldOverview from './WorldOverview.vue'
import AgentStatus from './AgentStatus.vue'
import EventLog from './EventLog.vue'
import CityInfo from './CityInfo.vue'
import SystemControls from './SystemControls.vue'
</script>

<style scoped>
.omphalos-system {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.main-grid {
  display: grid;
  grid-template-columns: 300px 1fr 300px;
  gap: 20px;
  min-height: 600px;
}

.panel-section {
  margin-bottom: 20px;
}

.panel-section h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #667eea;
  border-bottom: 2px solid rgba(102, 126, 234, 0.3);
  padding-bottom: 8px;
}

.left-panel,
.right-panel {
  display: flex;
  flex-direction: column;
}

.center-content {
  min-height: 600px;
}

@media (max-width: 1200px) {
  .main-grid {
    grid-template-columns: 250px 1fr 250px;
  }
}

@media (max-width: 768px) {
  .main-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .left-panel,
  .right-panel {
    order: 2;
  }
  
  .center-content {
    order: 1;
  }
}
</style>
