export function SocialIcon({ id, size = 22 }) {
  if (id === "instagram") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17.15" cy="6.85" r="1.05" fill="currentColor" />
      </svg>
    );
  }
  if (id === "tiktok") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14.2 3h2.35c.2 1.7 1.18 3.22 2.7 4.12.7.42 1.5.68 2.35.76v2.4a7.4 7.4 0 0 1-3.55-1.12v6.02A5.82 5.82 0 0 1 12.24 21 5.82 5.82 0 0 1 6.4 15.18 5.82 5.82 0 0 1 12.24 9.36c.28 0 .56.02.83.07v2.5a3.32 3.32 0 0 0-.83-.1 3.32 3.32 0 0 0-3.32 3.35 3.32 3.32 0 0 0 3.32 3.32 3.32 3.32 0 0 0 3.32-3.32V3z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.5 7.2a3.1 3.1 0 0 0-2.18-2.2C18.4 4.5 12 4.5 12 4.5s-6.4 0-8.32.5A3.1 3.1 0 0 0 1.5 7.2 32.6 32.6 0 0 0 1 12a32.6 32.6 0 0 0 .5 4.8 3.1 3.1 0 0 0 2.18 2.2c1.92.5 8.32.5 8.32.5s6.4 0 8.32-.5a3.1 3.1 0 0 0 2.18-2.2A32.6 32.6 0 0 0 23 12a32.6 32.6 0 0 0-.5-4.8zM10.1 15.2V8.8L15.7 12l-5.6 3.2z" />
    </svg>
  );
}
