import type { Response } from 'express'
import type { ApiError, ApiResponse } from '../types'

export function ok<T>(res: Response, data: T): void {
  const body: ApiResponse<T> = { success: true, data }
  res.json(body)
}

export function fail(res: Response, status: number, code: string, message: string): void {
  const body: ApiError = { success: false, error: { code, message } }
  res.status(status).json(body)
}
