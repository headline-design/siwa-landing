export const SupabaseFlatIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height={32}
    strokeLinejoin="round"
    width={32}
    className={className || "h-14 w-14 text-primary"}
  >
    <path
      fill="hsl(var(--foreground-lighter))"
      d="M3.084 15.25c-1.664 0-2.6-1.912-1.58-3.226L10.21.806C10.794.054 12 .466 12 1.42v7.33h8.916c1.663 0 2.6 1.912 1.58 3.226L13.79 23.194c-.584.752-1.79.34-1.79-.613V15.25z"
    />
  </svg>
);
