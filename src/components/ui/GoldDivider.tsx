interface GoldDividerProps {
  variant?: 'ornate' | 'compact';
  className?: string;
}

export function GoldDivider({ variant = 'ornate', className = '' }: GoldDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span
        className={`h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#F3E5AB]/80 ${
          variant === 'ornate' ? 'w-16 sm:w-28' : 'w-10 sm:w-16'
        }`}
      />
      <svg
        width={variant === 'ornate' ? '20' : '12'}
        height={variant === 'ornate' ? '20' : '12'}
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 text-[#D4AF37]"
      >
        <path
          d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(212, 175, 55, 0.2)"
        />
        <circle cx="12" cy="12" r="2" fill="#F3E5AB" />
      </svg>
      <span
        className={`h-px bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#F3E5AB]/80 ${
          variant === 'ornate' ? 'w-16 sm:w-28' : 'w-10 sm:w-16'
        }`}
      />
    </div>
  );
}
