<template>
  <div class="system-controls card">
    <!-- 模拟状态 -->
    <div class="status-section">
      <div class="status-item">
        <span class="status-label">模拟状态</span>
        <span class="status-value" :class="getStatusClass()">
          {{ getStatusText() }}
        </span>
      </div>
      
      <div class="status-item">
        <span class="status-label">运行天数</span>
        <span class="status-value">{{ simulationState.currentDay }}</span>
      </div>
      
      <div class="status-item">
        <span class="status-label">事件总数</span>
        <span class="status-value">{{ simulationState.totalEvents }}</span>
      </div>
    </div>
    
    <!-- 控制按钮 -->
    <div class="controls-section">
      <div class="control-group">
        <button 
          class="control-btn primary"
          :disabled="simulationState.isRunning"
          @click="startSimulation"
        >
          <span class="btn-icon">▶️</span>
          启动仿真
        </button>
        
        <button 
          class="control-btn"
          :disabled="!simulationState.isRunning || simulationState.isPaused"
          @click="pauseSimulation"
        >
          <span class="btn-icon">⏸️</span>
          暂停
        </button>
        
        <button 
          class="control-btn"
          :disabled="!simulationState.isRunning || !simulationState.isPaused"
          @click="resumeSimulation"
        >
          <span class="btn-icon">▶️</span>
          继续
        </button>
        
        <button 
          class="control-btn danger"
          :disabled="!simulationState.isRunning"
          @click="stopSimulation"
        >
          <span class="btn-icon">⏹️</span>
          停止
        </button>
      </div>
      
      <div class="control-group">
        <button 
          class="control-btn secondary"
          @click="resetSimulation"
        >
          <span class="btn-icon">🔄</span>
          重置仿真
        </button>
        
        <button 
          class="control-btn secondary"
          @click="initializeWorld"
        >
          <span class="btn-icon">🌍</span>
          初始化世界
        </button>
      </div>
    </div>
    
    <!-- 速度控制 -->
    <div class="speed-section">
      <div class="speed-header">
        <span class="speed-label">仿真速度</span>
        <span class="speed-value">{{ simulationState.speed }}x</span>
      </div>
      
      <div class="speed-controls">
        <button 
          class="speed-btn"
          :disabled="simulationState.speed <= 0.5"
          @click="adjustSpeed(-0.5)"
        >
          -
        </button>
        
        <div class="speed-slider">
          <input 
            type="range" 
            min="0.5" 
            max="5" 
            step="0.5"
            v-model="simulationState.speed"
            class="speed-range"
          />
        </div>
        
        <button 
          class="speed-btn"
          :disabled="simulationState.speed >= 5"
          @click="adjustSpeed(0.5)"
        >
          +
        </button>
      </div>
    </div>
    
    <!-- 快速操作 -->
    <div class="quick-actions">
      <h4>快速操作</h4>
      <div class="action-buttons">
        <button 
          class="action-btn"
          @click="addTestEvent"
        >
          添加测试事件
        </button>
        
        <button 
          class="action-btn"
          @click="exportData"
        >
          导出数据
        </button>
        
        <button 
          class="action-btn"
          @click="importData"
        >
          导入数据
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSimulationStore } from '../stores/simulation'

const { 
  simulationState, 
  startSimulation, 
  pauseSimulation, 
  resumeSimulation, 
  stopSimulation, 
  resetSimulation,
  initializeWorld,
  addEvent
} = useSimulationStore()

const getStatusText = () => {
  if (!simulationState.value.isRunning) {
    return '已停止'
  }
  if (simulationState.value.isPaused) {
    return '已暂停'
  }
  return '运行中'
}

const getStatusClass = () => {
  if (!simulationState.value.isRunning) {
    return 'status-stopped'
  }
  if (simulationState.value.isPaused) {
    return 'status-paused'
  }
  return 'status-running'
}

const adjustSpeed = (delta: number) => {
  const newSpeed = simulationState.value.speed + delta
  if (newSpeed >= 0.5 && newSpeed <= 5) {
    simulationState.value.speed = newSpeed
  }
}

const addTestEvent = () => {
  addEvent({
    type: 'test',
    description: '这是一个测试事件，用于验证系统功能',
    participants: ['测试代理'],
    location: '测试地点',
    importance: 1
  })
}

const exportData = () => {
  // 这里可以添加导出数据的逻辑
  console.log('导出数据')
}

const importData = () => {
  // 这里可以添加导入数据的逻辑
  console.log('导入数据')
}
</script>

<style scoped>
.system-controls {
  padding: 20px;
}

.status-section {
  margin-bottom: 20px;
}

.status-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.status-item:last-child {
  border-bottom: none;
}

.status-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.status-value {
  font-size: 14px;
  font-weight: 600;
}

.status-value.status-running {
  color: #10b981;
}

.status-value.status-paused {
  color: #f59e0b;
}

.status-value.status-stopped {
  color: #ef4444;
}

.controls-section {
  margin-bottom: 20px;
}

.control-group {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.control-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.control-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-1px);
}

.control-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.control-btn.primary {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.control-btn.primary:hover:not(:disabled) {
  background: #5a67d8;
}

.control-btn.danger {
  background: #ef4444;
  border-color: #ef4444;
  color: white;
}

.control-btn.danger:hover:not(:disabled) {
  background: #dc2626;
}

.control-btn.secondary {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.1);
}

.btn-icon {
  font-size: 14px;
}

.speed-section {
  margin-bottom: 20px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.speed-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.speed-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.speed-value {
  font-size: 14px;
  font-weight: 600;
  color: #667eea;
}

.speed-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.speed-btn {
  width: 32px;
  height: 32px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.speed-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.15);
}

.speed-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.speed-slider {
  flex: 1;
}

.speed-range {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  outline: none;
  -webkit-appearance: none;
}

.speed-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  background: #667eea;
  border-radius: 50%;
  cursor: pointer;
}

.speed-range::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #667eea;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.quick-actions h4 {
  font-size: 16px;
  color: #667eea;
  margin-bottom: 12px;
  border-bottom: 1px solid rgba(102, 126, 234, 0.3);
  padding-bottom: 8px;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.action-btn {
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
}

.action-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
}

@media (max-width: 768px) {
  .control-group {
    flex-direction: column;
  }
  
  .speed-controls {
    flex-direction: column;
    gap: 8px;
  }
  
  .speed-slider {
    order: -1;
  }
}
</style>
