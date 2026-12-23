import type { Rule } from '~/types'

export function useFormValidation<K extends string>(initial: Record<K, string>, rules: Partial<Record<K, Rule[]>>) {
  const values = reactive({ ...initial }) as Record<K, string>
  const errors = reactive({}) as Partial<Record<K, string>>

  function validateField(field: K): boolean {
    for (const rule of rules[field] ?? []) {
      const result = rule(values[field])
      if (result !== true) {
        errors[field] = result
        return false
      }
    }
    errors[field] = undefined
    return true
  }

  function validate(): boolean {
    // Tüm alanların hatası birden görünsün diye kısa devre yapılmaz
    return (Object.keys(rules) as K[]).map(validateField).every(Boolean)
  }

  return { values, errors, validate, validateField }
}
