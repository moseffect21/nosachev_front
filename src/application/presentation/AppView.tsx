import { AppProps } from 'next/app'
import React from 'react'
import { ErrorHandler } from './ErrorBoundary'
import MetaAppContent from './meta/MetaContent'

const AppView = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <MetaAppContent />
      <ErrorHandler>
        <Component {...pageProps} />
      </ErrorHandler>
    </>
  )
}

export default React.memo(AppView)
