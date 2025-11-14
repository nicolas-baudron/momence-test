import type { ReactNode } from 'react'

import TopBarMenu from 'components/navigation/TopBarMenu'

interface PageProps {
  children: ReactNode
}

export default function Page({ children }: PageProps) {
  return (
    <div className='min-h-screen w-full bg-gray-100 dark:bg-gray-800'>
      <TopBarMenu />
      <div className='flex w-full items-start justify-center overflow-x-hidden'>
        <div className='w-full'>{children}</div>
      </div>
    </div>
  )
}
