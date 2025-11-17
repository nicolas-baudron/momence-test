import { useEffect, useMemo, useRef, useState } from 'react'

import { useExchangeRateQuery } from 'api/exchangeRate/client'
import Card, { CardContent, CardHeader } from 'components/common/layout/Card'
import { ConvertorSkeleton, ExchangeRateSkeleton } from 'components/common/layout/Skeleton'
import Convertor from 'components/Convertor'
import { PageContent } from 'components/Page'
import RatesTable from 'components/RatesTable'
import type { ExchangeRate } from 'models/ExchangeRate'
import { Toast } from 'primereact/toast'

export default function Dashboard() {
  const toast = useRef<Toast>(null)

  const { data, isLoading, isError } = useExchangeRateQuery()

  const showLoader = isError || isLoading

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
      <PageContent
        description={`
            View the latest CNB exchange rates and convert currencies with live data (last updated: ${data?.date ?? 'loading...'}).`}
        title='Dashboard'
      >
        <div className='flex flex-col items-stretch gap-4 sm:gap-6 lg:flex-row lg:items-start'>
          <Card className='order-2 w-full lg:order-1 lg:w-4/7'>
            <CardHeader headline='CNB Exchange Rates' />
            <CardContent className='overflow-x-auto' isLoading={showLoader} skeletonModel={<ExchangeRateSkeleton />}>
              <div className='w-full'>
                <RatesTable lockedDevise={effectiveLockedDevise} />
              </div>
            </CardContent>
          </Card>
          <Card className='order-1 w-full lg:order-2 lg:w-3/7'>
            <CardHeader headline='Devise Convertor' />
            <CardContent isLoading={showLoader} skeletonModel={<ConvertorSkeleton />}>
              <Convertor setLockedDevise={setLockedDevise} />
            </CardContent>
          </Card>
        </div>
      </PageContent>
      <Toast position='center' ref={toast} />
    </>
  )
}
