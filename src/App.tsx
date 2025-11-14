import { createBrowserRouter, RouterProvider } from 'react-router'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppRoutes } from 'AppRoutes'
import { ThemeProvider } from 'components/theme-provider'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
        <RouterProvider router={createBrowserRouter(AppRoutes)} />
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
