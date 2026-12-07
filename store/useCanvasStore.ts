import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

export interface CanvasElement {
  id: string
  type: string
  x: number
  y: number
  width: number
  height: number
  rotation: number
  styles: Record<string, any>
  props: Record<string, any>
  children?: string[]
  locked: boolean
  visible: boolean
}

export interface CanvasState {
  zoom: number
  panX: number
  panY: number
  gridEnabled: boolean
  gridSize: number
  snapEnabled: boolean
  rulersEnabled: boolean
}

interface History {
  past: CanvasElement[][]
  future: CanvasElement[][]
}

interface CanvasStore {
  // Elements
  elements: CanvasElement[]
  selectedIds: string[]
  hoveredId: string | null
  
  // Canvas state
  canvasState: CanvasState
  
  // History
  history: History
  
  // Device mode
  deviceMode: 'desktop' | 'tablet' | 'mobile'
  
  // Actions
  addElement: (element: CanvasElement) => void
  updateElement: (id: string, updates: Partial<CanvasElement>) => void
  deleteElement: (id: string) => void
  duplicateElement: (id: string) => void
  
  // Selection
  selectElement: (id: string, multi?: boolean) => void
  clearSelection: () => void
  setHoveredId: (id: string | null) => void
  
  // Canvas
  setZoom: (zoom: number) => void
  setPan: (x: number, y: number) => void
  toggleGrid: () => void
  toggleSnap: () => void
  toggleRulers: () => void
  
  // History
  undo: () => void
  redo: () => void
  pushHistory: () => void
  
  // Device
  setDeviceMode: (mode: 'desktop' | 'tablet' | 'mobile') => void
}

export const useCanvasStore = create<CanvasStore>()(
  immer((set, get) => ({
    elements: [],
    selectedIds: [],
    hoveredId: null,
    
    canvasState: {
      zoom: 1,
      panX: 0,
      panY: 0,
      gridEnabled: true,
      gridSize: 20,
      snapEnabled: true,
      rulersEnabled: true,
    },
    
    history: {
      past: [],
      future: [],
    },
    
    deviceMode: 'desktop',
    
    addElement: (element) => set((state) => {
      state.elements.push(element)
      state.selectedIds = [element.id]
      get().pushHistory()
    }),
    
    updateElement: (id, updates) => set((state) => {
      const element = state.elements.find(el => el.id === id)
      if (element) {
        Object.assign(element, updates)
      }
    }),
    
    deleteElement: (id) => set((state) => {
      state.elements = state.elements.filter(el => el.id !== id)
      state.selectedIds = state.selectedIds.filter(selectedId => selectedId !== id)
      get().pushHistory()
    }),
    
    duplicateElement: (id) => set((state) => {
      const element = state.elements.find(el => el.id === id)
      if (element) {
        const newElement = {
          ...element,
          id: `element-${Date.now()}`,
          x: element.x + 20,
          y: element.y + 20,
        }
        state.elements.push(newElement)
        state.selectedIds = [newElement.id]
        get().pushHistory()
      }
    }),
    
    selectElement: (id, multi = false) => set((state) => {
      if (multi) {
        if (state.selectedIds.includes(id)) {
          state.selectedIds = state.selectedIds.filter(selectedId => selectedId !== id)
        } else {
          state.selectedIds.push(id)
        }
      } else {
        state.selectedIds = [id]
      }
    }),
    
    clearSelection: () => set((state) => {
      state.selectedIds = []
    }),
    
    setHoveredId: (id) => set((state) => {
      state.hoveredId = id
    }),
    
    setZoom: (zoom) => set((state) => {
      state.canvasState.zoom = Math.max(0.1, Math.min(5, zoom))
    }),
    
    setPan: (x, y) => set((state) => {
      state.canvasState.panX = x
      state.canvasState.panY = y
    }),
    
    toggleGrid: () => set((state) => {
      state.canvasState.gridEnabled = !state.canvasState.gridEnabled
    }),
    
    toggleSnap: () => set((state) => {
      state.canvasState.snapEnabled = !state.canvasState.snapEnabled
    }),
    
    toggleRulers: () => set((state) => {
      state.canvasState.rulersEnabled = !state.canvasState.rulersEnabled
    }),
    
    undo: () => set((state) => {
      const { past } = state.history
      if (past.length === 0) return
      
      const previous = past[past.length - 1]
      const newPast = past.slice(0, past.length - 1)
      
      state.history.future.push(state.elements)
      state.history.past = newPast
      state.elements = previous
    }),
    
    redo: () => set((state) => {
      const { future } = state.history
      if (future.length === 0) return
      
      const next = future[future.length - 1]
      const newFuture = future.slice(0, future.length - 1)
      
      state.history.past.push(state.elements)
      state.history.future = newFuture
      state.elements = next
    }),
    
    pushHistory: () => set((state) => {
      state.history.past.push(JSON.parse(JSON.stringify(state.elements)))
      state.history.future = []
      
      // Keep history limited to 50 states
      if (state.history.past.length > 50) {
        state.history.past.shift()
      }
    }),
    
    setDeviceMode: (mode) => set((state) => {
      state.deviceMode = mode
    }),
  }))
)
