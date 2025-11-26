import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Dive, Equipment, DiveSite, Certification, User, DiveStatistics } from '../types'
import {
  loadDives,
  addDive as addDiveToStorage,
  updateDive as updateDiveInStorage,
  deleteDive as deleteDiveFromStorage,
  loadEquipment,
  addEquipment as addEquipmentToStorage,
  updateEquipment as updateEquipmentInStorage,
  deleteEquipment as deleteEquipmentFromStorage,
  loadDiveSites,
  loadCertifications,
  addCertification as addCertificationToStorage,
  loadUser,
  saveUser,
  initializeSampleData,
} from '../utils/storage'

interface DiveContextType {
  // Dives
  dives: Dive[]
  addDive: (dive: Omit<Dive, 'id' | 'createdAt' | 'updatedAt'>) => Dive
  updateDive: (id: string, updates: Partial<Dive>) => void
  deleteDive: (id: string) => void
  getDiveById: (id: string) => Dive | undefined
  
  // Equipment
  equipment: Equipment[]
  addEquipment: (equipment: Omit<Equipment, 'id'>) => Equipment
  updateEquipment: (id: string, updates: Partial<Equipment>) => void
  deleteEquipment: (id: string) => void
  
  // Dive Sites
  diveSites: DiveSite[]
  
  // Certifications
  certifications: Certification[]
  addCertification: (cert: Omit<Certification, 'id'>) => Certification
  
  // User
  user: User | null
  updateUser: (updates: Partial<User>) => void
  
  // Statistics
  statistics: DiveStatistics
}

const DiveContext = createContext<DiveContextType | undefined>(undefined)

export function DiveProvider({ children }: { children: ReactNode }) {
  const [dives, setDives] = useState<Dive[]>([])
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [diveSites, setDiveSites] = useState<DiveSite[]>([])
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [user, setUser] = useState<User | null>(null)

  // Initialize data on mount
  useEffect(() => {
    initializeSampleData()
    setDives(loadDives())
    setEquipment(loadEquipment())
    setDiveSites(loadDiveSites())
    setCertifications(loadCertifications())
    setUser(loadUser())
  }, [])

  // Dive operations
  const addDive = (dive: Omit<Dive, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newDive = addDiveToStorage(dive)
    setDives(prev => [...prev, newDive])
    return newDive
  }

  const updateDive = (id: string, updates: Partial<Dive>) => {
    const updated = updateDiveInStorage(id, updates)
    if (updated) {
      setDives(prev => prev.map(d => d.id === id ? updated : d))
    }
  }

  const deleteDive = (id: string) => {
    const success = deleteDiveFromStorage(id)
    if (success) {
      setDives(prev => prev.filter(d => d.id !== id))
    }
  }

  const getDiveById = (id: string) => {
    return dives.find(d => d.id === id)
  }

  // Equipment operations
  const addEquipment = (equipment: Omit<Equipment, 'id'>) => {
    const newItem = addEquipmentToStorage(equipment)
    setEquipment(prev => [...prev, newItem])
    return newItem
  }

  const updateEquipment = (id: string, updates: Partial<Equipment>) => {
    const updated = updateEquipmentInStorage(id, updates)
    if (updated) {
      setEquipment(prev => prev.map(e => e.id === id ? updated : e))
    }
  }

  const deleteEquipment = (id: string) => {
    const success = deleteEquipmentFromStorage(id)
    if (success) {
      setEquipment(prev => prev.filter(e => e.id !== id))
    }
  }

  // Certification operations
  const addCertification = (cert: Omit<Certification, 'id'>) => {
    const newCert = addCertificationToStorage(cert)
    setCertifications(prev => [...prev, newCert])
    return newCert
  }

  // User operations
  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      saveUser(updatedUser)
    }
  }

  // Calculate statistics
  const statistics: DiveStatistics = {
    totalDives: dives.length,
    totalBottomTime: dives.reduce((sum, dive) => sum + dive.duration, 0),
    maxDepth: dives.length > 0 ? Math.max(...dives.map(d => d.maxDepth)) : 0,
    averageDepth: dives.length > 0 
      ? dives.reduce((sum, dive) => sum + dive.maxDepth, 0) / dives.length 
      : 0,
    totalCountries: new Set(dives.map(d => d.location.split(',').pop()?.trim())).size,
    totalSites: new Set(dives.map(d => d.location)).size,
    lastDiveDate: dives.length > 0 
      ? dives.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].date 
      : undefined,
  }

  const value: DiveContextType = {
    dives,
    addDive,
    updateDive,
    deleteDive,
    getDiveById,
    equipment,
    addEquipment,
    updateEquipment,
    deleteEquipment,
    diveSites,
    certifications,
    addCertification,
    user,
    updateUser,
    statistics,
  }

  return <DiveContext.Provider value={value}>{children}</DiveContext.Provider>
}

export function useDiveContext() {
  const context = useContext(DiveContext)
  if (context === undefined) {
    throw new Error('useDiveContext must be used within a DiveProvider')
  }
  return context
}
