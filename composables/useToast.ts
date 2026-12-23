export function useToast() {
  const ui = useUiStore()
  return {
    success: (message: string) => ui.toast('success', message),
    error: (message: string) => ui.toast('error', message),
    info: (message: string) => ui.toast('info', message),
  }
}
