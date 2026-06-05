import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ReviewCard from '../components/ReviewCard'

describe('ReviewCard', () => {
  it('renders the review body text', () => {
    render(
      <ReviewCard
        rating={4}
        body="Great building."
        date="2026-04-02"
        author="James"
      />
    )
    expect(screen.getByText('Great building.')).toBeInTheDocument()
  })

  it('renders the author name', () => {
    render(
      <ReviewCard rating={3} body="Average." date="2026-01-01" author="Alex" />
    )
    expect(screen.getByText(/Alex/)).toBeInTheDocument()
  })

  it('renders the correct number of filled stars', () => {
    render(
      <ReviewCard rating={3} body="OK" date="2026-01-01" author="A" />
    )
    const filledStars = screen.getAllByText('★')
    expect(filledStars.length).toBe(3)
  })

  it('renders 5 stars total', () => {
    render(
      <ReviewCard rating={4} body="Good" date="2026-01-01" author="B" />
    )
    const filled = screen.getAllByText('★')
    const empty  = screen.getAllByText('☆')
    expect(filled.length + empty.length).toBe(5)
  })

  it('renders the review date', () => {
    render(
      <ReviewCard rating={5} body="Perfect." date="2026-05-10" author="C" />
    )
    expect(screen.getByText('2026-05-10')).toBeInTheDocument()
  })
})
