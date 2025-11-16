import type { ChangeEvent, Dispatch, ReactNode, SetStateAction } from 'react'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import '@testing-library/jest-dom'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ExchangeRate } from 'models/ExchangeRate'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import Convertor from './Convertor'

interface DeviseOption {
  name: string
  code: string
  rate: number
  amount: number
}

interface DropdownProps {
  value?: DeviseOption
  options?: DeviseOption[]
  onChange?: (event: { value: DeviseOption | undefined }) => void
  placeholder?: string
  loading?: boolean
}

interface InputNumberProps {
  value?: number | null
  onChange?: (event: { value: number | null }) => void
  placeholder?: string
}

// Mock PrimeReact components
vi.mock('primereact/dropdown', () => ({
  Dropdown: ({ value, options, onChange, placeholder, loading }: DropdownProps) => {
    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
      const selected = options?.find((opt: DeviseOption) => opt.code === e.target.value)
      onChange?.({ value: selected })
    }

    return (
      <select data-testid='currency-dropdown' disabled={loading} value={value?.code ?? ''} onChange={handleChange}>
        <option value=''>{placeholder}</option>
        {options?.map((opt: DeviseOption) => (
          <option key={opt.code} value={opt.code}>
            {opt.name}
          </option>
        ))}
      </select>
    )
  }
}))

vi.mock('primereact/inputnumber', () => ({
  InputNumber: ({ value, onChange, placeholder }: InputNumberProps) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const numValue = parseFloat(e.target.value)
      onChange?.({ value: Number.isNaN(numValue) ? null : numValue })
    }

    return (
      <input
        data-testid='amount-input'
        placeholder={placeholder}
        type='number'
        value={value ?? ''}
        onChange={handleChange}
      />
    )
  }
}))

describe('Convertor', () => {
  let queryClient: QueryClient
  let setLockedDevise: Dispatch<SetStateAction<ExchangeRate[]>>

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
          gcTime: 0
        }
      }
    })
    setLockedDevise = vi.fn()
    vi.clearAllMocks()
  })

  function TestWrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  }

  const renderComponent = () => {
    // Pre-populate query cache with raw text data (before select transformation)
    const mockText = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
USA|dollar|1|USD|22.500
Eurozone|euro|1|EUR|24.300
UK|pound|1|GBP|28.100`
    queryClient.setQueryData(['exchange-rate'], mockText)

    return render(<Convertor setLockedDevise={setLockedDevise} />, {
      wrapper: TestWrapper
    })
  }

  it('should render the component with default EUR selection', async () => {
    renderComponent()

    expect(screen.getByTestId('amount-input')).toBeInTheDocument()
    expect(screen.getByTestId('currency-dropdown')).toBeInTheDocument()

    await waitFor(() => {
      const dropdown = screen.getByTestId('currency-dropdown')
      expect(dropdown).toHaveValue('EUR')
    })
  })

  it('should display formatted conversion result when amount is entered', async () => {
    const user = userEvent.setup()
    renderComponent()

    const input = screen.getByTestId('amount-input')
    await user.type(input, '100')

    // The result should show a formatted currency value (contains numbers and currency symbol)
    const result = await screen.findByText(/\d+[,.]\d+\s*[€$£¥]|CZK/)
    expect(result).toBeInTheDocument()
  })

  it('should calculate conversion correctly for EUR', async () => {
    const user = userEvent.setup()
    renderComponent()

    const input = screen.getByTestId('amount-input')
    await user.type(input, '243')

    // 243 CZK / 24.3 = 10 EUR
    const result = await screen.findByText(/10/)
    expect(result).toBeInTheDocument()
  })

  it('should update locked devise when currency is changed', async () => {
    const user = userEvent.setup()
    renderComponent()

    const dropdown = screen.getByTestId('currency-dropdown')
    await user.selectOptions(dropdown, 'USD')

    await waitFor(() => {
      expect(setLockedDevise).toHaveBeenCalledWith([expect.objectContaining({ code: 'USD' })])
    })
  })

  it('should display zero when no amount is entered', async () => {
    renderComponent()

    const result = await screen.findByText(/0/)
    expect(result).toBeInTheDocument()
  })

  it('should update conversion when currency changes', async () => {
    const user = userEvent.setup()
    renderComponent()

    const input = screen.getByTestId('amount-input')
    await user.type(input, '100')

    const dropdown = screen.getByTestId('currency-dropdown')
    await user.selectOptions(dropdown, 'GBP')

    await waitFor(() => {
      expect(setLockedDevise).toHaveBeenCalledWith([expect.objectContaining({ code: 'GBP' })])
      // Verify conversion result updates with new currency
      const result = screen.getByText(/\d+[,.]\d+\s*[€$£¥]|CZK/)
      expect(result).toBeInTheDocument()
    })
  })

  it('should handle loading state', () => {
    // Clear query data to simulate loading
    queryClient.removeQueries({ queryKey: ['exchange-rate'] })

    render(<Convertor setLockedDevise={setLockedDevise} />, {
      wrapper: TestWrapper
    })

    expect(screen.getByTestId('amount-input')).toBeInTheDocument()
    expect(screen.getByTestId('currency-dropdown')).toBeInTheDocument()
    // Dropdown should be disabled during loading
    expect(screen.getByTestId('currency-dropdown')).toBeDisabled()
  })

  it('should handle case when EUR is not available', () => {
    // Pre-populate with data that doesn't include EUR
    const mockText = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
USA|dollar|1|USD|22.500
UK|pound|1|GBP|28.100`
    queryClient.setQueryData(['exchange-rate'], mockText)

    render(<Convertor setLockedDevise={setLockedDevise} />, {
      wrapper: TestWrapper
    })

    // Should default to first available option (alphabetically sorted: GBP or USD)
    const dropdown = screen.getByTestId('currency-dropdown')
    expect(dropdown).toBeInTheDocument()
  })

  it('should handle input being cleared', async () => {
    const user = userEvent.setup()
    renderComponent()

    const input = screen.getByTestId('amount-input')
    await user.type(input, '100')
    await user.clear(input)

    await waitFor(() => {
      // After clearing, should display 0
      const result = screen.getByText(/0/)
      expect(result).toBeInTheDocument()
    })
  })

  it('should handle amount input changes', async () => {
    const user = userEvent.setup()
    renderComponent()

    const input = screen.getByTestId('amount-input')
    await user.type(input, '50')
    await user.clear(input)
    await user.type(input, '200')

    await waitFor(() => {
      expect(input).toHaveValue(200)
    })
  })
})
