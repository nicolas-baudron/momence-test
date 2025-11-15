import type { ExchangeRate, ExchangeRateData } from 'models/ExchangeRate'

export function toExchangeRate(text: string): ExchangeRateData {
  const lines = text
    .trim()
    .split('\n')
    .filter(line => line.trim())

  if (lines.length < 2) {
    throw new Error('Invalid CNB daily.txt format: insufficient lines')
  }

  const firstLine = lines[0].trim()
  const date = firstLine.split('#')[0].trim()
  const dataLines = lines.slice(2)

  const rates: ExchangeRate[] = dataLines.map(line => {
    const parts = line.split('|').map(part => part.trim())

    if (parts.length < 5) {
      throw new Error(`Invalid data line format: ${line}`)
    }

    const amount = parseInt(parts[2], 10)
    const rateValue = parseFloat(parts[4])

    if (Number.isNaN(amount) || amount <= 0) {
      throw new Error(`Invalid amount in data line: ${line}`)
    }

    if (Number.isNaN(rateValue) || rateValue < 0) {
      throw new Error(`Invalid rate value in data line: ${line}`)
    }

    const rate = rateValue / amount

    return {
      country: parts[0],
      currency: parts[1],
      code: parts[3],
      rate: rate
    }
  })

  return {
    date,
    rates
  }
}
