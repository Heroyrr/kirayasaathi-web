export type Property = {
  id: number
  name: string
  address: string | null
  type: 'BED' | 'NON_BED'
  pincode: string | null
  state: string | null
  city: string | null
  locality: string | null
  landmark: string | null
  lat: number | null
  lng: number | null
  unit_types: string[]
  amenities: string[]
  photo_keys: string[]
  min_rent: number
  security_deposit: number | null
  live_at: string | null
  vacant: number
  listed_by: string
  partner: { name: string; slug: string; logo_key: string | null } | null
  is_featured: boolean
}

export type ListingsArgs = {
  search?: string
  city?: string
  localities?: string[]
  pincode?: string
  type?: 'BED' | 'NON_BED'
  unit_type?: string
  min_rent?: number
  max_rent?: number
  amenities?: string[]
  limit?: number
  offset?: number
}

export type ListingsResponse = { total: number; items: Property[] }
export type LocalityRow = { city: string; locality: string; count: number }

export type EnquiryArgs = { property_id: number; name: string; phone: string; message?: string }

export type Filters = {
  search: string
  min: number
  max: number
  unit: string
  amenities: string[]
}
