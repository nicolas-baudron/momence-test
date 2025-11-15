export interface ExchangeRate {
  country: string
  currency: string
  code: string
  rate: number
}

export interface ExchangeRateData {
  date: string
  rates: ExchangeRate[]
}
