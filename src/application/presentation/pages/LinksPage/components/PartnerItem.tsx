import React from 'react'
import s from './PartnerItem.module.scss'
import { Partner } from 'application/domain/entities/partners/Partner'
import StoredImage from 'application/presentation/components/uiComponents/StoredImage'

type Props = {
  partner: Partner
}

const PartnerItem = ({ partner }: Props) => {
  return (
    <div className={s.container}>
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
    </div>
  )
}

export default PartnerItem
