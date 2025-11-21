interface PhonePeIconProps {
  className?: string
  size?: number
}

export default function PhonePeIcon({ className = "", size = 24 }: PhonePeIconProps) {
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
        fill="url(#phonepe-gradient)"
      />
      <path
        d="M12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4Z"
        fill="white"
      />
      <path
        d="M8 8H16V16H8V8Z"
        fill="url(#phonepe-gradient)"
      />
      <path
        d="M10 10H14V14H10V10Z"
        fill="white"
      />
      <defs>
        <linearGradient
          id="phonepe-gradient"
          x1="0"
          y1="0"
          x2="24"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
      </defs>
    </svg>
  )
}