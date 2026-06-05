import { describe, it, expect } from 'vitest'
import { validate } from '../pages/Login'

describe('validate', () => {
  it('returns an email error when @ is missing', () => {
    const errors = validate('notanemail', 'password123')
    expect(errors.email).toBeDefined()
  })

  it('returns no email error for a valid email', () => {
    const errors = validate('test@dal.ca', 'password123')
    expect(errors.email).toBeUndefined()
  })

  it('returns a password error when password is shorter than 6 characters', () => {
    const errors = validate('test@dal.ca', 'abc')
    expect(errors.password).toBeDefined()
  })

  it('returns no password error when password is 6 or more characters', () => {
    const errors = validate('test@dal.ca', 'password123')
    expect(errors.password).toBeUndefined()
  })

  it('returns no errors for valid email and password', () => {
    const errors = validate('test@dal.ca', 'password123')
    expect(Object.keys(errors).length).toBe(0)
  })

  it('returns both errors for empty inputs', () => {
    const errors = validate('', '')
    expect(errors.email).toBeDefined()
    expect(errors.password).toBeDefined()
  })
})
