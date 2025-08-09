<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <div class="logo">
          <h1>翁法罗斯模拟器</h1>
          <span class="subtitle">Omphalos Simulation</span>
        </div>
        <div class="header-stats">
          <div class="stat-item">
            <span class="stat-label">纪元</span>
            <span class="stat-value">{{ worldState.era }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">天数</span>
            <span class="stat-value">{{ worldState.day }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">黑潮</span>
            <span class="stat-value">{{ worldState.corruption }}%</span>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useSimulationStore } from '../stores/simulation'

const { worldState } = useSimulationStore()
</script>

<style scoped>
.header {
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo h1 {
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
}

.subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 400;
}

.header-stats {
  display: flex;
  gap: 20px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 500;
}

.stat-value {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 15px;
  }
  
  .header-stats {
    gap: 15px;
  }
}
</style>
