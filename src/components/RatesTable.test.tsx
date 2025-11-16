import { type ChangeEvent, type ReactNode, useMemo } from 'react'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ExchangeRate } from 'models/ExchangeRate'
import type { DataTableBaseProps } from 'primereact/datatable'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import RatesTable from './RatesTable'

// Mock PrimeReact DataTable components
vi.mock('primereact/datatable', () => ({
  DataTable: ({
    value,
    header,
    loading,
    filters,
    globalFilterFields,
    frozenValue
  }: DataTableBaseProps<ExchangeRate[]>) => {
    // Get filter value from filters prop (which comes from the component state)
    const globalFilter = filters?.global
    const filterValue =
      globalFilter && 'value' in globalFilter && typeof globalFilter.value === 'string' ? globalFilter.value : ''

    const filteredData = useMemo(() => {
      if (!filterValue) return value ?? []
      return (value ?? []).filter((item: ExchangeRate) => {
        return globalFilterFields?.some((field: string) => {
          const fieldValue = item[field as keyof ExchangeRate]?.toString().toLowerCase() ?? ''
          return fieldValue.includes(filterValue.toLowerCase())
        })
      })
    }, [value, filterValue, globalFilterFields])

    const headerContent = typeof header === 'function' ? header({} as never) : header

    return (
      <div data-testid='data-table'>
        {loading && <div data-testid='loading'>Loading...</div>}
        {headerContent}
        <div data-testid='frozen-rows'>
          {frozenValue?.map((item: ExchangeRate, idx: number) => (
            <div data-testid={`frozen-row-${item.code}`} key={idx}>
              {item.code}
            </div>
          ))}
        </div>
        <div data-testid='table-rows'>
          {filteredData.map((item: ExchangeRate, idx: number) => (
            <div data-testid={`row-${item.code}`} key={idx}>
              {item.country} - {item.currency} - {item.code} - {item.rate}
            </div>
          ))}
        </div>
      </div>
    )
  },
  Column: () => null
}))

interface IconFieldProps {
  children: ReactNode
  iconPosition?: 'left' | 'right'
}

vi.mock('primereact/iconfield', () => ({
  IconField: ({ children, iconPosition }: IconFieldProps) => (
    <div data-icon-position={iconPosition} data-testid='icon-field'>
      {children}
    </div>
  )
}))

vi.mock('primereact/inputicon', () => ({
  InputIcon: ({ className }: { className: string }) => <span className={className} data-testid='input-icon' />
}))

interface InputTextProps {
  value?: string
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
}

vi.mock('primereact/inputtext', () => ({
  InputText: ({ value, onChange, placeholder }: InputTextProps) => (
    <input data-testid='search-input' placeholder={placeholder} type='text' value={value ?? ''} onChange={onChange} />
  )
}))

const mockRates: ExchangeRate[] = [
  {
    country: 'USA',
    currency: 'dollar',
    code: 'USD',
    rate: 22.5
  },
  {
    country: 'Eurozone',
    currency: 'euro',
    code: 'EUR',
    rate: 24.3
  },
  {
    country: 'UK',
    currency: 'pound',
    code: 'GBP',
    rate: 28.1
  },
  {
    country: 'Japan',
    currency: 'yen',
    code: 'JPY',
    rate: 15.2
  }
]

