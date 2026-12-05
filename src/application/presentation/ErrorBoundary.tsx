import React from 'react'
import { ErrorBoundary } from 'react-error-boundary'

function ErrorFallback() {
  return <div>error</div>
}

export const ErrorHandler = ({ children }: { children: React.ReactNode }) => {
  return <ErrorBoundary FallbackComponent={ErrorFallback}>{children}</ErrorBoundary>
}
