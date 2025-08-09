<template>
  <div class="agent-status card">
    <div class="agent-tabs">
      <button 
        v-for="tab in tabs" 
        :key="tab.key"
        class="tab-button"
        :class="{ active: activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>
    
    <div class="agent-list">
      <div 
        v-for="agent in filteredAgents" 
        :key="agent.id"
        class="agent-item"
        :class="getAgentTypeClass(agent.type)"
      >
        <div class="agent-header">
          <div class="agent-name">{{ agent.name }}</div>
          <div class="agent-type">{{ getAgentTypeLabel(agent.type) }}</div>
        </div>
        
        <div class="agent-stats">
          <div class="stat-row">
            <span class="stat-label">生命值</span>
            <div class="health-bar">
              <div 
                class="health-fill" 
                :style="{ width: `${(agent.health / agent.maxHealth) * 100}%` }"
              ></div>
            </div>
            <span class="stat-value">{{ agent.health }}/{{ agent.maxHealth }}</span>
          </div>
          
          <div class="stat-row">
            <span class="stat-label">能量</span>
            <div class="energy-bar">
              <div 
                class="energy-fill" 
                :style="{ width: `${(agent.energy / agent.maxEnergy) * 100}%` }"
              ></div>
            </div>
            <span class="stat-value">{{ agent.energy }}/{{ agent.maxEnergy }}</span>
          </div>
        </div>
        
        <div class="agent-info">
          <div class="info-item">
            <span class="info-label">路径:</span>
            <span class="info-value">{{ agent.path }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">位置:</span>
            <span class="info-value">{{ getLocationName(agent.location) }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">物品:</span>
            <span class="info-value">{{ agent.inventory.length }}件</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSimulationStore } from '../stores/simulation'
import type { AgentType } from '../types'

const { worldState, goldenHeirs, titans, npcs } = useSimulationStore()

const activeTab = ref<'all' | 'golden-heirs' | 'titans' | 'npcs'>('all')

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'golden-heirs', label: '黄金裔' },
  { key: 'titans', label: '泰坦' },
  { key: 'npcs', label: 'NPC' }
]

const filteredAgents = computed(() => {
  switch (activeTab.value) {
    case 'golden-heirs':
      return goldenHeirs.value
    case 'titans':
      return titans.value
    case 'npcs':
      return npcs.value
    default:
      return worldState.value.agents
  }
})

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

const getAgentTypeClass = (type: AgentType) => {
  switch (type) {
    case AgentType.GOLDEN_HEIR:
      return 'agent-golden-heir'
    case AgentType.TITAN:
      return 'agent-titan'
    case AgentType.NPC:
      return 'agent-npc'
    default:
      return ''
  }
}

const getLocationName = (locationId: string) => {
  const city = worldState.value.cities.find(city => city.id === locationId)
  return city ? city.name : locationId
}
</script>

<style scoped>
.agent-status {
  padding: 20px;
}

.agent-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.tab-button {
  flex: 1;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-button:hover {
  background: rgba(255, 255, 255, 0.15);
}

.tab-button.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.agent-list {
  max-height: 400px;
  overflow-y: auto;
  scrollbar: thin;
}

.agent-item {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.agent-item:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.agent-item.agent-golden-heir {
  border-left: 4px solid #fbbf24;
}

.agent-item.agent-titan {
  border-left: 4px solid #ef4444;
}

.agent-item.agent-npc {
  border-left: 4px solid #10b981;
}

.agent-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.agent-name {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
}

.agent-type {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.1);
  padding: 4px 8px;
  border-radius: 4px;
}

.agent-stats {
  margin-bottom: 12px;
}

.stat-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  min-width: 50px;
}

.health-bar,
.energy-bar {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.health-fill {
  height: 100%;
  background: linear-gradient(90deg, #ef4444 0%, #f97316 100%);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.energy-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.stat-value {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  min-width: 50px;
  text-align: right;
}

.agent-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.info-value {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}
</style>
