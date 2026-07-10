import React from 'react';

interface BrandWordmarkProps {
  className?: string;
}

export default function BrandWordmark({ className = 'h-8 text-primary' }: BrandWordmarkProps) {
  return (
    <svg
      viewBox="0 0 215 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      <g
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* === WORD 1: "The" (x: 5 -> 46) === */}
        {/* T */}
        <path d="M 5,9 L 17,9" />
        <path d="M 11,9 L 11,31" />

        {/* h */}
        <path d="M 24,9 L 24,31" />
        <path d="M 24,19 C 24,13.5 32,13.5 32,19 L 32,31" />

        {/* e */}
        <path d="M 46,20 C 46,14 38,14 38,20 C 38,26 46,26 46,20" />
        <path d="M 38,20 L 45.5,20" />

        {/* === WORD 2: "Fourth" (x: 62 -> 142) === */}
        {/* F */}
        <path d="M 62,9 L 62,31" />
        <path d="M 62,9 L 73,9" />
        <path d="M 62,18 L 70,18" />

        {/* o */}
        <path d="M 78.5,20 C 78.5,13.5 88.5,13.5 88.5,20 C 88.5,26.5 78.5,26.5 78.5,20 Z" />

        {/* u */}
        <path d="M 94,15 L 94,25 C 94,31 102,31 102,25 L 102,31" />

        {/* r */}
        <path d="M 108,15 L 108,31" />
        <path d="M 108,21 C 108,16 114.5,16 116,18" />

        {/* t */}
        <path d="M 123,11 L 123,27 C 123,31 127,31 128,29" />
        <path d="M 119,17 L 126,17" />

        {/* h */}
        <path d="M 134,9 L 134,31" />
        <path d="M 134,19 C 134,13.5 142,13.5 142,19 L 142,31" />

        {/* === WORD 3: "Paw" (x: 158 -> 208) === */}
        {/* P */}
        <path d="M 158,9 L 158,31" />
        <path d="M 158,9 C 168,9 168,20 158,20" />

        {/* a */}
        <path d="M 173,20 C 173,14 181,14 181,20 C 181,26 173,26 173,20 Z" />
        <path d="M 181,15 L 181,31" />

        {/* w */}
        <path d="M 187,15 C 188,25 191,31 193,31 C 195,31 196.5,23 197.5,23 C 198.5,23 200,31 202,31 C 204,31 207,25 208,15" />
      </g>
    </svg>
  );
}
