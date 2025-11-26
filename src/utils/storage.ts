import { Dive, Equipment, DiveSite, Certification, User } from '../types'

const STORAGE_KEYS = {
  DIVES: 'scuba_dives',
  EQUIPMENT: 'scuba_equipment',
  SITES: 'scuba_sites',
  CERTIFICATIONS: 'scuba_certifications',
  USER: 'scuba_user',
} as const

// Generic storage functions
function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error(`Error saving to localStorage (${key}):`, error)
  }
}

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error(`Error loading from localStorage (${key}):`, error)
    return defaultValue
  }
}

// Dives
export function saveDives(dives: Dive[]): void {
  saveToStorage(STORAGE_KEYS.DIVES, dives)
}

export function loadDives(): Dive[] {
  return loadFromStorage<Dive[]>(STORAGE_KEYS.DIVES, [])
}

export function addDive(dive: Omit<Dive, 'id' | 'createdAt' | 'updatedAt'>): Dive {
  const dives = loadDives()
  const newDive: Dive = {
    ...dive,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  dives.push(newDive)
  saveDives(dives)
  return newDive
}

export function updateDive(id: string, updates: Partial<Dive>): Dive | null {
  const dives = loadDives()
  const index = dives.findIndex(d => d.id === id)
  if (index === -1) return null
  
  dives[index] = {
    ...dives[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveDives(dives)
  return dives[index]
}

export function deleteDive(id: string): boolean {
  const dives = loadDives()
  const filtered = dives.filter(d => d.id !== id)
  if (filtered.length === dives.length) return false
  
  saveDives(filtered)
  return true
}

// Equipment
export function saveEquipment(equipment: Equipment[]): void {
  saveToStorage(STORAGE_KEYS.EQUIPMENT, equipment)
}

export function loadEquipment(): Equipment[] {
  return loadFromStorage<Equipment[]>(STORAGE_KEYS.EQUIPMENT, [])
}

export function addEquipment(equipment: Omit<Equipment, 'id'>): Equipment {
  const items = loadEquipment()
  const newItem: Equipment = {
    ...equipment,
    id: crypto.randomUUID(),
  }
  items.push(newItem)
  saveEquipment(items)
  return newItem
}

export function updateEquipment(id: string, updates: Partial<Equipment>): Equipment | null {
  const items = loadEquipment()
  const index = items.findIndex(e => e.id === id)
  if (index === -1) return null
  
  items[index] = { ...items[index], ...updates }
  saveEquipment(items)
  return items[index]
}

export function deleteEquipment(id: string): boolean {
  const items = loadEquipment()
  const filtered = items.filter(e => e.id !== id)
  if (filtered.length === items.length) return false
  
  saveEquipment(filtered)
  return true
}

// Dive Sites
export function saveDiveSites(sites: DiveSite[]): void {
  saveToStorage(STORAGE_KEYS.SITES, sites)
}

export function loadDiveSites(): DiveSite[] {
  return loadFromStorage<DiveSite[]>(STORAGE_KEYS.SITES, [])
}

// Certifications
export function saveCertifications(certifications: Certification[]): void {
  saveToStorage(STORAGE_KEYS.CERTIFICATIONS, certifications)
}

export function loadCertifications(): Certification[] {
  return loadFromStorage<Certification[]>(STORAGE_KEYS.CERTIFICATIONS, [])
}

export function addCertification(cert: Omit<Certification, 'id'>): Certification {
  const certs = loadCertifications()
  const newCert: Certification = {
    ...cert,
    id: crypto.randomUUID(),
  }
  certs.push(newCert)
  saveCertifications(certs)
  return newCert
}

// User
export function saveUser(user: User): void {
  saveToStorage(STORAGE_KEYS.USER, user)
}

export function loadUser(): User | null {
  return loadFromStorage<User | null>(STORAGE_KEYS.USER, null)
}

// Initialize with sample data if empty
export function initializeSampleData(): void {
  const dives = loadDives()
  if (dives.length === 0) {
    const sampleDives: Dive[] = [
      {
        id: crypto.randomUUID(),
        date: '2025-11-20',
        location: 'Blue Hole, Belize',
        diveType: 'deep',
        maxDepth: 30,
        duration: 45,
        waterTemp: 27,
        visibility: 25,
        buddy: 'Sarah Johnson',
        equipment: '12L tank, 5mm wetsuit',
        marineLife: 'Reef sharks, groupers, colorful corals',
        notes: 'Amazing wall dive with great visibility',
        createdAt: '2025-11-20T10:00:00Z',
        updatedAt: '2025-11-20T10:00:00Z',
      },
      {
        id: crypto.randomUUID(),
        date: '2025-11-15',
        location: 'Great Barrier Reef, Australia',
        diveType: 'recreational',
        maxDepth: 18,
        duration: 52,
        waterTemp: 25,
        visibility: 30,
        buddy: 'Mike Chen',
        equipment: '12L tank, 3mm wetsuit',
        marineLife: 'Sea turtles, clownfish, manta rays',
        notes: 'Perfect conditions, saw multiple turtles',
        createdAt: '2025-11-15T14:30:00Z',
        updatedAt: '2025-11-15T14:30:00Z',
      },
      {
        id: crypto.randomUUID(),
        date: '2025-11-10',
        location: 'Cozumel, Mexico',
        diveType: 'drift',
        maxDepth: 24,
        duration: 48,
        waterTemp: 28,
        visibility: 28,
        buddy: 'Sarah Johnson',
        equipment: '12L tank, 3mm wetsuit',
        marineLife: 'Eagle rays, barracudas, nurse sharks',
        notes: 'Strong current but incredible drift dive',
        createdAt: '2025-11-10T09:15:00Z',
        updatedAt: '2025-11-10T09:15:00Z',
      },
    ]
    saveDives(sampleDives)
  }

  const equipment = loadEquipment()
  if (equipment.length === 0) {
    const sampleEquipment: Equipment[] = [
      {
        id: crypto.randomUUID(),
        type: 'bcd',
        name: 'BCD',
        brand: 'Scubapro',
        model: 'Hydros Pro',
        lastServiceDate: '2025-10-15',
        status: 'good',
      },
      {
        id: crypto.randomUUID(),
        type: 'regulator',
        name: 'Regulator',
        brand: 'Apeks',
        model: 'XTX50',
        lastServiceDate: '2025-09-20',
        status: 'good',
      },
      {
        id: crypto.randomUUID(),
        type: 'mask',
        name: 'Mask',
        brand: 'Cressi',
        model: 'Big Eyes Evolution',
        status: 'good',
      },
      {
        id: crypto.randomUUID(),
        type: 'fins',
        name: 'Fins',
        brand: 'Mares',
        model: 'Avanti Quattro+',
        status: 'good',
      },
      {
        id: crypto.randomUUID(),
        type: 'wetsuit',
        name: 'Wetsuit',
        model: '5mm Full Suit',
        lastServiceDate: '2025-08-10',
        status: 'needs-service',
      },
      {
        id: crypto.randomUUID(),
        type: 'computer',
        name: 'Dive Computer',
        brand: 'Shearwater',
        model: 'Teric',
        lastServiceDate: '2025-11-01',
        status: 'good',
      },
    ]
    saveEquipment(sampleEquipment)
  }

  const sites = loadDiveSites()
  if (sites.length === 0) {
    const sampleSites: DiveSite[] = [
      {
        id: crypto.randomUUID(),
        name: 'Blue Hole',
        location: 'Belize',
        country: 'Belize',
        maxDepth: '40m',
        tags: ['Wall Dive', 'Advanced'],
      },
      {
        id: crypto.randomUUID(),
        name: 'Great Barrier Reef',
        location: 'Australia',
        country: 'Australia',
        maxDepth: '30m',
        tags: ['Coral', 'Marine Life'],
      },
      {
        id: crypto.randomUUID(),
        name: 'Cozumel Reefs',
        location: 'Mexico',
        country: 'Mexico',
        maxDepth: '25m',
        tags: ['Drift Dive', 'Coral'],
      },
      {
        id: crypto.randomUUID(),
        name: 'Ras Mohammed',
        location: 'Egypt',
        country: 'Egypt',
        maxDepth: '35m',
        tags: ['Wall Dive', 'Sharks'],
      },
      {
        id: crypto.randomUUID(),
        name: 'Sipadan',
        location: 'Malaysia',
        country: 'Malaysia',
        maxDepth: '40m',
        tags: ['Turtles', 'Sharks'],
      },
      {
        id: crypto.randomUUID(),
        name: 'Cenotes',
        location: 'Mexico',
        country: 'Mexico',
        maxDepth: '20m',
        tags: ['Cave Dive', 'Freshwater'],
      },
    ]
    saveDiveSites(sampleSites)
  }

  const certifications = loadCertifications()
  if (certifications.length === 0) {
    const sampleCerts: Certification[] = [
      {
        id: crypto.randomUUID(),
        name: 'Open Water Diver',
        agency: 'PADI',
        issueDate: '2020-03-15',
      },
      {
        id: crypto.randomUUID(),
        name: 'Advanced Open Water',
        agency: 'PADI',
        issueDate: '2020-07-20',
      },
      {
        id: crypto.randomUUID(),
        name: 'Rescue Diver',
        agency: 'PADI',
        issueDate: '2021-01-10',
      },
      {
        id: crypto.randomUUID(),
        name: 'Deep Diver Specialty',
        agency: 'PADI',
        issueDate: '2021-05-15',
      },
      {
        id: crypto.randomUUID(),
        name: 'Nitrox (EANx)',
        agency: 'PADI',
        issueDate: '2021-08-20',
      },
    ]
    saveCertifications(sampleCerts)
  }

  const user = loadUser()
  if (!user) {
    const sampleUser: User = {
      id: crypto.randomUUID(),
      name: 'Quentin',
      certificationLevel: 'Advanced Open Water Diver',
      memberSince: '2020-03-01',
    }
    saveUser(sampleUser)
  }
}
