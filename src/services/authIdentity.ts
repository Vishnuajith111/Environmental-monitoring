/**
 * Identity helpers for username-only accounts and Gmail-only Administrator checks.
 * Passwords are never handled or stored in Firestore — Firebase Authentication
 * remains the sole credential authority.
 */
export const USERNAME_EMAIL_DOMAIN = '@users.labiconics.local';

const USERNAME_PATTERN = /^[a-zA-Z0-9._-]{3,32}$/;

export function isValidUsername(raw: string): boolean {
  return USERNAME_PATTERN.test(raw.trim());
}

export function isUsernameAccountEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return email.trim().toLowerCase().endsWith(USERNAME_EMAIL_DOMAIN);
}

export function isGmailEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return email.trim().toLowerCase().endsWith('@gmail.com');
}

export function extractUsername(email: string | null | undefined): string {
  if (!email) return '';
  const trimmed = email.trim();
  if (!isUsernameAccountEmail(trimmed)) return trimmed;
  return trimmed.slice(0, -USERNAME_EMAIL_DOMAIN.length);
}

export function toAuthEmail(identifier: string): string {
  const trimmed = identifier.trim().toLowerCase();
  if (trimmed.includes('@')) return trimmed;
  return `${trimmed}${USERNAME_EMAIL_DOMAIN}`;
}

export function formatAccountLabel(email: string | null | undefined): string {
  if (!email) return '';
  if (isUsernameAccountEmail(email)) {
    return `@${extractUsername(email)}`;
  }
  return email;
}
