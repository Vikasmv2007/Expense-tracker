interface BankIconProps {
  className?: string
  size?: number
}

export default function BankIcon({ className = "", size = 24 }: BankIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect
        width="24"
        height="24"
        rx="6"
        fill="url(#bank-gradient)"
      />
      <path
        d="M6 8H18V16H6V8Z"
        fill="white"
      />
      <path
        d="M8 10H16V14H8V10Z"
        fill="url(#bank-gradient)"
      />
      <path
        d="M10 12H14V13H10V12Z"
        fill="white"
      />
      <path
        d="M12 6L7 9H17L12 6Z"
        fill="white"
        opacity="0.8"
      />
      <defs>
        <linearGradient
          id="bank-gradient"
          x1="0"
          y1="0"
          x2="24"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#374151" />
          <stop offset="1" stopColor="#1F2937" />
        </linearGradient>
      </defs>
    </svg>
  )
}