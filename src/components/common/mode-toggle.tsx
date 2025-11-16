import { type Theme, useTheme } from 'components/ThemeProvider'
import { Dropdown } from 'primereact/dropdown'

interface ThemeItem {
  mode: Theme
}

export function ModeToggle() {
  const { setTheme, theme } = useTheme()

  const themeItem: ThemeItem[] = [
    {
      mode: 'light'
    },
    {
      mode: 'dark'
    },
    {
      mode: 'system'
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
