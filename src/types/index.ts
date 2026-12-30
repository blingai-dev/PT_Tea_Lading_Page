export interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image: string | null
  published: boolean
  published_at: string | null
  created_at: string
  updated_at: string
  meta_title: string | null
  meta_description: string | null
  meta_keywords: string | null
}

export interface CTAConfig {
  id: string
  primary_text: string
  primary_url: string
  secondary_text: string | null
  secondary_url: string | null
  updated_at: string
}

export interface SiteConfig {
  id: string
  phone: string
  zalo_url: string
  facebook_url: string
  google_analytics_id: string | null
  updated_at: string
}
