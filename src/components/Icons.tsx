import type { SVGProps } from 'react';

export function AirbnbIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3.2c-1.45 0-2.55 1.15-3.45 3.1L5.05 14c-.95 2.05-.7 4.25.85 5.45 1.4 1.05 3.55.9 5.2-.6.35-.32.65-.68.9-1.06.25.38.55.74.9 1.06 1.65 1.5 3.8 1.65 5.2.6 1.55-1.2 1.8-3.4.85-5.45L15.45 6.3C14.55 4.35 13.45 3.2 12 3.2Z" />
      <path d="M12 11.2a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2Z" />
    </svg>
  );
}

export function BookingIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8.5 7.5h3.6c1.55 0 2.55.85 2.55 2.15 0 .95-.55 1.65-1.4 1.95 1.05.25 1.75 1.05 1.75 2.2 0 1.55-1.15 2.45-2.9 2.45H8.5V7.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path d="M8.5 11.6h3.3" stroke="currentColor" strokeWidth="1.65" />
      <circle cx="17.2" cy="15.8" r="1.25" fill="#FACC15" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

export function PixIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M7.6 7.6 10.9 11a1.55 1.55 0 0 0 2.2 0l3.3-3.4" />
      <path d="M16.4 16.4 13.1 13a1.55 1.55 0 0 0-2.2 0l-3.3 3.4" />
      <path d="m11.1 3.5-7.6 7.6a1.3 1.3 0 0 0 0 1.8l7.6 7.6a1.3 1.3 0 0 0 1.8 0l7.6-7.6a1.3 1.3 0 0 0 0-1.8l-7.6-7.6a1.3 1.3 0 0 0-1.8 0Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3a9 9 0 0 0-7.79 13.5L3 21l4.65-1.18A9 9 0 1 0 12 3Z" />
      <path d="M9.3 8.8c.2-.45.45-.45.7-.45h.55c.18 0 .42.06.56.4.18.42.6 1.45.65 1.55.05.1.08.24 0 .38-.08.15-.15.24-.28.38-.14.15-.28.32-.4.44-.14.14-.28.28-.12.56.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.18 1.34.28.14.44.12.6-.06.16-.18.68-.8.86-1.08.18-.28.36-.24.6-.14.24.1 1.55.73 1.82.86.26.14.44.2.5.32.06.12.06.68-.18 1.34-.24.66-1.4 1.26-1.94 1.32-.5.06-1.12.1-1.82-.12-.44-.14-.98-.32-1.68-.62-2.96-1.28-4.88-4.24-5.04-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.04-2.46Z" />
    </svg>
  );
}

export function GoogleIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M20.4 12.2c0-.65-.06-1.28-.17-1.88H12v3.68h4.72a4.04 4.04 0 0 1-1.75 2.65v2.2h2.83c1.66-1.53 2.6-3.78 2.6-6.65Z" />
      <path d="M12 20.8c2.36 0 4.35-.78 5.8-2.12l-2.83-2.2c-.78.52-1.78.84-2.97.84-2.28 0-4.21-1.54-4.9-3.61H4.18v2.27A8.78 8.78 0 0 0 12 20.8Z" />
      <path d="M7.1 13.71a5.28 5.28 0 0 1 0-3.42V8.02H4.18a8.78 8.78 0 0 0 0 7.96l2.92-2.27Z" />
      <path d="M12 6.68c1.29 0 2.44.44 3.35 1.31l2.51-2.51C16.34 4.06 14.36 3.2 12 3.2A8.78 8.78 0 0 0 4.18 8.02L7.1 10.29c.69-2.07 2.62-3.61 4.9-3.61Z" />
    </svg>
  );
}

export function SslTrustIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2.8 4.5 6v5.6c0 4.9 3.2 9.4 7.5 10.6 4.3-1.2 7.5-5.7 7.5-10.6V6L12 2.8Z" />
      <path d="m9.2 12.2 2 2 3.8-4.2" />
    </svg>
  );
}
