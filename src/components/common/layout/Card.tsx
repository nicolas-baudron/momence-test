import type { ReactNode } from 'react'

import { Chip } from 'primereact/chip'
import { classNames } from 'primereact/utils'

interface CardProps {
  children?: ReactNode
  className?: string
}

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={classNames(
        'flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3 dark:bg-gray-600 sm:gap-4 sm:p-4',
        className
      )}
    >
      {children}
    </div>
  )
}

interface CardHeadlineProps {
  headline?: string
  chip?: string
  chipSkeletonModel?: ReactNode
  isLoading?: boolean
  className?: string
}

export function CardHeader({ headline, chip, chipSkeletonModel, isLoading, className }: CardHeadlineProps) {
  return (
    <div
      className={classNames(
        'flex w-full flex-col items-start gap-2 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-2',
        className
      )}
    >
      <h3 className='text-xl text-left sm:text-2xl lg:text-3xl'>{headline}</h3>

      {isLoading ? chipSkeletonModel : chip && <Chip className='text-xs sm:text-sm lg:text-base' label={chip} />}
    </div>
  )
}

interface CardContentProps {
  isLoading?: boolean
  skeletonModel?: ReactNode
  children?: ReactNode
  className?: string
}

export function CardContent({ isLoading, skeletonModel, children, className }: CardContentProps) {
  return <div className={classNames('w-full min-w-0', className)}>{isLoading ? skeletonModel : children}</div>
}
