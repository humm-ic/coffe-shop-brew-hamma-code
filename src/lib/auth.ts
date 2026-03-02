import { cookies } from 'next/headers';
import { supabase } from './supabase';

export const getAuthSession = async () => {
  const cookieStore = cookies();
  const token = cookieStore.get('sb-access-token')?.value;

  if (!token) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);

  if (error || !user) {
    return null;
  }

  return user;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw error;
  }
};
