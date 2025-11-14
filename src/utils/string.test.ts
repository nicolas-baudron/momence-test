import { describe, expect, it } from 'vitest'

import { capitalizeText } from './string'

describe('capitalizeText', () => {
  it('should capitalize the first letter of a lowercase string', () => {
    expect(capitalizeText('hello')).toBe('Hello')
  })

  it('should keep the first letter capitalized if already uppercase', () => {
    expect(capitalizeText('Hello')).toBe('Hello')
  })

  it('should handle empty string', () => {
    expect(capitalizeText('')).toBe('')
  })

  it('should handle single character', () => {
    expect(capitalizeText('a')).toBe('A')
    expect(capitalizeText('A')).toBe('A')
  })

  it('should handle strings with numbers', () => {
    expect(capitalizeText('hello123')).toBe('Hello123')
  })

  it('should handle strings with special characters', () => {
    expect(capitalizeText('hello-world')).toBe('Hello-world')
  })

  it('should handle already capitalized strings', () => {
    expect(capitalizeText('WORLD')).toBe('WORLD')
  })
})
