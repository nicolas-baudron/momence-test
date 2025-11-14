import { Outlet, type RouteObject } from 'react-router'

import Page from 'components/Page'
import { ROUTES } from 'const/router'
import Dashboard from 'pages/Dashboard'
import Features from 'pages/Features'

export const AppRoutes: RouteObject[] = [
  {
    path: ROUTES.root,
    element: (
      <Page>
        <Outlet />
      </Page>
    ),
    children: [
      {
        path: ROUTES.root,
        element: <Dashboard />
      },
      {
        path: ROUTES.features,
        element: <Features />
      }
    ]
  }
]
