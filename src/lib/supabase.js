import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://epxxaeccckrgpzwgmcnj.supabase.co'
const supabasePublishableKey = 'sb_publishable_g2TEoWNAwk1U9j6nTbeRVw_oS2F_499'

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
)