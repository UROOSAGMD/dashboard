 import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hletnrgqlpgfwwbkxzyw.supabase.co';  
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhsZXRucmdxbHBnZnd3Ymt4enl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzExMTE2NzksImV4cCI6MjA4NjY4NzY3OX0.lw4msVhpY1JhJ-ZFZ1VfMGj4MYTsRM5mgvo9_luUk9k';  

export const supabase = createClient(supabaseUrl, supabaseAnonKey);