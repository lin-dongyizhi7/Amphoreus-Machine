import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { 
  WorldState, 
  Agent, 
  City, 
  Event, 
  Action, 
  SimulationState,
  AgentType,
  ActionType 
} from '../types'

export const useSimulationStore = defineStore('simulation', () => {
  // 世界状态
  const worldState = ref<WorldState>({
    day: 1,
    era: '黎明纪元',
    corruption: 15,
    cities: [],
    agents: [],
    events: [],
    fireSeeds: 0,
    titansDefeated: 0
  })

  // 模拟状态
  const simulationState = ref<SimulationState>({
    isRunning: false,
    isPaused: false,
    speed: 1,
    currentDay: 1,
    totalEvents: 0,
    lastUpdate: Date.now()
  })

  // 计算属性
  const goldenHeirs = computed(() => 
    worldState.value.agents.filter(agent => agent.type === AgentType.GOLDEN_HEIR)
  )

  const titans = computed(() => 
    worldState.value.agents.filter(agent => agent.type === AgentType.TITAN)
  )

  const npcs = computed(() => 
    worldState.value.agents.filter(agent => agent.type === AgentType.NPC)
  )

  const recentEvents = computed(() => 
    worldState.value.events
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 50)
  )

  const worldStats = computed(() => ({
    totalAgents: worldState.value.agents.length,
    totalCities: worldState.value.cities.length,
    totalEvents: worldState.value.events.length,
    corruptionLevel: worldState.value.corruption,
    fireSeedsCollected: worldState.value.fireSeeds,
    titansRemaining: 12 - worldState.value.titansDefeated
  }))

  // 动作
  const initializeWorld = () => {
    // 初始化城市
    const cities: City[] = [
      {
        id: 'capital-1',
        name: '圣光城',
        type: 'CAPITAL' as any,
        population: 50000,
        prosperity: 80,
        corruption: 5,
        resources: { gold: 1000, iron: 500, wood: 800 },
        defenses: 100,
        description: '帝国的首都，政治和文化的中心'
      },
      {
        id: 'trading-1',
        name: '商港城',
        type: 'TRADING' as any,
        population: 30000,
        prosperity: 90,
        corruption: 10,
        resources: { gold: 2000, silk: 300, spices: 200 },
        defenses: 60,
        description: '繁荣的贸易港口，各地商人的聚集地'
      },
      {
        id: 'military-1',
        name: '铁壁要塞',
        type: 'MILITARY' as any,
        population: 20000,
        prosperity: 60,
        corruption: 15,
        resources: { iron: 1000, steel: 300, weapons: 100 },
        defenses: 200,
        description: '军事重镇，抵御黑潮的第一道防线'
      }
    ]

    // 初始化代理
    const agents: Agent[] = [
      {
        id: 'heir-1',
        name: '艾莉娅',
        type: AgentType.GOLDEN_HEIR,
        path: '火焰之路',
        motivation: '寻找失落的火种，拯救世界',
        health: 100,
        maxHealth: 100,
        energy: 100,
        maxEnergy: 100,
        location: 'capital-1',
        inventory: [],
        relationships: {},
        memory: [],
        personality: {
          openness: 0.8,
          conscientiousness: 0.7,
          extraversion: 0.6,
          agreeableness: 0.9,
          neuroticism: 0.3
        }
      },
      {
        id: 'titan-1',
        name: '泰坦·守护者',
        type: AgentType.TITAN,
        path: '守护之路',
        motivation: '守护火种，测试挑战者',
        health: 500,
        maxHealth: 500,
        energy: 200,
        maxEnergy: 200,
        location: 'titan-realm-1',
        inventory: [{ id: 'fire-seed-1', name: '第一火种', type: 'artifact', rarity: 'legendary', value: 10000, description: '再创世的关键火种' }],
        relationships: {},
        memory: [],
        personality: {
          openness: 0.4,
          conscientiousness: 0.9,
          extraversion: 0.3,
          agreeableness: 0.6,
          neuroticism: 0.2
        }
      }
    ]

    worldState.value = {
      ...worldState.value,
      cities,
      agents
    }
  }

  const startSimulation = () => {
    simulationState.value.isRunning = true
    simulationState.value.isPaused = false
    simulationState.value.lastUpdate = Date.now()
  }

  const pauseSimulation = () => {
    simulationState.value.isPaused = true
  }

  const resumeSimulation = () => {
    simulationState.value.isPaused = false
    simulationState.value.lastUpdate = Date.now()
  }

  const stopSimulation = () => {
    simulationState.value.isRunning = false
    simulationState.value.isPaused = false
  }

  const resetSimulation = () => {
    worldState.value = {
      day: 1,
      era: '黎明纪元',
      corruption: 15,
      cities: [],
      agents: [],
      events: [],
      fireSeeds: 0,
      titansDefeated: 0
    }
    simulationState.value = {
      isRunning: false,
      isPaused: false,
      speed: 1,
      currentDay: 1,
      totalEvents: 0,
      lastUpdate: Date.now()
    }
  }

  const addEvent = (event: Omit<Event, 'id' | 'timestamp'>) => {
    const newEvent: Event = {
      ...event,
      id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now()
    }
    worldState.value.events.push(newEvent)
    simulationState.value.totalEvents++
  }

  const updateAgent = (agentId: string, updates: Partial<Agent>) => {
    const index = worldState.value.agents.findIndex(agent => agent.id === agentId)
    if (index !== -1) {
      worldState.value.agents[index] = { ...worldState.value.agents[index], ...updates }
    }
  }

  const updateCity = (cityId: string, updates: Partial<City>) => {
    const index = worldState.value.cities.findIndex(city => city.id === cityId)
    if (index !== -1) {
      worldState.value.cities[index] = { ...worldState.value.cities[index], ...updates }
    }
  }

  return {
    worldState,
    simulationState,
    goldenHeirs,
    titans,
    npcs,
    recentEvents,
    worldStats,
    initializeWorld,
    startSimulation,
    pauseSimulation,
    resumeSimulation,
    stopSimulation,
    resetSimulation,
    addEvent,
    updateAgent,
    updateCity
  }
})
