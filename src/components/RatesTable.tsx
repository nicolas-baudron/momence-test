import { type ChangeEvent, type ChangeEventHandler, useState } from 'react'

import { useExchangeRateQuery } from 'api/exchangeRate/client'
import type { ExchangeRate } from 'models/ExchangeRate'
import { FilterMatchMode } from 'primereact/api'
import { Column } from 'primereact/column'
import { DataTable, type DataTableFilterMeta } from 'primereact/datatable'
import { IconField } from 'primereact/iconfield'
import { InputIcon } from 'primereact/inputicon'
import { InputText } from 'primereact/inputtext'

interface RatesTableProps {
  lockedDevise: ExchangeRate[]
}

export default function RatesTable({ lockedDevise }: RatesTableProps) {
  const { data, isLoading } = useExchangeRateQuery()

  const [globalFilterValue, setGlobalFilterValue] = useState<string>('')

  const [filters, setFilters] = useState<DataTableFilterMeta>({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
  })

  const onGlobalFilterChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    setFilters(prevFilters => {
      const globalFilter = prevFilters.global

      return {
        ...prevFilters,
        global: {
          ...globalFilter,
          value
        }
      }
    })

    setGlobalFilterValue(value)
  }

  const template = {
    layout: 'RowsPerPageDropdown PrevPageLink PageLinks NextPageLink'
  }

  return (
    <div className='w-full overflow-x-auto'>
      <DataTable
        className='w-full max-w-full'
        emptyMessage='No rates found.'
        filterDisplay='menu'
        filters={filters}
        frozenValue={lockedDevise}
        globalFilterFields={['country', 'currency', 'code']}
        header={<TableHeader globalFilterValue={globalFilterValue} onGlobalFilterChange={onGlobalFilterChange} />}
        loading={isLoading}
        paginator
        paginatorTemplate={template}
        removableSort
        rows={8}
        scrollable
        scrollHeight='400px'
        tableStyle={{ minWidth: '600px', width: '100%' }}
        value={data.rates}
      >
        <Column field='country' header='Country' sortable style={{ minWidth: '120px' }} />
        <Column field='currency' header='Currency' sortable style={{ minWidth: '150px' }} />
        <Column field='amount' header='Amount' sortable style={{ minWidth: '100px' }} />
        <Column field='code' header='Code' sortable style={{ minWidth: '80px' }} />
        <Column field='rate' header='Rate (CZK)' sortable style={{ minWidth: '120px' }} />
      </DataTable>
    </div>
  )
}

interface TableHeaderProps {
  globalFilterValue: string
  onGlobalFilterChange: ChangeEventHandler<HTMLInputElement>
}

function TableHeader({ globalFilterValue, onGlobalFilterChange }: TableHeaderProps) {
  return (
    <div className='flex w-full justify-end'>
      <IconField className='w-full sm:w-auto' iconPosition='left'>
        <InputIcon className='pi pi-search' />
        <InputText
          className='w-full sm:w-auto'
          placeholder='Rate Search'
          value={globalFilterValue}
          onChange={onGlobalFilterChange}
        />
      </IconField>
    </div>
  )
}
