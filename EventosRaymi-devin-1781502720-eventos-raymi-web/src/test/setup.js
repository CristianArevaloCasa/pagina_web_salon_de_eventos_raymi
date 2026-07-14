import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom does not implement scrollTo; Layout calls it on route changes.
window.scrollTo = vi.fn()

afterEach(() => {
  cleanup()
})
