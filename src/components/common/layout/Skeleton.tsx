import { Column } from 'primereact/column'
import { DataTable, type DataTableValue } from 'primereact/datatable'
import { Skeleton } from 'primereact/skeleton'

export function ConvertorSkeleton() {
  return (
    <div className='flex w-full flex-col gap-4'>
      <div className='flex w-full flex-col gap-4 sm:flex-row'>
        <Skeleton className='w-full sm:w-1/2' height='48px' />
        <Skeleton className='w-full sm:w-1/2' height='48px' />
      </div>
      <div className='flex w-full justify-center py-2 sm:py-4'>
        <Skeleton className='mx-auto' height='48px' width='12rem' />
      </div>
    </div>
  )
}

export function ExchangeRateSkeleton() {
  const items = Array.from({ length: 5 }, (_v, i) => i) as unknown as DataTableValue[]

  return (
    <div className='w-full overflow-x-auto'>
      <DataTable
        removableSort
        scrollable
        scrollHeight='400px'
        tableStyle={{ minWidth: '600px', width: '100%' }}
        value={items}
      >
        <Column body={<Skeleton />} field='country' header='Country' sortable style={{ minWidth: '120px' }} />
        <Column body={<Skeleton />} field='currency' header='Currency' sortable style={{ minWidth: '150px' }} />
        <Column body={<Skeleton />} field='amount' header='Amount' sortable style={{ minWidth: '100px' }} />
        <Column body={<Skeleton />} field='code' header='Code' sortable style={{ minWidth: '80px' }} />
        <Column body={<Skeleton />} field='rate' header='Rate (CZK)' sortable style={{ minWidth: '120px' }} />
      </DataTable>
    </div>
  )
}

export function ChipSkeleton() {
  return (
    <div className='p-chip'>
      <Skeleton className='p-chip-text' width='8rem' />
    </div>
  )
}
