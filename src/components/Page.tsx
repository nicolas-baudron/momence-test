import type { ReactNode } from 'react'

import TopBarMenu from 'components/navigation/TopBarMenu'
import { classNames } from 'primereact/utils'

interface PageProps {
  classname?: string
  children: ReactNode
}

export default function Page({ classname, children }: PageProps) {
  return (
    <div className={classNames('min-h-screen w-full bg-gray-100 dark:bg-gray-800', classname)}>
      <TopBarMenu />
      <div className='flex w-full items-start justify-center overflow-x-hidden'>
        <div className='w-full'>{children}</div>
      </div>
    </div>
  )
}

interface PageContentProps {
  title?: string
  description?: string
  className?: string
  children: ReactNode
}

export function PageContent({ title, description, className, children }: PageContentProps) {
  return (
    <div
      className={classNames(
        'mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-4 sm:gap-8 sm:px-6 sm:py-6 lg:gap-10 lg:px-8 lg:py-8',
        className
      )}
    >
      <div className='flex flex-col gap-4 sm:gap-6'>
        <h1 className='text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl'>{title} </h1>
        <div className='flex gap-2'>
          <p className='text-lg text-gray-600 dark:text-gray-300 sm:text-xl lg:text-2xl'>{description}</p>
        </div>
      </div>
      {children}
    </div>
  )
}
