<template>
  <div class="world-overview card">
    <div class="overview-item">
      <div class="overview-label">当前纪元</div>
      <div class="overview-value">{{ worldState.era }}</div>
    </div>
    
    <div class="overview-item">
      <div class="overview-label">世界天数</div>
      <div class="overview-value">{{ worldState.day }}</div>
    </div>
    
    <div class="overview-item">
      <div class="overview-label">黑潮侵蚀</div>
      <div class="overview-value">
        <div class="corruption-bar">
          <div 
            class="corruption-fill" 
            :style="{ width: `${worldState.corruption}%` }"
            :class="{ 'high-corruption': worldState.corruption > 50 }"
          ></div>
        </div>
        <span class="corruption-text">{{ worldState.corruption }}%</span>
      </div>
    </div>
    
    <div class="overview-item">
      <div class="overview-label">火种收集</div>
      <div class="overview-value">{{ worldState.fireSeeds }}/12</div>
    </div>
    
    <div class="overview-item">
      <div class="overview-label">泰坦击败</div>
      <div class="overview-value">{{ worldState.titansDefeated }}/12</div>
    </div>
    
    <div class="overview-item">
      <div class="overview-label">事件总数</div>
      <div class="overview-value">{{ worldState.events.length }}</div>
    </div>
    
    <!-- 代理类型分布 -->
    <div class="agent-distribution">
      <div class="distribution-title">代理分布</div>
      <div class="distribution-item">
        <span class="distribution-label">黄金裔</span>
        <span class="distribution-value">{{ goldenHeirs.length }}</span>
      </div>
      <div class="distribution-item">
        <span class="distribution-label">泰坦</span>
        <span class="distribution-value">{{ titans.length }}</span>
      </div>
      <div class="distribution-item">
        <span class="distribution-label">NPC</span>
        <span class="distribution-value">{{ npcs.length }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSimulationStore } from '../stores/simulation'

const { worldState, goldenHeirs, titans, npcs } = useSimulationStore()
</script>

<style scoped>
.world-overview {
  padding: 20px;
}

.overview-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.overview-item:last-of-type {
  border-bottom: none;
}

.overview-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
}

.overview-value {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
  display: flex;
  align-items: center;
  gap: 10px;
}

.corruption-bar {
  width: 60px;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.corruption-fill {
  height: 100%;
  background: linear-gradient(90deg, #4ade80 0%, #fbbf24 50%, #ef4444 100%);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.corruption-fill.high-corruption {
  background: linear-gradient(90deg, #ef4444 0%, #dc2626 100%);
}

.corruption-text {
  font-size: 14px;
  min-width: 35px;
}

.agent-distribution {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.distribution-title {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
  margin-bottom: 15px;
}

.distribution-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.distribution-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.distribution-value {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
  background: rgba(102, 126, 234, 0.2);
  padding: 4px 8px;
  border-radius: 4px;
  min-width: 30px;
  text-align: center;
}
</style>
