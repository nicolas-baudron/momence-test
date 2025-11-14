import type { ReactNode } from 'react'

import { type Theme, useTheme } from 'components/theme-provider'
import { Dropdown } from 'primereact/dropdown'

interface ThemeItem {
  mode: Theme
  icon: ReactNode
}

export function ModeToggle() {
  const { setTheme, theme } = useTheme()

  const themeItem: ThemeItem[] = [
    {
      mode: 'light',
      icon: (
        <i className='pi pi-sun h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90' />
      )
    },
    {
      mode: 'dark',
      icon: (
        <i className='pi pi-moon absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0' />
      )
    },
    {
      mode: 'system',
      icon: (
        <i className='pi pi-moon absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0' />
      )
    }
  ]

  const valueTemplate = () => {
    return (
      <div className='flex h-full w-full items-center justify-center'>
        <i className='pi pi-sun scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90' />
        <i className='pi pi-moon absolute scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0' />
      </div>
    )
  }

  return (
    <Dropdown
      optionLabel='mode'
      options={themeItem}
      pt={{
        trigger: {
          className: 'hidden'
        }
      }}
      value={themeItem.find(item => item.mode === theme)}
      valueTemplate={valueTemplate}
      onChange={e => setTheme((e.value as ThemeItem).mode)}
    />
  )
}
