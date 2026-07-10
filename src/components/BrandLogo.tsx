import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
}

export default function BrandLogo({ className = '', size = 48 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Hidden path for bottom curved text "The Fourth Paw" */}
      <defs>
        {/* Sweep=0 curves it downwards when going from left to right */}
        <path
          id="logoTextPath"
          d="M 32,126 A 75,75 0 0,0 168,126"
          fill="none"
        />
      </defs>

      {/* Outer arched frame (thick stroke, rounded ends) */}
      <path
        d="M 34,115 A 68,68 0 1,1 166,115"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Curved Text along the bottom path */}
      <text
        className="font-brand font-bold uppercase fill-current tracking-wider"
        fontSize="14.5"
        style={{ fontFamily: '"Caprasimo", "Chewy", "Fredoka", sans-serif' }}
      >
        <textPath href="#logoTextPath" startOffset="50%" textAnchor="middle">
          The Fourth Paw
        </textPath>
      </text>

      {/* Stylized Dog Head and Features */}
      <g
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Head Dome Outline (Inner Arch) */}
        <path d="M 54,110 C 54,72 72,50 100,50 C 128,50 146,72 146,110" />

        {/* Right Floppy Ear (asymmetric & cute loop) */}
        <path d="M 124,56 C 132,56 148,65 148,88 C 148,105 136,108 132,100" />

        {/* --- Stylized Vertical Stripes / Slat Lines --- */}
        {/* Leftmost Stripe */}
        <path d="M 72,82 L 72,135" />

        {/* Mid-Left Stripe (interrupted by Left Eye and Nose) */}
        <path d="M 88,52 L 88,72" />
        <path d="M 88,114 L 88,138" />

        {/* Mid-Right Stripe (runs straight down through face) */}
        <path d="M 108,52 L 108,138" />

        {/* Rightmost Stripe */}
        <path d="M 124,65 L 124,135" />

        {/* --- Dog Face Details --- */}
        {/* Left Eye (Winking & Happy: Curve upward) */}
        {/* In the image, the left eye is open (pupil) and the right eye is winking. Let's make it match! */}
        {/* Open Left Eye (filled circle with highlight cutout) */}
        <circle
          cx="79"
          cy="85"
          r="6.5"
          fill="currentColor"
          stroke="none"
        />
        <circle
          cx="81.5"
          cy="82.5"
          r="2"
          fill="white"
          stroke="none"
        />

        {/* Right Eye (Winking/Happy Closed Curve: '⌒') */}
        <path
          d="M 103,84 C 107,78 117,78 121,84"
          strokeWidth="5"
        />

        {/* Cute Rounded Nose (Pill/Rounded shape) */}
        <rect
          x="73"
          y="100"
          width="21"
          height="12"
          rx="6"
          fill="currentColor"
          stroke="none"
        />

        {/* Happy Smiling Cheek/Mouth Line */}
        <path d="M 84,112 C 84,124 105,124 112,112" />
      </g>
    </svg>
  );
}
