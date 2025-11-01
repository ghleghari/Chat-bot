import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://fcmkvlrtaikkxrrachdg.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZjbWt2bHJ0YWlra3hycmFjaGRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMjE4MzAsImV4cCI6MjA3NzU5NzgzMH0.wPePwghpfP0fSkEOEcHQRBR6KthU8_WVCUkXb4HaTGM";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
