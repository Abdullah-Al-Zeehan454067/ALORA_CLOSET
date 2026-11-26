'use client';

const ADMIN_CREDENTIALS_KEY = 'alora_admin_credentials_v1';
const ADMIN_SESSION_KEY = 'alora_admin_active_session_v1';
const PENDING_OTP_KEY = 'alora_pending_admin_otp_v1';

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: 'Super Administrator' | 'Catalog Editor';
};

export type AdminSession = {
  token: string;
  user: AdminUser;
  authenticatedAt: string;
  expiresAt: number;
};

type PendingOtp = {
  email: string;
  otp: string;
  expiresAt: number;
  attempts: number;
};

// Default master credentials for Alora Closet Studio
const DEFAULT_ADMIN = {
  email: 'admin@aloracloset.com',
  username: 'admin',
  password: 'alorapremium2026',
  name: 'Alora Master Admin',
};

// Retrieve stored or default admin credentials
export function getAdminCredentials() {
  if (typeof window === 'undefined') return DEFAULT_ADMIN;
  try {
    const raw = localStorage.getItem(ADMIN_CREDENTIALS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Could not read admin credentials', e);
  }
  return DEFAULT_ADMIN;
}

// Update admin credentials
export function updateAdminCredentials(newEmail: string, newPassword?: string, newName?: string) {
  const current = getAdminCredentials();
  const updated = {
    ...current,
    email: newEmail.trim().toLowerCase(),
    password: newPassword && newPassword.trim().length >= 6 ? newPassword.trim() : current.password,
    name: newName || current.name,
  };
  if (typeof window !== 'undefined') {
    localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(updated));
  }
  return updated;
}

// Step 1: Validate ID & Password, then generate & "dispatch" Email OTP
export async function initiateAdminLogin(
  idOrEmail: string,
  passwordInput: string
): Promise<{ success: boolean; email?: string; devOtp?: string; error?: string }> {
  const creds = getAdminCredentials();
  const normalizedInput = idOrEmail.trim().toLowerCase();

  const isMatch =
    (normalizedInput === creds.email.toLowerCase() || normalizedInput === creds.username.toLowerCase()) &&
    passwordInput === creds.password;

  if (!isMatch) {
    return {
      success: false,
      error: 'Invalid Administrator ID or Password. Please check your credentials.',
    };
  }

  // Generate secure 6-digit random OTP
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes validity

  const pending: PendingOtp = {
    email: creds.email,
    otp: otpCode,
    expiresAt,
    attempts: 0,
  };

  if (typeof window !== 'undefined') {
    sessionStorage.setItem(PENDING_OTP_KEY, JSON.stringify(pending));
  }

  console.log(`[ALORA SECURITY SERVICE] Email OTP dispatched to ${creds.email}: ${otpCode}`);

  return {
    success: true,
    email: creds.email,
    devOtp: otpCode, // Provided for on-screen notification in local/dev environment
  };
}

// Step 2: Verify the 6-digit OTP code sent to Email
export async function verifyAdminOtp(
  enteredOtp: string
): Promise<{ success: boolean; session?: AdminSession; error?: string }> {
  if (typeof window === 'undefined') {
    return { success: false, error: 'Cannot verify on server.' };
  }

  const rawPending = sessionStorage.getItem(PENDING_OTP_KEY);
  if (!rawPending) {
    return {
      success: false,
      error: 'No active OTP verification in progress. Please enter your ID and password first.',
    };
  }

  let pending: PendingOtp;
  try {
    pending = JSON.parse(rawPending);
  } catch {
    return { success: false, error: 'Malformed verification state. Please sign in again.' };
  }

  if (Date.now() > pending.expiresAt) {
    sessionStorage.removeItem(PENDING_OTP_KEY);
    return {
      success: false,
      error: 'Security OTP has expired. Please request a new code.',
    };
  }

  if (pending.attempts >= 5) {
    sessionStorage.removeItem(PENDING_OTP_KEY);
    return {
      success: false,
      error: 'Too many incorrect attempts. Please sign in again.',
    };
  }

  const cleanEntered = enteredOtp.trim().replace(/\s+/g, '');
  if (cleanEntered !== pending.otp) {
    pending.attempts += 1;
    sessionStorage.setItem(PENDING_OTP_KEY, JSON.stringify(pending));
    const left = 5 - pending.attempts;
    return {
      success: false,
      error: `Invalid OTP code. ${left} attempts remaining.`,
    };
  }

  // OTP Verified! Create authenticated session
  const creds = getAdminCredentials();
  const session: AdminSession = {
    token: 'alr_sess_' + Math.random().toString(36).substring(2) + '_' + Date.now(),
    user: {
      id: 'admin-01',
      email: creds.email,
      name: creds.name,
      role: 'Super Administrator',
    },
    authenticatedAt: new Date().toISOString(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };

  sessionStorage.removeItem(PENDING_OTP_KEY);
  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));

  return {
    success: true,
    session,
  };
}

// Resend OTP to email
export async function resendAdminOtp(): Promise<{ success: boolean; devOtp?: string; error?: string }> {
  if (typeof window === 'undefined') return { success: false, error: 'Window not defined' };

  const rawPending = sessionStorage.getItem(PENDING_OTP_KEY);
  let email = getAdminCredentials().email;
  if (rawPending) {
    try {
      email = JSON.parse(rawPending).email;
    } catch {}
  }

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 10 * 60 * 1000;

  const pending: PendingOtp = {
    email,
    otp: otpCode,
    expiresAt,
    attempts: 0,
  };

  sessionStorage.setItem(PENDING_OTP_KEY, JSON.stringify(pending));
  console.log(`[ALORA SECURITY SERVICE] Resent OTP to ${email}: ${otpCode}`);

  return {
    success: true,
    devOtp: otpCode,
  };
}

// Check if currently authenticated
export function getActiveAdminSession(): AdminSession | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const session: AdminSession = JSON.parse(raw);
    if (Date.now() > session.expiresAt) {
      localStorage.removeItem(ADMIN_SESSION_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

// Sign out admin
export function logoutAdmin() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    sessionStorage.removeItem(PENDING_OTP_KEY);
  }
}
