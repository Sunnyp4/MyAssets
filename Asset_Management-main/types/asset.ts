export interface BaseAsset {
  id: string
  name: string
  description?: string
  category: string
  status: "active" | "maintenance" | "retired" | "disposed"
  purchaseDate: string
  purchasePrice: number
  currentValue: number
  vendor: string
  warrantyExpiry?: string
  assignedTo?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface PhysicalAsset extends BaseAsset {
  type: "physical"
  serialNumber?: string
  model?: string
  location: string
  condition: "excellent" | "good" | "fair" | "poor"
  maintenanceSchedule?: {
    frequency: "weekly" | "monthly" | "quarterly" | "yearly"
    lastMaintenance?: string
    nextMaintenance: string
  }
}

export interface DigitalAsset extends BaseAsset {
  type: "digital"
  licenseType: "perpetual" | "subscription" | "open-source"
  licenseKey?: string
  licenseExpiry?: string
  maxUsers?: number
  currentUsers?: number
  version?: string
  platform: string[]
}

export type Asset = PhysicalAsset | DigitalAsset

export interface AssetCategory {
  id: string
  name: string
  type: "physical" | "digital" | "both"
  color: string
}
