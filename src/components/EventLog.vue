<template>
  <div class="event-log card">
    <div class="log-header">
      <div class="log-controls">
        <button 
          class="control-btn"
          :class="{ active: showFullscreen }"
          @click="toggleFullscreen"
        >
          {{ showFullscreen ? '退出全屏' : '全屏' }}
        </button>
        <button 
          class="control-btn"
          @click="clearLog"
        >
          清空日志
        </button>
      </div>
      
      <div class="log-filters">
        <select v-model="selectedType" class="filter-select">
          <option value="">所有类型</option>
          <option value="battle">战斗</option>
          <option value="trade">交易</option>
          <option value="movement">移动</option>
          <option value="conversation">对话</option>
          <option value="craft">制作</option>
          <option value="gather">收集</option>
        </select>
      </div>
    </div>
    
    <div 
      class="log-content"
      :class="{ fullscreen: showFullscreen }"
      ref="logContent"
    >
      <div 
        v-for="event in filteredEvents" 
        :key="event.id"
        class="log-entry"
        :class="getEventTypeClass(event.type)"
      >
        <div class="entry-header">
          <span class="entry-time">{{ formatTime(event.timestamp) }}</span>
          <span class="entry-type">{{ getEventTypeLabel(event.type) }}</span>
          <span class="entry-location">{{ event.location }}</span>
        </div>
        
        <div class="entry-description">
          {{ event.description }}
        </div>
        
        <div v-if="event.participants.length > 0" class="entry-participants">
          <span class="participants-label">参与者:</span>
          <span class="participants-list">{{ event.participants.join(', ') }}</span>
        </div>
      </div>
      
      <div v-if="filteredEvents.length === 0" class="empty-log">
        <div class="empty-icon">📝</div>
        <div class="empty-text">暂无事件记录</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted } from 'vue'
import { useSimulationStore } from '../stores/simulation'
import type { Event } from '../types'

const { recentEvents } = useSimulationStore()

const showFullscreen = ref(false)
const selectedType = ref('')
const logContent = ref<HTMLElement>()

const filteredEvents = computed(() => {
  if (!selectedType.value) {
    return recentEvents.value
  }
  return recentEvents.value.filter(event => 
    event.type.toLowerCase().includes(selectedType.value.toLowerCase())
  )
})

const toggleFullscreen = () => {
  showFullscreen.value = !showFullscreen.value
  if (showFullscreen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const clearLog = () => {
  // 这里可以添加清空日志的逻辑
  console.log('清空日志')
}

const formatTime = (timestamp: number) => {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

const getEventTypeLabel = (type: string) => {
  const typeMap: Record<string, string> = {
    'battle': '战斗',
    'trade': '交易',
    'movement': '移动',
    'conversation': '对话',
    'craft': '制作',
    'gather': '收集',
    'gift': '赠送',
    'build': '建造',
    'cleanse': '净化'
  }
  return typeMap[type] || type
}

const getEventTypeClass = (type: string) => {
  return `event-${type.toLowerCase()}`
}

const scrollToBottom = async () => {
  await nextTick()
  if (logContent.value) {
    logContent.value.scrollTop = logContent.value.scrollHeight
  }
}

onMounted(() => {
  scrollToBottom()
})
</script>

<style scoped>
.event-log {
  height: 600px;
  display: flex;
  flex-direction: column;
}

.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

.log-controls {
  display: flex;
  gap: 10px;
}

.control-btn {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.control-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}

.control-btn.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.filter-select {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  cursor: pointer;
}

.filter-select option {
  background: #1a1a2e;
  color: white;
}

.log-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  scrollbar: thin;
}

.log-content.fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  background: #1a1a2e;
  padding: 40px;
}

.log-entry {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 12px;
  border-left: 4px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
}

.log-entry:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(4px);
}

.log-entry.event-battle {
  border-left-color: #ef4444;
}

.log-entry.event-trade {
  border-left-color: #10b981;
}

.log-entry.event-movement {
  border-left-color: #3b82f6;
}

.log-entry.event-conversation {
  border-left-color: #8b5cf6;
}

.log-entry.event-craft {
  border-left-color: #f59e0b;
}

.log-entry.event-gather {
  border-left-color: #06b6d4;
}

.entry-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  gap: 10px;
}

.entry-time {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  font-family: monospace;
}

.entry-type {
  font-size: 12px;
  color: #667eea;
  background: rgba(102, 126, 234, 0.2);
  padding: 2px 6px;
  border-radius: 4px;
}

.entry-location {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.entry-description {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
  margin-bottom: 8px;
}

.entry-participants {
  display: flex;
  gap: 8px;
  align-items: center;
}

.participants-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.participants-list {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.empty-log {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: rgba(255, 255, 255, 0.5);
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 16px;
}

@media (max-width: 768px) {
  .log-header {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
  
  .log-controls {
    justify-content: center;
  }
  
  .entry-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
}
</style>
