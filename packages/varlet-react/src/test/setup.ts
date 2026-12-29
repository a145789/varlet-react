import '@testing-library/jest-dom/vitest'
import type matchers from '@testing-library/jest-dom/matchers'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vite-plus/test'

declare module 'vite-plus/test' {
  interface Assertion<R, T> extends matchers.TestingLibraryMatchers<T, R> {}
  interface AsymmetricMatchersContaining extends matchers.TestingLibraryMatchers<
    unknown,
    unknown
  > {}
}

afterEach(() => {
  cleanup()
})
