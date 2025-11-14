import { useSuspenseQuery, type UseSuspenseQueryResult } from '@tanstack/react-query'

import type { ExchangeRateData } from '../../models/ExchangeRate'
import { toExchangeRate } from './mappings'

const baseUrl = '/api/cnb'

export function useExchangeRateQuery(): UseSuspenseQueryResult<ExchangeRateData, Error> {
  return useSuspenseQuery({
    queryKey: ['exchange-rate'],
    queryFn: async (): Promise<string> => {
      const response = await fetch(`${baseUrl}/daily.txt`)
      if (!response.ok) {
        throw new Error(`Failed to fetch exchange rates: ${response.status} ${response.statusText}`)
      }

      return await response.text()
    },
    select: toExchangeRate
  })
}
