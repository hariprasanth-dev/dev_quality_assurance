import { ReactNode, useState } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlowCard({ 
  children, 
  className = '', 
  glowColor = 'blue' 
}: GlowCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const glowColors = {
    blue: 'shadow-blue-500/25 border-blue-300/30',
    purple: 'shadow-purple-500/25 border-purple-300/30',
    green: 'shadow-green-500/25 border-green-300/30',
    orange: 'shadow-orange-500/25 border-orange-300/30',
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative overflow-hidden bg-white/80 backdrop-blur-sm border rounded-xl
        transition-all duration-300 transform hover:scale-105
        ${isHovered ? `shadow-2xl ${glowColors[glowColor as keyof typeof glowColors]}` : 'shadow-lg border-gray-200/50'}
        ${className}
      `}
    >
      {/* Glow effect */}
      <div className={`
        absolute inset-0 opacity-0 transition-opacity duration-300
        ${isHovered ? 'opacity-100' : ''}
      `}>
        <div className={`
          absolute inset-0 blur-xl 
          ${glowColor === 'blue' && 'bg-gradient-to-r from-blue-400/20 to-purple-400/20'}
          ${glowColor === 'purple' && 'bg-gradient-to-r from-purple-400/20 to-pink-400/20'}
          ${glowColor === 'green' && 'bg-gradient-to-r from-green-400/20 to-emerald-400/20'}
          ${glowColor === 'orange' && 'bg-gradient-to-r from-orange-400/20 to-red-400/20'}
        `} />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
