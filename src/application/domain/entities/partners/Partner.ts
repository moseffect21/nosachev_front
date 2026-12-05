export type Partner = {
  id: number
  description?: string | null
  name: string
  photo: string | null
  url?: string | null
  short_desc?: string | null
  show_main?: boolean
  created_at?: string
  updated_at?: string
  slug?: string
}

export type Partners = Partner[]
