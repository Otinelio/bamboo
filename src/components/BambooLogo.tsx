interface Props {
  size?: number;
  variant?: "white" | "green";
  className?: string;
}

export function BambooLogo({ size = 48, variant = "white", className }: Props) {
  const stroke = variant === "white" ? "#F5F1E8" : "#2F5D3A";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-label="BAMBOO"
      role="img"
    >
      <rect x="2" y="2" width="60" height="60" rx="6" fill={variant === "white" ? "#2F5D3A" : "transparent"} />
      {/* bamboo stalks */}
      <line x1="14" y1="12" x2="14" y2="52" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="10" y1="24" x2="18" y2="24" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <line x1="10" y1="40" x2="18" y2="40" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      {/* B letterform */}
      <path
        d="M26 13 H40 a9 9 0 0 1 0 18 H26 Z M26 31 H42 a9.5 9.5 0 0 1 0 19 H26 Z"
        fill="none"
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}