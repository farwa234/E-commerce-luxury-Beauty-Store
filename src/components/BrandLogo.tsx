interface BrandLogoProps {
  className?: string;
  color?: string;
}

export default function BrandLogo({
  className = 'w-7 h-7',
  color = '#172335',
}: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sleek 4-pointed atelier star mark matching reference brand emblem */}
      <path
        d="M24 4L27.8 20.2L44 24L27.8 27.8L24 44L20.2 27.8L4 24L20.2 20.2L24 4Z"
        fill={color}
      />
      <path
        d="M24 11L26 22L37 24L26 26L24 37L22 26L11 24L22 22L24 11Z"
        fill="#E8C9AD"
        fillOpacity="0.45"
      />
      <circle cx="24" cy="24" r="2.2" fill="#FAF6F0" />
    </svg>
  );
}
