import { describe, expect, it } from 'vitest'

import { toExchangeRate } from './mappings'

describe('toExchangeRate', () => {
  it('should parse valid CNB daily.txt format', () => {
    const text = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
Australia|dollar|1|AUD|15.234
Brazil|real|1|BRL|4.567`

    const result = toExchangeRate(text)

    expect(result.date).toBe('01.01.2024')
    expect(result.rates).toHaveLength(2)
    expect(result.rates[0]).toEqual({
      country: 'Australia',
      currency: 'dollar',
      amount: 1,
      code: 'AUD',
      rate: 15.234
    })
    expect(result.rates[1]).toEqual({
      country: 'Brazil',
      currency: 'real',
      amount: 1,
      code: 'BRL',
      rate: 4.567
    })
  })

  it('should handle multiple currencies', () => {
    const text = `15.03.2024 #60
Country|Currency|Amount|Code|Rate
USA|dollar|1|USD|22.500
Eurozone|euro|1|EUR|24.300
UK|pound|1|GBP|28.100`

    const result = toExchangeRate(text)

    expect(result.date).toBe('15.03.2024')
    expect(result.rates).toHaveLength(3)
    expect(result.rates[0].code).toBe('USD')
    expect(result.rates[1].code).toBe('EUR')
    expect(result.rates[2].code).toBe('GBP')
  })

  it('should parse amounts correctly', () => {
    const text = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
Japan|yen|100|JPY|15.234`

    const result = toExchangeRate(text)

    expect(result.rates[0].amount).toBe(100)
    expect(result.rates[0].rate).toBe(15.234)
  })

  it('should handle whitespace in input', () => {
    const text = `  01.01.2024 #1  
Country|Currency|Amount|Code|Rate
  Australia  |  dollar  |  1  |  AUD  |  15.234  `

    const result = toExchangeRate(text)

    expect(result.date).toBe('01.01.2024')
    expect(result.rates[0]).toEqual({
      country: 'Australia',
      currency: 'dollar',
      amount: 1,
      code: 'AUD',
      rate: 15.234
    })
  })

  it('should throw error for insufficient lines', () => {
    const text = `01.01.2024 #1`

    expect(() => toExchangeRate(text)).toThrow('Invalid CNB daily.txt format: insufficient lines')
  })

  it('should throw error for invalid data line format', () => {
    const text = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
Australia|dollar|1|AUD`

    expect(() => toExchangeRate(text)).toThrow('Invalid data line format')
  })

  it('should handle empty data lines', () => {
    const text = `01.01.2024 #1
Country|Currency|Amount|Code|Rate
Australia|dollar|1|AUD|15.234`

    const result = toExchangeRate(text)

    expect(result.rates).toHaveLength(1)
    expect(result.rates[0].code).toBe('AUD')
  })

  it('should parse date correctly when it contains hash', () => {
    const text = `01.01.2024 #123
Country|Currency|Amount|Code|Rate
Australia|dollar|1|AUD|15.234`

    const result = toExchangeRate(text)

    expect(result.date).toBe('01.01.2024')
  })
})
