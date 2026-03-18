import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface StoreInfoCardProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}

export function StoreInfoCard({ icon: Icon, title, children }: StoreInfoCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-[#FFC400]/20 rounded-lg flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#0A3D91]" />
        </div>
        <h3 className="text-[#0A3D91] font-semibold">{title}</h3>
      </div>
      <div className="text-gray-700 leading-relaxed">
        {children}
      </div>
    </div>
  );
}
