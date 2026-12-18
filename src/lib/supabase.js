import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jbyhlccvacxtapxissvf.supabase.co'
const supabasePublishableKey = 'sb_publishable_mNalazJaJafx3Z60563ANg_WXkZeVg3'

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
)