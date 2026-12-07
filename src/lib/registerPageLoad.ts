import { createClient } from "@supabase/supabase-js"

export async function registerPageLoadCount() {
  const configuredUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()

  if (!configuredUrl || !publishableKey) {
    throw new Error(
      "Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY environment variable."
    )
  }

  const supabaseUrl = configuredUrl
    .replace(/\/rest\/v1\/?$/, "")
    .replace(/\/+$/, "")
  const supabase = createClient(supabaseUrl, publishableKey)
  const { data, error } = await supabase.rpc("register_site_load")

  if (error) throw error
  if (typeof data !== "string" || !/^\d+$/.test(data)) {
    throw new Error("Ticket counter returned an invalid number.")
  }

  return data
}
