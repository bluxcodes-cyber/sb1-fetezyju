import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Cliente mock para desenvolvimento quando Supabase não está configurado
const createMockClient = () => ({
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    signInWithPassword: () => Promise.reject(new Error('Supabase não configurado')),
    signUp: () => Promise.reject(new Error('Supabase não configurado')),
    signOut: () => Promise.resolve({ error: null }),
    onAuthStateChange: () => ({ 
      data: { 
        subscription: { 
          unsubscribe: () => {} 
        } 
      } 
    }),
  },
  from: () => ({
    select: () => ({ 
      eq: () => ({ 
        single: () => Promise.resolve({ 
          data: null, 
          error: new Error('Supabase não configurado') 
        }) 
      }) 
    }),
    insert: () => Promise.resolve({ 
      data: null, 
      error: new Error('Supabase não configurado') 
    }),
    update: () => ({ 
      eq: () => Promise.resolve({ 
        data: null, 
        error: new Error('Supabase não configurado') 
      }) 
    }),
    delete: () => ({ 
      eq: () => Promise.resolve({ 
        data: null, 
        error: new Error('Supabase não configurado') 
      }) 
    }),
  }),
  rpc: () => Promise.resolve({ 
    data: null, 
    error: new Error('Supabase não configurado') 
  }),
});

let supabase: any;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Variáveis de ambiente do Supabase não encontradas - usando cliente mock');
  supabase = createMockClient();
} else {
  try {
    supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  } catch (error) {
    console.error('Erro ao criar cliente Supabase:', error);
    supabase = createMockClient();
  }
}

export { supabase };