import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cgxfqstbkxanlscxverq.supabase.co/'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNneGZxc3Ria3hhbmxzY3h2ZXJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MzUzNDEsImV4cCI6MjA3ODExMTM0MX0.XqJcr69LjH3H6-lANuEul6nOG6qGPvJmlYTikiZXx00'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
