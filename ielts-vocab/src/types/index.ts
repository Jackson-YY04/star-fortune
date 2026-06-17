// 核心数据类型定义

export type WordStatus = 'unknown' | 'vague' | 'known'

export interface Word {
  id: string
  word: string
  phonetic: string
  pos: string
  meaning: string
  example: string
  exampleCN: string
}

export interface Chapter {
  id: string
  name: string
  nameEN: string
  icon: string           // lucide 图标名
  color: string          // 主题色
  description: string    // 一句话简介
}

export interface WordRecord {
  wordId: string
  status: WordStatus
  reviewCount: number
  lastReviewAt: number
  isFavorite: boolean
}

export interface DailyStat {
  date: string         // YYYY-MM-DD
  learned: number
  quizBest: number     // 0-100
}

export type StudyMode = 'flashcard' | 'quiz' | 'dictation' | 'review'
