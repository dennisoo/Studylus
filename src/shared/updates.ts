export type UpdateState = 'idle' | 'checking' | 'current' | 'downloading' | 'ready' | 'error' | 'development'

declare global {
  interface Window {
    maintenance: {
      check(): Promise<UpdateState>
      install(): void
      reset(): Promise<void>
      subscribe(listener: (state: UpdateState) => void): () => void
    }
  }
}
