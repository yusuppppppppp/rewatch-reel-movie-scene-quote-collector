export type MoodTag = 'motivating' | 'hilarious' | 'heartbreaking' | 'iconic'

export interface Quote {
  id: string
  text: string
  movieTitle: string
  year: number
  character?: string
  moodTag: MoodTag
  dateAdded: string
}

export interface QuoteFormData {
  text: string
  movieTitle: string
  year: number
  character?: string
  moodTag: MoodTag
}

export const MOOD_OPTIONS: { value: MoodTag; label: string }[] = [
  { value: 'motivating', label: 'Motivating' },
  { value: 'hilarious', label: 'Hilarious' },
  { value: 'heartbreaking', label: 'Heartbreaking' },
  { value: 'iconic', label: 'Iconic' },
]
