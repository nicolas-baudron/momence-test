import type { NavigateOptions, To } from 'react-router'

interface AppNavigate {
  (to: To, options?: NavigateOptions): void
  (delta: number): void
}

// Type the state object right away
declare module 'react-router' {
  function useNavigate(): AppNavigate
}
