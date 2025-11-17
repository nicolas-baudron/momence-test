import Card, { CardContent, CardHeader } from 'components/common/layout/Card'
import { PageContent } from 'components/Page'

interface Feature {
  icon: string
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: 'pi-chart-bar',
    title: 'Exchange Rates Dashboard',
    description:
      'View the latest daily exchange rates from the Czech National Bank. Browse all available currencies in an organized table format with the ability to lock specific currencies for focused viewing.'
  },
  {
    icon: 'pi-money-bill',
    title: 'Currency Converter',
    description:
      'Convert Czech Koruna (CZK) to any supported currency using the freshest available CNB rates. Simply enter an amount and select your target currency for instant conversion calculations.'
  },
  {
    icon: 'pi-sun',
    title: 'Dark/Light Mode',
    description:
      'Toggle between dark and light themes to suit your preference. Your theme choice is automatically saved and persists across sessions for a personalized experience.'
  },
  {
    icon: 'pi-mobile',
    title: 'Responsive Design',
    description:
      'Fully optimized for desktop, tablet, and mobile devices. Enjoy a seamless experience regardless of your screen size with adaptive layouts and touch-friendly interfaces.'
  },
  {
    icon: 'pi-bolt',
    title: 'Fast & Modern',
    description:
      'Built with Vite for lightning-fast development and builds. Experience instant hot module replacement during development and optimized production builds.'
  },
  {
    icon: 'pi-sync',
    title: 'Daily CNB Data',
    description:
      'Fetches the latest published CNB rates using React Query with intelligent caching. Stay up-to-date with each day’s official exchange-rate release.'
  }
]

export default function Features() {
  return (
    <PageContent
      description='A modern, responsive currency exchange rate application that displays Czech National Bank (CNB) exchange rates and provides a powerful currency converter for converting Czech Koruna (CZK) to other currencies.'
      title='Currency Exchange Rate Application'
    >
      {/* App Description */}
      <Card>
        <CardHeader headline='About the Application' />
        <CardContent>
          <div className='flex flex-col gap-4 text-gray-700 dark:text-gray-200 sm:gap-6'>
            <p className='text-base leading-relaxed sm:text-lg'>
              This application provides a comprehensive solution for viewing and working with currency exchange rates
              from the Czech National Bank. Built with modern web technologies, it offers a fast, intuitive, and
              responsive user experience.
            </p>
            <p className='text-base leading-relaxed sm:text-lg'>
              Whether you&apos;re a traveler planning your next trip, a business professional tracking exchange rates,
              or simply curious about currency conversions, this application makes it easy to access the Czech National
              Bank&apos;s daily exchange-rate publication and perform accurate currency conversions.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className='flex flex-col gap-4 sm:gap-6'>
        <h2 className='text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl'>Features</h2>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3'>
          {features.map((feature, index) => (
            <Card className='flex flex-col' key={index}>
              <i className={`mb-3 text-4xl sm:mb-4 sm:text-5xl pi ${feature.icon}`} />
              <h3 className='mb-2 text-xl font-semibold sm:text-2xl'>{feature.title}</h3>
              <p className='flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base'>
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <Card>
        <CardHeader headline='Built With Modern Technologies' />
        <CardContent>
          <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4'>
            {[
              'React 19',
              'TypeScript',
              'Vite',
              'React Router',
              'TanStack Query',
              'PrimeReact',
              'Tailwind CSS',
              'Vitest'
            ].map((tech, index) => (
              <div
                className='rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-center text-sm font-medium dark:border-gray-500 dark:bg-gray-700 sm:px-6 sm:py-4 sm:text-base'
                key={index}
              >
                {tech}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </PageContent>
  )
}
