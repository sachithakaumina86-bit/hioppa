import { CustomerProfile, SavedAddress } from '../types/ecommerce';

const AUTH_SESSION_KEY = 'hioppa_customer_session_v1';
const USERS_STORE_KEY = 'hioppa_customer_accounts_v1';

interface StoredAccount {
  profile: CustomerProfile;
  passwordHashNote: string; // Frontend demo storage only — replace with Firebase Auth / OAuth / Backend JWT
}

function loadStoredAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(USERS_STORE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredAccounts(accounts: StoredAccount[]): void {
  try {
    localStorage.setItem(USERS_STORE_KEY, JSON.stringify(accounts));
  } catch {
    // ignore
  }
}

export const authService = {
  getCurrentCustomer(): CustomerProfile | null {
    try {
      const raw = localStorage.getItem(AUTH_SESSION_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as CustomerProfile;
    } catch {
      return null;
    }
  },

  signIn(email: string, password: string): { ok: boolean; customer?: CustomerProfile; error?: string } {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, error: 'Please enter both email and password.' };
    }
    const accounts = loadStoredAccounts();
    const matched = accounts.find((a) => a.profile.email.toLowerCase() === cleanEmail);
    if (!matched || matched.passwordHashNote !== password) {
      return { ok: false, error: 'No matching account found or incorrect password.' };
    }
    try {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(matched.profile));
    } catch {
      // ignore
    }
    return { ok: true, customer: matched.profile };
  },

  register(input: {
    fullName: string;
    email: string;
    mobile: string;
    password: string;
  }): { ok: boolean; customer?: CustomerProfile; error?: string } {
    const cleanEmail = input.email.trim().toLowerCase();
    if (!input.fullName.trim() || !cleanEmail || !input.mobile.trim() || input.password.length < 6) {
      return {
        ok: false,
        error: 'Please complete all fields and use a password of at least 6 characters.',
      };
    }

    const accounts = loadStoredAccounts();
    if (accounts.some((a) => a.profile.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const profile: CustomerProfile = {
      id: `cust_${Date.now()}`,
      fullName: input.fullName.trim(),
      email: cleanEmail,
      mobile: input.mobile.trim(),
      addresses: [],
      createdAt: new Date().toISOString(),
      isDemoUser: true,
    };

    accounts.push({ profile, passwordHashNote: input.password });
    saveStoredAccounts(accounts);
    try {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
    return { ok: true, customer: profile };
  },

  requestPasswordReset(email: string): { ok: boolean; message: string } {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    return {
      ok: true,
      message: `Demo preview mode: password reset instructions would be dispatched to ${cleanEmail} once the authentication backend is connected.`,
    };
  },

  updateProfile(updated: CustomerProfile): CustomerProfile {
    const accounts = loadStoredAccounts();
    const idx = accounts.findIndex((a) => a.profile.id === updated.id);
    if (idx >= 0) {
      accounts[idx] = { ...accounts[idx], profile: updated };
      saveStoredAccounts(accounts);
    }
    try {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    return updated;
  },

  addAddress(customer: CustomerProfile, address: Omit<SavedAddress, 'id'>): CustomerProfile {
    const newAddr: SavedAddress = {
      ...address,
      id: `addr_${Date.now()}`,
    };
    const nextAddresses = newAddr.isDefault
      ? customer.addresses.map((a) => ({ ...a, isDefault: false })).concat(newAddr)
      : customer.addresses.concat(newAddr);
    return this.updateProfile({ ...customer, addresses: nextAddresses });
  },

  removeAddress(customer: CustomerProfile, addressId: string): CustomerProfile {
    return this.updateProfile({
      ...customer,
      addresses: customer.addresses.filter((a) => a.id !== addressId),
    });
  },

  signOut(): void {
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  },
};
