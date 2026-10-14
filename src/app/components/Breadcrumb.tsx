import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  light?: boolean;
}

export function Breadcrumb({ items, light }: BreadcrumbProps) {
  const base = light ? 'text-white/60' : 'text-gray-600';
  const active = light ? 'text-[#FFC400] font-medium' : 'text-[#0A3D91] font-medium';
  const hover = light ? 'hover:text-white' : 'hover:text-[#0A3D91]';
  const chevron = light ? 'text-white/30' : 'text-gray-400';

  return (
    <nav className={`flex items-center gap-2 text-sm ${base} mb-6`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {item.href ? (
            <Link to={item.href} className={`${hover} transition-colors`}>
              {item.label}
            </Link>
          ) : (
            <span className={active}>{item.label}</span>
          )}
          {index < items.length - 1 && (
            <ChevronRight className={`w-4 h-4 ${chevron}`} />
          )}
        </div>
      ))}
    </nav>
  );
}
