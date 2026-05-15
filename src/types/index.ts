// ─── Product Types ────────────────────────────────────────────────────────────
export type ProductCategory = 'segar' | 'beku' | 'olahan' | 'fillet'
export type ProductAvailability = 'available' | 'seasonal' | 'unavailable'

export interface Product {
  id:             number
  slug:           string
  name_id:        string
  name_en:        string
  category:       ProductCategory
  description_id: string | null
  description_en: string | null
  image_url:      string | null
  min_order_kg:   number
  price_range:    string | null
  availability:   ProductAvailability
  is_featured:    boolean
  is_active:      boolean
  created_at:     string
  updated_at:     string
}

// ─── Inquiry Types ────────────────────────────────────────────────────────────
export type InquiryType   = 'domestic' | 'export' | 'partnership'
export type InquiryStatus = 'new' | 'in_review' | 'replied' | 'closed'

export interface Inquiry {
  id:                   number
  company_name:         string
  contact_name:         string
  email:                string
  phone:                string
  country:              string
  inquiry_type:         InquiryType
  products_interested:  string | null
  quantity_kg:          number | null
  message:              string
  status:               InquiryStatus
  created_at:           string
}

export interface InquiryFormData {
  company_name:        string
  contact_name:        string
  email:               string
  phone:               string
  country:             string
  inquiry_type:        InquiryType
  products_interested: string[]
  quantity_kg?:        number
  message:             string
}

// ─── Contact Types ────────────────────────────────────────────────────────────
export interface ContactFormData {
  name:    string
  email:   string
  phone?:  string
  subject: string
  message: string
}

// ─── Distribution Types ───────────────────────────────────────────────────────
export type AreaType = 'domestic' | 'export'

export interface DistributionArea {
  id:        number
  city_name: string
  region:    string
  country:   string
  area_type: AreaType
}

// ─── Certification Types ──────────────────────────────────────────────────────
export interface Certification {
  id:           number
  name:         string
  issuer:       string | null
  issued_year:  number | null
  expires_year: number | null
  cert_number:  string | null
  image_url:    string | null
}

// ─── API Response Types ───────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean
  data?:   T
  error?:  string
  message?: string
}

// ─── Navigation Types ─────────────────────────────────────────────────────────
export interface NavLink {
  href:     string
  label_id: string
  label_en: string
}

// ─── Lang Types ───────────────────────────────────────────────────────────────
export type Lang = 'id' | 'en'
