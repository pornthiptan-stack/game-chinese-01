import React from 'react';
import { OptionIconType } from '../data/questions';

interface OptionIconProps {
  type: OptionIconType;
  className?: string;
}

export const OptionIcon: React.FC<OptionIconProps> = ({ type, className = 'w-9 h-9' }) => {
  switch (type) {
    case 'walk':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="11" r="5" fill="#16A34A" />
          <path d="M24 17 L20 29 L14 38 M24 19 L29 29 L33 38 M16 23 L24 20 L32 24" stroke="#15803D" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'sleep':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M30 10 A14 14 0 1 0 38 32 A11 11 0 1 1 30 10 Z" fill="#F59E0B" />
          <text x="27" y="19" fontSize="10" fontWeight="bold" fill="#7C3AED">Z</text>
          <text x="34" y="13" fontSize="8" fontWeight="bold" fill="#7C3AED">z</text>
        </svg>
      );
    case 'write':
    case 'pencil':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M12 36 L14 27 L31 10 L38 17 L21 34 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M28 13 L35 20" stroke="#B45309" strokeWidth="2.4" />
          <path d="M12 36 L17 35 L13 31 Z" fill="#1E293B" />
        </svg>
      );
    case 'bath':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M8 25 H40 V31 C40 36, 35 39, 30 39 H18 C13 39, 8 36, 8 31 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.4" />
          <circle cx="17" cy="17" r="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="26" cy="14" r="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="34" cy="18" r="3.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
        </svg>
      );
    case 'backpack':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M19 13 C19 9, 29 9, 29 13" fill="none" stroke="#B45309" strokeWidth="3" />
          <rect x="12" y="13" width="24" height="26" rx="7" fill="#FB923C" stroke="#9A3412" strokeWidth="2.4" />
          <rect x="16" y="25" width="16" height="10" rx="3" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
        </svg>
      );
    case 'milk':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M16 14 H32 L34 21 V39 H14 V21 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M18 9 H30 L32 14 H16 Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.2" />
          <rect x="14" y="24" width="20" height="8" fill="#BAE6FD" />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 14 C16 12, 10 18, 12 28 C14 36, 20 39, 24 37 C28 39, 34 36, 36 28 C38 18, 32 12, 24 14 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.2" />
          <path d="M24 14 L26 8" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="29" cy="10" rx="5" ry="2.8" transform="rotate(-20 29 10)" fill="#22C55E" />
        </svg>
      );
    case 'chair':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="15" y="10" width="18" height="15" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2.2" />
          <rect x="12" y="25" width="24" height="5" rx="2" fill="#F59E0B" stroke="#78350F" strokeWidth="2.2" />
          <line x1="15" y1="30" x2="15" y2="40" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="33" y1="30" x2="33" y2="40" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cooking':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="11" y="22" width="26" height="15" rx="5" fill="#F97316" stroke="#9A3412" strokeWidth="2.4" />
          <path d="M7 24 H11 M37 24 H41" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 17 C18 13, 21 12, 20 9 M25 17 C25 13, 28 12, 27 9 M31 17 C31 13, 34 12, 33 9" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'swim':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M6 31 Q12 27 18 31 T30 31 T42 31" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <path d="M6 38 Q12 34 18 38 T30 38 T42 38" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="30" cy="16" r="5" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
          <path d="M13 24 L25 20 L33 25" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'sing':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M20 32 V13 L35 10 V29" fill="none" stroke="#7C3AED" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="33" r="5" fill="#A855F7" />
          <circle cx="31" cy="30" r="5" fill="#EC4899" />
        </svg>
      );
    case 'soccer':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <polygon points="24,17 29,21 27,27 21,27 19,21" fill="#1E293B" />
          <path d="M24 10 V17 M11 20 L19 21 M37 20 L29 21 M16 36 L21 27 M32 36 L27 27" stroke="#1E293B" strokeWidth="2" />
        </svg>
      );
    case 'hospital':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="10" y="11" width="28" height="28" rx="5" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.6" />
          <path d="M24 17 V33 M16 25 H32" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'shop':
    case 'market':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M9 19 L13 11 H35 L39 19 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="2.2" />
          <rect x="11" y="19" width="26" height="20" rx="2" fill="#FEF3C7" stroke="#9A3412" strokeWidth="2.2" />
          <rect x="19" y="26" width="10" height="13" fill="#F59E0B" />
        </svg>
      );
    case 'school':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 9 L40 20 H8 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="11" y="20" width="26" height="19" fill="#FEF9C3" stroke="#0369A1" strokeWidth="2.2" />
          <rect x="20" y="27" width="8" height="12" fill="#F97316" />
          <circle cx="24" cy="16" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case 'zoo':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="25" r="11" fill="#FBBF24" stroke="#92400E" strokeWidth="2.4" />
          <circle cx="15" cy="17" r="4" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <circle cx="33" cy="17" r="4" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <circle cx="20" cy="23" r="1.8" fill="#1E293B" />
          <circle cx="28" cy="23" r="1.8" fill="#1E293B" />
          <ellipse cx="24" cy="28" rx="4" ry="2.5" fill="#92400E" />
        </svg>
      );
    case 'dog':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <ellipse cx="13" cy="21" rx="4" ry="9" fill="#B45309" />
          <ellipse cx="35" cy="21" rx="4" ry="9" fill="#B45309" />
          <circle cx="24" cy="24" r="11" fill="#FCD34D" stroke="#78350F" strokeWidth="2.2" />
          <circle cx="20" cy="22" r="2" fill="#1E293B" />
          <circle cx="28" cy="22" r="2" fill="#1E293B" />
          <ellipse cx="24" cy="27" rx="3" ry="2" fill="#1E293B" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <ellipse cx="23" cy="24" rx="13" ry="9" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" />
          <polygon points="34,24 42,17 42,31" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="16" cy="22" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="22" r="1" fill="#1E293B" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon points="14,19 16,10 22,16" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <polygon points="34,19 32,10 26,16" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <circle cx="24" cy="25" r="11" fill="#FED7AA" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="20" cy="24" r="1.8" fill="#1E293B" />
          <circle cx="28" cy="24" r="1.8" fill="#1E293B" />
          <polygon points="22,27 26,27 24,29" fill="#F43F5E" />
        </svg>
      );
    case 'bird':
    case 'fly':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <ellipse cx="24" cy="26" rx="11" ry="9" fill="#A855F7" stroke="#581C87" strokeWidth="2.2" />
          <path d="M13 24 C8 16, 17 15, 21 21" fill="#D8B4FE" stroke="#581C87" strokeWidth="2" />
          <polygon points="34,24 41,26 34,29" fill="#F59E0B" />
          <circle cx="29" cy="23" r="1.8" fill="#FFFFFF" />
        </svg>
      );
    case 'grass':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M12 37 C12 24, 17 15, 19 11 C19 20, 21 27, 22 37 Z" fill="#22C55E" />
          <path d="M21 37 C22 22, 26 13, 28 9 C28 19, 30 27, 30 37 Z" fill="#16A34A" />
          <path d="M29 37 C31 26, 35 19, 37 16 C36 25, 36 31, 36 37 Z" fill="#4ADE80" />
        </svg>
      );
    case 'bamboo':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="20" y="9" width="8" height="30" rx="2" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <line x1="20" y1="19" x2="28" y2="19" stroke="#14532D" strokeWidth="2" />
          <line x1="20" y1="29" x2="28" y2="29" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="14" cy="17" rx="6" ry="2.8" transform="rotate(-25 14 17)" fill="#4ADE80" />
          <ellipse cx="34" cy="24" rx="6" ry="2.8" transform="rotate(25 34 24)" fill="#4ADE80" />
        </svg>
      );
    case 'carrot':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M22 14 L20 8 M24 14 L24 7 M26 14 L28 8" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M17 15 H31 L24 39 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'run':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="28" cy="11" r="4.5" fill="#0284C7" />
          <path d="M16 21 L24 18 L32 22 M24 18 L21 29 L13 35 M22 28 L31 32 L33 39" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M9 13 Q17 10 24 14 Q31 10 39 13 V35 Q31 32 24 36 Q17 32 9 35 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="24" y1="14" x2="24" y2="36" stroke="#0284C7" strokeWidth="2.2" />
        </svg>
      );
    case 'bread':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M11 22 C10 14, 38 14, 37 22 V35 H11 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M16 22 H32" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'watermelon':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M9 18 A16 16 0 0 0 39 18 Z" fill="#16A34A" />
          <path d="M12 18 A12 12 0 0 0 36 18 Z" fill="#FB7185" />
          <circle cx="20" cy="23" r="1.4" fill="#1E293B" />
          <circle cx="25" cy="26" r="1.4" fill="#1E293B" />
          <circle cx="29" cy="22" r="1.4" fill="#1E293B" />
        </svg>
      );
    case 'egg':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 10 C17 10, 13 21, 13 28 C13 35, 18 39, 24 39 C30 39, 35 35, 35 28 C35 21, 31 10, 24 10 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
        </svg>
      );
    case 'rice':
    case 'eat':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M12 22 C14 14, 34 14, 36 22 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <path d="M10 22 H38 C37 32, 31 37, 24 37 C17 37, 11 32, 10 22 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" />
        </svg>
      );
    case 'tea':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="13" y="18" width="18" height="17" rx="4" fill="#34D399" stroke="#065F46" strokeWidth="2.2" />
          <path d="M31 21 H35 C37 21, 37 29, 35 29 H31" fill="none" stroke="#065F46" strokeWidth="2.4" />
          <path d="M19 14 C19 11, 21 10, 20 8 M25 14 C25 11, 27 10, 26 8" stroke="#64748B" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="14" r="5.5" fill="#F472B6" />
          <circle cx="33" cy="21" r="5.5" fill="#F472B6" />
          <circle cx="29" cy="31" r="5.5" fill="#F472B6" />
          <circle cx="19" cy="31" r="5.5" fill="#F472B6" />
          <circle cx="15" cy="21" r="5.5" fill="#F472B6" />
          <circle cx="24" cy="23" r="5" fill="#FACC15" />
        </svg>
      );
    case 'shirt':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M17 11 L10 17 L14 23 L17 20 V37 H31 V20 L34 23 L38 17 L31 11 L27 14 H21 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'sun':
    case 'sunbathe':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="9" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <path d="M24 8 V12 M24 36 V40 M8 24 H12 M36 24 H40 M13 13 L16 16 M32 32 L35 35 M35 13 L32 16 M16 32 L13 35" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'water':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 9 C18 19, 13 24, 13 30 A11 11 0 0 0 35 30 C35 24, 30 19, 24 9 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" />
          <path d="M19 29 C19 33, 21 35, 24 35" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'stars':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 9 L28 19 L39 20 L30 27 L33 38 L24 32 L15 38 L18 27 L9 20 L20 19 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'breakfast':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="25" r="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.2" />
          <circle cx="24" cy="25" r="8" fill="#FDE047" />
          <circle cx="24" cy="25" r="4" fill="#F97316" />
        </svg>
      );
  }
};
