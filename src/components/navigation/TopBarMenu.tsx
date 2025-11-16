import { NavLink } from 'react-router'

import LogoIcon from 'assets/svg/logo.svg?react'
import SymbolIcon from 'assets/svg/symbol.svg?react'
import { ModeToggle } from 'components/common/mode-toggle'
import { ROUTES } from 'const/router'
import { Menubar } from 'primereact/menubar'
import type { MenuItem } from 'primereact/menuitem'
import { classNames } from 'primereact/utils'

export default function TopBarMenu() {
  const items: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      target: ROUTES.root,
      template: MenuItemTemplate
    },
    {
      label: 'Features',
      icon: 'pi pi-star',
      target: ROUTES.features,
      template: MenuItemTemplate
    }
  ]

  return (
    <div className='w-full flex items-center'>
      <Menubar
        className='w-full px-8 py-4'
        end={<End />}
        model={items}
        pt={{ menu: { className: 'flex-1 justify-center gap-2' }, button: { className: 'ml-4' } }}
        start={<Start />}
      />
    </div>
  )
}
function MenuItemTemplate(item: MenuItem) {
  return (
    <NavLink
      className={({ isActive }) =>
        classNames('p-menuitem-link cursor-pointer rounded-md', { 'is-active cursor-none': isActive })
      }
      to={item.target ?? ROUTES.root}
    >
      <span className={`p-menuitem-icon ${item.icon}`} />
      <span className='p-menuitem-text cursor-pointer'>{item.label} </span>
    </NavLink>
  )
}

function Start() {
  return (
    <NavLink to={ROUTES.root}>
      <div className='flex items-center gap-2 cursor-pointer'>
        <SymbolIcon className='h-6 w-6' />
        <LogoIcon className='h-6 w-auto sm:h-4 text-black dark:text-white' />
      </div>
    </NavLink>
  )
}

function End() {
  return (
    <div className='flex items-center gap-2'>
      <ModeToggle />
    </div>
  )
}
