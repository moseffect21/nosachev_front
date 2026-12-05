import React from 'react'
import Link from 'next/link'
import cn from 'classnames'
import s from './PartnerItem.module.scss'
import { Partner } from 'application/domain/entities/partners/Partner'
import StoredImage from 'application/presentation/components/uiComponents/StoredImage'

type Props = {
  partner: Partner
}

const PartnerItem = ({ partner }: Props) => {
  const href = partner.url?.trim()
  const content = (
    <div className={s.background}>
      <div className={s.inner}>
        <StoredImage
          src={partner.photo || ''}
          alt={partner.name}
          width={600}
          height={300}
          className={s.image}
        />
      </div>
    </div>
  )

  if (!href) {
    return <div className={s.container}>{content}</div>
  }

  return (
    <Link className={cn(s.container, s.link)} href={href}>
      {content}
    </Link>
  )
}

export default PartnerItem
