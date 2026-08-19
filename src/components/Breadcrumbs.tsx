import React from 'react';
import { Link } from 'react-router-dom';
import { ModernIcon } from './ModernIcon';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center gap-2 text-xs text-stone-400 py-3 px-4 bg-stone-900/50 border border-stone-800/80 rounded-2xl backdrop-blur-md mb-6 overflow-x-auto scrollbar-none">
      <Link
        to="/"
        className="flex items-center gap-1.5 hover:text-amber-400 transition-colors flex-shrink-0"
      >
        <ModernIcon icon={Home} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"   />
        <span>Inicio</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ModernIcon icon={ChevronRight} size="sm" withBackground={false} className="w-3.5 h-3.5 text-stone-600 flex-shrink-0"   />
            {isLast || !item.path ? (
              <span className="font-semibold text-stone-200 truncate flex-shrink-0 max-w-[200px] sm:max-w-xs">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-amber-400 transition-colors flex-shrink-0"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
