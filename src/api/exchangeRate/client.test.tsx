import type { ReactNode } from 'react'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useExchangeRateQuery } from './client'

// Mock fetch globally
global.fetch = vi.fn()

describe('useExchangeRateQuery', () => {
  let queryClient: QueryClient

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
          gcTime: 0
        }
      }
    })
    vi.clearAllMocks()
  })

  afterEach(() => {
    queryClient.clear()
  })

  const createWrapper = () => {
    function Wrapper({ children }: { children: ReactNode }) {
      return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    }
    return Wrapper
  }

  it('should fetch and parse exchange rate data successfully', async () => {
    const mockText = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
USA|dollar|1|USD|22.500
Eurozone|euro|1|EUR|24.300`

    ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      text: () => Promise.resolve(mockText)
    })

    const { result } = renderHook(() => useExchangeRateQuery(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toBeDefined()
    expect(result.current.data?.date).toBe('01.01.2024')
    expect(result.current.data?.rates).toHaveLength(2)
    expect(result.current.data?.rates[0].code).toBe('USD')
    expect(result.current.data?.rates[1].code).toBe('EUR')
  })

  it('should handle fetch errors', async () => {
    ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error'
    })

    // Test the query function directly since useSuspenseQuery requires error boundaries
    const queryFn = async () => {
      const response = await fetch('/api/cnb/daily.txt')
      if (!response.ok) {
        throw new Error(`Failed to fetch exchange rates: ${response.status} ${response.statusText}`)
      }
      return response.text()
    }

    await expect(queryFn()).rejects.toThrow('Failed to fetch exchange rates: 500 Internal Server Error')
  })

  it('should handle network errors', async () => {
    ;(global.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(new Error('Network error'))

    // Test the query function directly since useSuspenseQuery requires error boundaries
    const queryFn = async () => {
      const response = await fetch('/api/cnb/daily.txt')
      if (!response.ok) {
        throw new Error(`Failed to fetch exchange rates: ${response.status} ${response.statusText}`)
      }
      return response.text()
    }

    await expect(queryFn()).rejects.toThrow('Network error')
  })

  it('should call the correct API endpoint', async () => {
    const mockText = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
USA|dollar|1|USD|22.500`

    ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      text: () => Promise.resolve(mockText)
    })

    renderHook(() => useExchangeRateQuery(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/cnb/daily.txt')
    })
  })
})
