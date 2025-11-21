// lib/auth.ts
// -----------------------------------------------------
// All Supabase authentication logic lives here.
// Clean, reusable functions for:
// - email signup
// - email login
// - reset password
// - check onboarding status
// - Google login
// - Apple login (later)
// -----------------------------------------------------

import { supabase } from "./supabase";

// Email signup -----------------------------------------------------
export async function signUpWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  return { data, error };
}

// Email login ------------------------------------------------------
export async function loginWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  return { data, error };
}

// Password reset ---------------------------------------------------
export async function resetPasswordEmail(email: string) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email);
  return { data, error };
}

// Check onboarding status ------------------------------------------
// We check if the user has onboarding data saved.
// If not, redirect to onboarding screens.
export async function getUserMetadata() {
  const { data } = await supabase.auth.getUser();

  const meta = data.user?.user_metadata;

  return meta?.onboarding_complete === true;
}
