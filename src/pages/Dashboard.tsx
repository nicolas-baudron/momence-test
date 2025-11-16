import { useEffect, useMemo, useRef, useState } from 'react'

import { useExchangeRateQuery } from 'api/exchangeRate/client'
import Card, { CardContent, CardHeader } from 'components/common/layout/Card'
import { ConvertorSkeleton, ExchangeRateSkeleton, RateSkeleton } from 'components/common/layout/Skeleton'
import Convertor from 'components/Convertor'
import RatesTable from 'components/RatesTable'
import type { ExchangeRate } from 'models/ExchangeRate'
import { Toast } from 'primereact/toast'

export default function Dashboard() {
  const toast = useRef<Toast>(null)

  const { data, isLoading, isError } = useExchangeRateQuery()
  const [lockedDevise, setLockedDevise] = useState<ExchangeRate[]>([])

  const defaultLockedDevise = useMemo(() => {
    if (!data?.rates) return []
    return data.rates.filter(rate => rate.code === 'EUR')
  }, [data])

  const effectiveLockedDevise = useMemo(() => {
    return lockedDevise.length > 0 ? lockedDevise : defaultLockedDevise
  }, [lockedDevise, defaultLockedDevise])

  useEffect(() => {
    if (isError && toast.current) {
      toast.current.show({
        severity: 'error',
        summary: 'Fetching Error',
        detail: 'Unable to fetch exchange rates, please try again later.',
        sticky: true
      })
    }
  }, [isError])

  return (
    <>
      <div className='mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-4 sm:gap-8 sm:px-6 sm:py-6 lg:gap-10 lg:px-8 lg:py-8'>
        <h1 className='text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl'>Dashboard</h1>
        <div className='flex gap-2'>
          <p className='text-lg text-gray-600 dark:text-gray-300 sm:text-xl lg:text-2xl align-middle'>
            Rate last updated: <span className='font-bold'>{data?.date}</span>
          </p>
          {(isError || isLoading) && <RateSkeleton />}
        </div>
        <div className='flex flex-col items-stretch gap-4 sm:gap-6 lg:flex-row lg:items-start'>
          <Card className='order-2 w-full lg:order-1 lg:w-4/7'>
            <CardHeader headline='CNB Exchange Rates' />
            <CardContent
              className='overflow-x-auto'
              isLoading={isError || isLoading}
              skeletonModel={<ExchangeRateSkeleton />}
            >
              <div className='w-full'>
                <RatesTable lockedDevise={effectiveLockedDevise} />
              </div>
            </CardContent>
          </Card>
          <Card className='order-1 w-full lg:order-2 lg:w-3/7'>
            <CardHeader headline='Devise Convertor' />
            <CardContent isLoading={isError || isLoading} skeletonModel={<ConvertorSkeleton />}>
              <Convertor setLockedDevise={setLockedDevise} />
            </CardContent>
          </Card>
        </div>
      </div>
      <Toast position='center' ref={toast} />
    </>
  )
}
