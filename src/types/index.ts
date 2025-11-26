export interface Dive {
  id: string
  date: string
  location: string
  diveType: 'recreational' | 'deep' | 'night' | 'drift' | 'wreck' | 'cave'
  maxDepth: number
  duration: number
  waterTemp?: number
  visibility?: number
  buddy?: string
  equipment?: string
  notes?: string
  marineLife?: string
  createdAt: string
  updatedAt: string
}

export interface DiveSite {
  id: string
  name: string
  location: string
  country: string
  maxDepth: string
  averageDepth?: string
  description?: string
  tags: string[]
  coordinates?: {
    lat: number
    lng: number
  }
  imageUrl?: string
}

export interface Equipment {
  id: string
  type: 'bcd' | 'regulator' | 'mask' | 'fins' | 'wetsuit' | 'computer' | 'light' | 'knife' | 'other'
  name: string
  brand?: string
  model?: string
  serialNumber?: string
  purchaseDate?: string
  lastServiceDate?: string
  nextServiceDate?: string
  status: 'good' | 'needs-service' | 'retired'
  notes?: string
}

export interface Certification {
  id: string
  name: string
  agency: string
  certificationNumber?: string
  issueDate: string
  expiryDate?: string
  instructorName?: string
  location?: string
}

export interface User {
  id: string
  name: string
  email?: string
  certificationLevel: string
  memberSince: string
  avatar?: string
  bio?: string
  emergencyContact?: {
    name: string
    phone: string
    relationship: string
  }
}

export interface DiveStatistics {
  totalDives: number
  totalBottomTime: number // in minutes
  maxDepth: number
  averageDepth: number
  totalCountries: number
  totalSites: number
  lastDiveDate?: string
}

export interface DiveFormData {
  date: string
  location: string
  diveType: Dive['diveType']
  maxDepth: string
  duration: string
  waterTemp: string
  visibility: string
  buddy: string
  equipment: string
  notes: string
  marineLife: string
}
