// 代理类型
export enum AgentType {
  GOLDEN_HEIR = 'GOLDEN_HEIR',
  TITAN = 'TITAN',
  NPC = 'NPC'
}

// 动作类型
export enum ActionType {
  MOVE = 'MOVE',
  GATHER_RESOURCES = 'GATHER_RESOURCES',
  CRAFT_ITEM = 'CRAFT_ITEM',
  ATTACK = 'ATTACK',
  CHAT = 'CHAT',
  TRADE = 'TRADE',
  GIFT = 'GIFT',
  BUILD_DEFENSE = 'BUILD_DEFENSE',
  CLEANSE_CORRUPTION = 'CLEANSE_CORRUPTION'
}

// 城市类型
export enum CityType {
  CAPITAL = 'CAPITAL',
  TRADING = 'TRADING',
  MILITARY = 'MILITARY',
  ACADEMIC = 'ACADEMIC',
  RELIGIOUS = 'RELIGIOUS'
}

// 代理接口
export interface Agent {
  id: string
  name: string
  type: AgentType
  path: string
  motivation: string
  health: number
  maxHealth: number
  energy: number
  maxEnergy: number
  location: string
  inventory: Item[]
  relationships: Record<string, number>
  memory: Memory[]
  personality: Personality
}

// 物品接口
export interface Item {
  id: string
  name: string
  type: string
  rarity: string
  value: number
  description: string
}

// 记忆接口
export interface Memory {
  id: string
  timestamp: number
  content: string
  importance: number
  type: 'short' | 'long'
}

// 性格接口
export interface Personality {
  openness: number
  conscientiousness: number
  extraversion: number
  agreeableness: number
  neuroticism: number
}

// 城市接口
export interface City {
  id: string
  name: string
  type: CityType
  population: number
  prosperity: number
  corruption: number
  resources: Record<string, number>
  defenses: number
  description: string
}

// 世界状态接口
export interface WorldState {
  day: number
  era: string
  corruption: number
  cities: City[]
  agents: Agent[]
  events: Event[]
  fireSeeds: number
  titansDefeated: number
}

// 事件接口
export interface Event {
  id: string
  timestamp: number
  type: string
  description: string
  participants: string[]
  location: string
  importance: number
}

// 动作接口
export interface Action {
  id: string
  agentId: string
  type: ActionType
  target?: string
  parameters?: Record<string, any>
  timestamp: number
  status: 'pending' | 'executing' | 'completed' | 'failed'
}

// 模拟状态
export interface SimulationState {
  isRunning: boolean
  isPaused: boolean
  speed: number
  currentDay: number
  totalEvents: number
  lastUpdate: number
}
