import { Partners } from 'application/domain/entities/partners/Partner'
import apiClient from '../apiClient'

export const fetchPartnersRequest = async (): Promise<Partners> => {
  const { data } = await apiClient.get('/api/v1/partners', {
    params: { project: 'nosachev' },
  })
  return data
}
