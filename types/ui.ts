export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface SelectOption {
  value: string
  label: string
}

export type Rule = (value: string) => true | string

export interface ChatMessage {
  id: number
  from: 'user' | 'bot'
  text: string
}
