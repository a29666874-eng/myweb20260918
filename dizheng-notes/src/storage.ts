import type { LandCase } from './types'

const STORAGE_KEY = 'dizheng-notes-cases-v1'

export function loadCases(): LandCase[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as LandCase[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveCases(cases: LandCase[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cases))
}

export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}
