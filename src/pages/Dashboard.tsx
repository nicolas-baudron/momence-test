import { useMemo, useState } from 'react'

import { useExchangeRateQuery } from 'api/exchangeRate/client'
import Card, { CardContent, CardHeader } from 'components/common/layout/Card'
import { ChipSkeleton, ConvertorSkeleton, ExchangeRateSkeleton } from 'components/common/layout/Skeleton'
import Convertor from 'components/Convertor'
import RatesTable from 'components/RatesTable'
import type { ExchangeRate } from 'models/ExchangeRate'

export default function Dashboard() {
  const { data, isLoading } = useExchangeRateQuery()
  const [lockedDevise, setLockedDevise] = useState<ExchangeRate[]>([])

  const defaultLockedDevise = useMemo(() => {
    if (!data?.rates) return []
    return data.rates.filter(rate => rate.code === 'EUR')
  }, [data])

  const effectiveLockedDevise = useMemo(() => {
    return lockedDevise.length > 0 ? lockedDevise : defaultLockedDevise
  }, [lockedDevise, defaultLockedDevise])

  return (
    <div className='mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-4 sm:gap-8 sm:px-6 sm:py-6 lg:gap-10 lg:px-8 lg:py-8'>
      <h1 className='text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl'>Dashboard</h1>
      <div className='flex flex-col items-stretch gap-4 sm:gap-6 lg:flex-row lg:items-start'>
        <Card className='order-2 w-full lg:order-1 lg:w-4/7'>
          <CardHeader
            chip={`Last update: ${data?.date}`}
            chipSkeletonModel={<ChipSkeleton />}
            headline='CNB Exchange Rates'
            isLoading={isLoading}
          />
          <CardContent className='overflow-x-auto' isLoading={isLoading} skeletonModel={<ExchangeRateSkeleton />}>
            <div className='w-full'>
              <RatesTable lockedDevise={effectiveLockedDevise} />
            </div>
          </CardContent>
        </Card>
        <Card className='order-1 w-full lg:order-2 lg:w-3/7'>
          <CardHeader
            chip={`Last update: ${data?.date}`}
            chipSkeletonModel={<ChipSkeleton />}
            headline='Devise Convertor'
            isLoading={isLoading}
          />
          <CardContent isLoading={isLoading} skeletonModel={<ConvertorSkeleton />}>
            <Convertor setLockedDevise={setLockedDevise} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
