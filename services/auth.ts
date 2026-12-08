import { supabase } from "../src/lib/supabaseClient";
import { RegisterError, type RegisterPayload, type RegisterResponse, type ResetPassowrdPayload, type UpdateNameEmailPayload } from "../src/types/auth.type";
import type { CurrentUserResult } from "../src/types/user.type";
import { validateEmail, validatePayload, validateResetPayload } from "./validate.service"


const API_BASE_URL = import.meta.env.VITE_BACKEND_URL


export async function authFetch<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session?.access_token) {
    throw new Error('Not authenticated. Please log in again.');
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${session.access_token}`,
    },
  });

  if (res.status === 401) {
    await supabase.auth.signOut();
    window.location.href = '/auth/login';
    throw new Error('Session expired. Please log in again.');
  }

  const text = await res.text();
  const data = text ? JSON.parse(text) : undefined;

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error('Something went wrong. Please try again later.');
    }
    throw new Error(data?.message ?? res.statusText);
  }

  return data as T;
}

/**
 * Fetch for public endpoints — no session required. Attaches the token when a
 * session exists, so the backend can still identify logged-in callers.
 */
export async function publicFetch<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const { data: { session } } = await supabase.auth.getSession();

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : undefined;

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error('Something went wrong. Please try again later.');
    }
    throw new Error(data?.message ?? res.statusText);
  }

  return data as T;
}

export async function getCurrentUser(): Promise<CurrentUserResult> {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    return {
      data: null,
      error: error ?? new Error("User not found"),
    };
  }

  const user = data.user;

  // Role comes from the backend (users table) — user_metadata is editable by
  // the client itself and must never drive role-based behaviour.
  let role = 'user';
  try {
    const me = await authFetch<{ role?: string }>('/users/me');
    role = me.role ?? role;
  } catch {
    // Least privilege when the profile can't be confirmed.
  }

  return {
    data: {
      id: user.id,
      name: user.user_metadata?.first_name ?? "NA",
      email: user.email ?? "NA",
      role,
    },
    error: null,
  };
}


export async function requestLogin(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return data;
}

async function registerUser(email: string, name: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  if (error) throw new Error(error.message);
  return data;
}

export async function handleRegisterUser(payload: RegisterPayload): Promise<RegisterResponse> {
  const validatedPayload = validatePayload(payload);

  const data = await registerUser(
    validatedPayload.email,
    validatedPayload.name,
    validatedPayload.password,
  );

  if (data.user && data.user.identities?.length === 0) {
    throw new RegisterError('This email is already registered. Try logging in instead.');
  }

  if (data.user && !data.session) {
    return {
      success: true,
      message: 'Check your email to confirm your account.',
    };
  }

  return {
    success: true,
    message: 'Registration successful!',
  };
}

export async function handleResetUserPassword(payload: ResetPassowrdPayload) {
  const validatedPayload = validateResetPayload(payload);

  const { error } = await supabase.auth.updateUser({
    password: validatedPayload.newPassword,
  });

  if (error) throw new Error(error.message);

  return {
    success: true,
    message: 'Password updated successfully!',
  };
}

export async function handleUpdateUserNameAndEmail(payload:UpdateNameEmailPayload) {
  if(!validateEmail(payload.email)){
    throw new RegisterError('Please enter a valid email address.');
  }

  const { error } = await supabase.auth.updateUser({
    email: payload.email,
    data: { first_name: payload.firstName, last_name: payload.lastName },
  });

  if (error) throw new Error(error.message);

  return {
    success: true,
    message: 'User updated successfully!',
  };
}

export async function handleRequestResetPassword(email: string): Promise<RegisterResponse> {
   if (!validateEmail(email)) {
      throw new RegisterError('Please enter a valid email address.');
    }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  });
  
  if (error) throw new Error(error.message);
  
  return {
    success: true,
    message: 'Email sent successful!',
  };
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function inviteUser(email: string, role: 'admin' | 'viewer' | 'user'): Promise<RegisterResponse> {
  if (!validateEmail(email)) {
    throw new RegisterError('Please enter a valid email address.');
  }

  return authFetch<RegisterResponse>('/users/invite', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, role }),
  });
}

export async function deleteMember(memberId: string): Promise<RegisterResponse> {
  return authFetch<RegisterResponse>(`/users/${memberId}`, {
    method: 'DELETE',
  });
}


export async function requestMagicLink(email: string) {
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback`,
    },
  });
  if (error) throw new Error(error.message);
}



//PLACE_HOLDER_SOCIAL_FRONTEND_SERVICE_METHOD