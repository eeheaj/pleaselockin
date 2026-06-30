import {
  createUser,
  findUserByUniqueId,
  getSessionUserId,
  getUserById,
  setSessionUserId
} from "./storage.js";

const MIN_PASSWORD_LENGTH = 6;

export function normalizeUniqueId(uniqueId) {
  return uniqueId.trim().toLowerCase();
}

function ensureCrypto() {
  if (!window.crypto?.subtle || !window.crypto?.getRandomValues) {
    throw new Error("Secure browser crypto is required to protect passwords.");
  }
}

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

function createSalt() {
  ensureCrypto();
  const saltBytes = new Uint8Array(16);
  window.crypto.getRandomValues(saltBytes);
  return toBase64(saltBytes);
}

async function hashPassword(password, salt) {
  ensureCrypto();
  const encoder = new TextEncoder();
  const payload = encoder.encode(`${salt}:${password}`);
  const digest = await window.crypto.subtle.digest("SHA-256", payload);
  return toBase64(digest);
}

export function getSessionUser() {
  const userId = getSessionUserId();
  return userId ? getUserById(userId) : null;
}

export async function signupUser({ uniqueId, password, confirmPassword }) {
  const normalizedId = normalizeUniqueId(uniqueId);

  if (!normalizedId) {
    throw new Error("Choose a unique ID.");
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  if (password !== confirmPassword) {
    throw new Error("Passwords do not match.");
  }

  if (findUserByUniqueId(normalizedId)) {
    throw new Error("That unique ID is already taken.");
  }

  const salt = createSalt();
  const passwordHash = await hashPassword(password, salt);
  const user = createUser({
    unique_login_id: normalizedId,
    password_hash: passwordHash,
    password_salt: salt
  });
  setSessionUserId(user.id);
  return user;
}

export async function loginUser({ uniqueId, password }) {
  const normalizedId = normalizeUniqueId(uniqueId);
  const user = findUserByUniqueId(normalizedId);

  if (!user) {
    throw new Error("Unique ID or password is incorrect.");
  }

  const passwordHash = await hashPassword(password, user.password_salt);
  if (passwordHash !== user.password_hash) {
    throw new Error("Unique ID or password is incorrect.");
  }

  setSessionUserId(user.id);
  return user;
}

export { clearSession } from "./storage.js";

