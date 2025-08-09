<template>
  <div class="city-info card">
    <div class="city-list">
      <div 
        v-for="city in worldState.cities" 
        :key="city.id"
        class="city-item"
        :class="{ active: selectedCity?.id === city.id }"
        @click="selectedCity = city"
      >
        <div class="city-header">
          <div class="city-name">{{ city.name }}</div>
          <div class="city-type">{{ getCityTypeLabel(city.type) }}</div>
        </div>
        
        <div class="city-stats">
          <div class="stat-item">
            <span class="stat-label">人口</span>
            <span class="stat-value">{{ city.population.toLocaleString() }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">繁荣度</span>
            <div class="prosperity-bar">
              <div 
                class="prosperity-fill" 
                :style="{ width: `${city.prosperity}%` }"
              ></div>
            </div>
            <span class="stat-value">{{ city.prosperity }}%</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">防御力</span>
            <span class="stat-value">{{ city.defenses }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 城市详情 -->
    <div v-if="selectedCity" class="city-detail">
      <div class="detail-header">
        <h4>{{ selectedCity.name }}</h4>
        <button class="close-btn" @click="selectedCity = null">×</button>
      </div>
      
      <div class="detail-content">
        <div class="detail-section">
          <h5>基本信息</h5>
          <div class="detail-item">
            <span class="detail-label">类型:</span>
            <span class="detail-value">{{ getCityTypeLabel(selectedCity.type) }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">描述:</span>
            <span class="detail-value">{{ selectedCity.description }}</span>
          </div>
        </div>
        
        <div class="detail-section">
          <h5>状态指标</h5>
          <div class="detail-item">
            <span class="detail-label">人口:</span>
            <span class="detail-value">{{ selectedCity.population.toLocaleString() }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">繁荣度:</span>
            <span class="detail-value">{{ selectedCity.prosperity }}%</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">黑潮侵蚀:</span>
            <span class="detail-value">{{ selectedCity.corruption }}%</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">防御力:</span>
            <span class="detail-value">{{ selectedCity.defenses }}</span>
          </div>
        </div>
        
        <div class="detail-section">
          <h5>资源储备</h5>
          <div class="resources-grid">
            <div 
              v-for="(amount, resource) in selectedCity.resources" 
              :key="resource"
              class="resource-item"
            >
              <span class="resource-name">{{ getResourceLabel(resource) }}</span>
              <span class="resource-amount">{{ amount }}</span>
            </div>
          </div>
        </div>
        
        <div class="detail-section">
          <h5>当前代理</h5>
          <div class="agents-list">
            <div 
              v-for="agent in getAgentsInCity(selectedCity.id)" 
              :key="agent.id"
              class="agent-item"
            >
              <span class="agent-name">{{ agent.name }}</span>
              <span class="agent-type">{{ getAgentTypeLabel(agent.type) }}</span>
            </div>
            <div v-if="getAgentsInCity(selectedCity.id).length === 0" class="no-agents">
              暂无代理在此城市
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSimulationStore } from '../stores/simulation'
import type { City, AgentType } from '../types'

const { worldState } = useSimulationStore()

const selectedCity = ref<City | null>(null)

const getCityTypeLabel = (type: string) => {
  const typeMap: Record<string, string> = {
    'CAPITAL': '首都',
    'TRADING': '贸易',
    'MILITARY': '军事',
    'ACADEMIC': '学术',
    'RELIGIOUS': '宗教'
  }
  return typeMap[type] || type
}

const getResourceLabel = (resource: string) => {
  const resourceMap: Record<string, string> = {
    'gold': '黄金',
    'iron': '铁',
    'wood': '木材',
    'silk': '丝绸',
    'spices': '香料',
    'steel': '钢铁',
    'weapons': '武器'
  }
  return resourceMap[resource] || resource
}

const getAgentTypeLabel = (type: AgentType) => {
  switch (type) {
    case AgentType.GOLDEN_HEIR:
      return '黄金裔'
    case AgentType.TITAN:
      return '泰坦'
    case AgentType.NPC:
      return 'NPC'
    default:
      return '未知'
  }
}

const getAgentsInCity = (cityId: string) => {
  return worldState.value.agents.filter(agent => agent.location === cityId)
}
</script>

<style scoped>
.city-info {
  padding: 20px;
  height: 400px;
  display: flex;
  flex-direction: column;
}

.city-list {
  flex: 1;
  overflow-y: auto;
  margin-bottom: 20px;
}

.city-item {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
}

.city-item:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.city-item.active {
  background: rgba(102, 126, 234, 0.2);
  border-color: #667eea;
}

.city-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.city-name {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
}

.city-type {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.1);
  padding: 4px 8px;
  border-radius: 4px;
}

.city-stats {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  min-width: 50px;
}

.prosperity-bar {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.prosperity-fill {
  height: 100%;
  background: linear-gradient(90deg, #10b981 0%, #fbbf24 100%);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.stat-value {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  min-width: 40px;
  text-align: right;
}

.city-detail {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: rgba(102, 126, 234, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.detail-header h4 {
  margin: 0;
  color: #667eea;
  font-size: 18px;
}

.close-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.detail-content {
  padding: 20px;
  max-height: 300px;
  overflow-y: auto;
}

.detail-section {
  margin-bottom: 20px;
}

.detail-section h5 {
  font-size: 14px;
  color: #667eea;
  margin-bottom: 12px;
  border-bottom: 1px solid rgba(102, 126, 234, 0.3);
  padding-bottom: 6px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.detail-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.detail-value {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  text-align: right;
}

.resources-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.resource-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
}

.resource-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.resource-amount {
  font-size: 12px;
  color: #667eea;
  font-weight: 600;
}

.agents-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.agent-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
}

.agent-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.agent-type {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 6px;
  border-radius: 3px;
}

.no-agents {
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
  padding: 20px;
}
</style>
