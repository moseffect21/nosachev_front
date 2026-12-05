import React from 'react'
import Head from 'next/head'
import generateImageUrl from 'application/domain/utils/generateImageUrl'

const MetaAppContent = () => {
  return (
    <>
      <Head>
        <link rel="icon" type="image/png" sizes="32x32" href="/favicons/favicon.png" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta name="theme-color" content="black" />
      </Head>
    </>
  )
}

type MetaDataProps = {
  title: string
  desc: string
  keywords?: string
  image?: string | null
  indexable?: boolean
}

export const MetaData = ({ title, desc, image, keywords, indexable }: MetaDataProps) => {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={desc}></meta>
      <meta property="og:title" content={title}></meta>
      <meta property="og:description" content={desc}></meta>
      {indexable === false ? <meta name="robots" content="noindex"></meta> : <></>}
      {keywords ? <meta name="keywords" content={keywords}></meta> : null}
      {!!image && <meta name="og:image" content={generateImageUrl(image)} />}
    </Head>
  )
}

export const MetaErrorPage = ({ code }: { code: string }) => (
  <MetaData title={`${code} - Носачев`} desc="" />
)

export default MetaAppContent