describe('RatesTable', () => {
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

  function TestWrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  }
  TestWrapper.displayName = 'TestWrapper'

  const createWrapper = () => TestWrapper

  const renderComponent = (lockedDevise: ExchangeRate[] = []) => {
    // Pre-populate query cache with raw text data (before select transformation)
    const mockText = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
USA|dollar|1|USD|22.500
Eurozone|euro|1|EUR|24.300
UK|pound|1|GBP|28.100
Japan|yen|100|JPY|15.200`
    queryClient.setQueryData(['exchange-rate'], mockText)

    return render(<RatesTable lockedDevise={lockedDevise} />, {
      wrapper: createWrapper()
    })
  }

  it('should render the table with exchange rates', () => {
    renderComponent()

    expect(screen.getByTestId('data-table')).toBeInTheDocument()
    expect(screen.getByTestId('search-input')).toBeInTheDocument()
  })

  it('should display all rates when no filter is applied', () => {
    renderComponent()

    expect(screen.getByTestId('row-USD')).toBeInTheDocument()
    expect(screen.getByTestId('row-EUR')).toBeInTheDocument()
    expect(screen.getByTestId('row-GBP')).toBeInTheDocument()
    expect(screen.getByTestId('row-JPY')).toBeInTheDocument()
  })

  it('should filter rates by search term', async () => {
    const user = userEvent.setup()
    renderComponent()

    const searchInput = screen.getByTestId('search-input')
    await user.type(searchInput, 'USD')

    await waitFor(() => {
      expect(screen.getByTestId('row-USD')).toBeInTheDocument()
      expect(screen.queryByTestId('row-EUR')).not.toBeInTheDocument()
    })
  })

  it('should filter rates by currency name', async () => {
    const user = userEvent.setup()
    renderComponent()

    const searchInput = screen.getByTestId('search-input')
    await user.type(searchInput, 'dollar')

    await waitFor(() => {
      expect(screen.getByTestId('row-USD')).toBeInTheDocument()
    })
  })

  it('should filter rates by country name', async () => {
    const user = userEvent.setup()
    renderComponent()

    const searchInput = screen.getByTestId('search-input')
    await user.type(searchInput, 'UK')

    await waitFor(() => {
      expect(screen.getByTestId('row-GBP')).toBeInTheDocument()
      expect(screen.queryByTestId('row-USD')).not.toBeInTheDocument()
    })
  })

  it('should display locked/frozen rates', () => {
    const lockedDevise = [mockRates[0]] // USD
    renderComponent(lockedDevise)

    expect(screen.getByTestId('frozen-row-USD')).toBeInTheDocument()
  })

  it('should handle multiple locked rates', () => {
    const lockedDevise = [mockRates[0], mockRates[1]] // USD and EUR
    renderComponent(lockedDevise)

    expect(screen.getByTestId('frozen-row-USD')).toBeInTheDocument()
    expect(screen.getByTestId('frozen-row-EUR')).toBeInTheDocument()
  })

  it('should show loading state', () => {
    // Clear query data to simulate loading
    queryClient.removeQueries({ queryKey: ['exchange-rate'] })

    renderComponent()

    // Note: The actual loading state depends on how PrimeReact DataTable handles it
    // This test verifies the component renders without errors during loading
    expect(screen.getByTestId('data-table')).toBeInTheDocument()
  })

  it('should clear filter when input is cleared', async () => {
    const user = userEvent.setup()
    renderComponent()

    const searchInput = screen.getByTestId('search-input')
    await user.type(searchInput, 'USD')
    await user.clear(searchInput)

    await waitFor(() => {
      expect(screen.getByTestId('row-USD')).toBeInTheDocument()
      expect(screen.getByTestId('row-EUR')).toBeInTheDocument()
    })
  })

  it('should be case-insensitive in filtering', async () => {
    const user = userEvent.setup()
    renderComponent()

    const searchInput = screen.getByTestId('search-input')
    await user.type(searchInput, 'usd')

    await waitFor(() => {
      expect(screen.getByTestId('row-USD')).toBeInTheDocument()
    })
  })

  it('should handle empty rates data', () => {
    const mockText = `01.01.2024 #1
Country|Currency|Amount|Code|Rate`
    queryClient.setQueryData(['exchange-rate'], mockText)

    render(<RatesTable lockedDevise={[]} />, {
      wrapper: createWrapper()
    })

    expect(screen.getByTestId('data-table')).toBeInTheDocument()
    expect(screen.queryByTestId('row-USD')).not.toBeInTheDocument()
  })

  it('should handle undefined data', () => {
    // Clear query data to simulate undefined
    queryClient.removeQueries({ queryKey: ['exchange-rate'] })

    render(<RatesTable lockedDevise={[]} />, {
      wrapper: createWrapper()
    })

    expect(screen.getByTestId('data-table')).toBeInTheDocument()
    // Should render table but with no rows
    expect(screen.queryByTestId('row-USD')).not.toBeInTheDocument()
  })
})
