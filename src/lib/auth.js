/**
 * Mock auth API – replace with real backend (e.g. fetch('/api/login')) later.
 * Simulates delay and uses localStorage for persistence.
 */

const STORAGE_KEY = 'react_dev_user';
const MOCK_DELAY_MS = 600;

function delay(ms = MOCK_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export async function login(email, password) {
  await delay();
  // Mock: accept any email + password "password"
  if (password !== 'password') {
    throw new Error('Invalid email or password');
  }
  const user = { id: crypto.randomUUID(), email, name: email.split('@')[0] };
  setStoredUser(user);
  return user;
}

export async function register(email, password, name) {
  await delay();
  if (!email || !password || !name?.trim()) {
    throw new Error('Email, password and name are required');
  }
  const user = { id: crypto.randomUUID(), email, name: name.trim() };
  setStoredUser(user);
  return user;
}

export function logout() {
  setStoredUser(null);
}
