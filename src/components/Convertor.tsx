import { type Dispatch, type SetStateAction, useMemo, useState } from 'react'

import { useExchangeRateQuery } from 'api/exchangeRate/client'
import type { ExchangeRate } from 'models/ExchangeRate'
import { Dropdown, type DropdownChangeEvent } from 'primereact/dropdown'
import { InputNumber } from 'primereact/inputnumber'
import { capitalizeText } from 'utils/string'

interface DeviseOption {
  name: string
  code: string
  rate: number
}

interface ConvertorProps {
  setLockedDevise: Dispatch<SetStateAction<ExchangeRate[]>>
}

export default function Convertor({ setLockedDevise }: ConvertorProps) {
  const { data, isLoading } = useExchangeRateQuery()

  const [userNumber, setUserNumber] = useState<number | null>(null)

  const deviseOptions: DeviseOption[] = useMemo(() => {
    if (!data) return []

    const options = data.rates.map(rate => ({
      name: `${capitalizeText(rate.currency)} - ${rate.country}`,
      code: rate.code,
      rate: rate.rate
    }))

    return options.sort((a, b) => a.name.localeCompare(b.name))
  }, [data])

  const defaultDeviseOption = useMemo(() => {
    return deviseOptions.find(deviseOption => deviseOption.code === 'EUR')
  }, [deviseOptions])

  const [selectedDeviseOption, setSelectedDeviseOption] = useState<DeviseOption | undefined>(undefined)

  const effectiveSelectedOption = useMemo(() => {
    return selectedDeviseOption ?? defaultDeviseOption
  }, [selectedDeviseOption, defaultDeviseOption])

  const calculatedConversion = useMemo(() => {
    const czFormatter = new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: effectiveSelectedOption?.code })

    if (!userNumber || !effectiveSelectedOption) return czFormatter.format(0)

    const conversion = userNumber / effectiveSelectedOption.rate

    return czFormatter.format(conversion)
  }, [userNumber, effectiveSelectedOption])

  const onChange = (e: DropdownChangeEvent) => {
    const selectedDevise = e.value as DeviseOption
    const lockedRate = data?.rates.filter(rate => rate.code === selectedDevise.code) ?? []

    setSelectedDeviseOption(selectedDevise)
    setLockedDevise(lockedRate)
  }

  return (
    <div className='flex w-full flex-col gap-4'>
      <div className='flex w-full flex-col gap-4 sm:flex-row'>
        <InputNumber
          className='w-full sm:w-1/2'
          currency='CZK'
          locale='cs-CZ'
          mode='currency'
          placeholder='Enter Amount in CZK'
          value={userNumber}
          onChange={e => setUserNumber(e.value)}
        />
        <Dropdown
          className='w-full sm:w-1/2'
          filter
          loading={isLoading}
          optionLabel='name'
          options={deviseOptions}
          placeholder='Select a Country'
          value={effectiveSelectedOption}
          onChange={onChange}
        />
      </div>
      <div className='flex w-full flex-1 items-center justify-center pt-4 pb-2 sm:pt-6 sm:pb-4'>
        <p className='text-xl text-center font-bold sm:text-2xl'>{calculatedConversion}</p>
      </div>
    </div>
  )
}
