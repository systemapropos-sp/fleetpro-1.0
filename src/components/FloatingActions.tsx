import { useState } from 'react';
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Users,
  ClipboardCheck,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface FloatingActionsProps {
  onIncome: () => void;
  onExpense: () => void;
  onNewClient: () => void;
  onNewChecklist: () => void;
}

export function FloatingActions({ onIncome, onExpense, onNewClient, onNewChecklist }: FloatingActionsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { id: 'income', label: 'Ingreso', icon: TrendingUp, color: 'bg-green-500', onClick: onIncome },
    { id: 'expense', label: 'Gasto', icon: TrendingDown, color: 'bg-red-500', onClick: onExpense },
    { id: 'client', label: 'Cliente', icon: Users, color: 'bg-blue-500', onClick: onNewClient },
    { id: 'checklist', label: 'Checklist', icon: ClipboardCheck, color: 'bg-purple-500', onClick: onNewChecklist },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action buttons */}
      <div className={cn(
        "absolute bottom-16 right-0 flex flex-col gap-3 transition-all duration-300",
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      )}>
        {actions.map((action, index) => (
          <button
            key={action.id}
            onClick={() => {
              action.onClick();
              setIsOpen(false);
            }}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-full shadow-lg text-white font-medium transition-all duration-300 hover:scale-105",
              action.color
            )}
            style={{ 
              transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
              transform: isOpen ? 'translateY(0)' : 'translateY(20px)'
            }}
          >
            <action.icon className="w-5 h-5" />
            <span className="whitespace-nowrap">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Main FAB button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110",
          isOpen ? "bg-gray-700 rotate-45" : "bg-blue-600"
        )}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Plus className="w-6 h-6 text-white" />
        )}
      </button>
    </div>
  );
}
