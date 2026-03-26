import { createClient } from '@supabase/supabase-js'

// AHORA RELLENAMOS ESTO
const supabaseUrl = 'https://tszqxgfokyrggaemutap.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRzenF4Z2Zva3lyZ2dhZW11dGFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4NDAyODUsImV4cCI6MjA4NDQxNjI4NX0.Wc3iZGdLWRYhRr8xj3HFbatGex3oLIkiTuADTk7EoO4'

export const supabase = createClient(supabaseUrl, supabaseKey)