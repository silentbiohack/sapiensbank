'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: LucideIcon;
  title: string;
  description: string;
  variant?: 'default' | 'highlighted';
  animationDelay?: number;
}

const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ className, icon: Icon, title, description, variant = 'default', animationDelay = 0, ...props }, ref) => {
    const baseStyles = 'group p-8 rounded-2xl transition-all duration-200 border animate-fade-in hover:transform hover:scale-105';
    
    const variants = {
      default: 'bg-white border-gray-100 hover:border-purple-200 shadow-card hover:shadow-xl',
      highlighted: 'bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200 hover:border-purple-300 shadow-lg hover:shadow-2xl'
    };
    
    return (
      <div
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          className
        )}
        style={{ animationDelay: `${animationDelay}ms` }}
        {...props}
      >
        <div className="flex items-center mb-6">
          <div className="p-3 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl group-hover:from-purple-200 group-hover:to-blue-200 transition-all duration-200 group-hover:scale-110">
            <Icon className="h-6 w-6 text-purple-600" />
          </div>
        </div>
        
        <h3 className="text-xl font-semibold mb-3 text-gray-900 group-hover:text-purple-900 transition-colors duration-200">
          {title}
        </h3>
        
        <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-200">
          {description}
        </p>
        
        {/* Subtle hover effect indicator */}
        <div className="mt-4 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-12 transition-all duration-300 ease-out" />
      </div>
    );
  }
);

FeatureCard.displayName = 'FeatureCard';

export { FeatureCard };
export type { FeatureCardProps };