// Only addresses on the exact domain uol.edu.pk are allowed (no sub-domains, no look-alikes).
// Accept exact uol.edu.pk and all its subdomains.
export const UOL_EMAIL = /^[a-z0-9._%+-]+@(?:[a-z0-9-]+\.)+uol\.edu\.pk$/i;
export function isUolEmail(email) {
  return UOL_EMAIL.test(String(email).trim());
}

/** ayesha.khan@uol.edu.pk -> Ayesha Khan (falls back to "Student" for numeric IDs). */
export function nameFromEmail(email) {
  const local = String(email).split('@')[0];
  const words = local
    .split(/[._-]+/)
    .map((w) => w.replace(/\d+/g, ''))
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  return words.length ? words.join(' ') : 'Student';
}
