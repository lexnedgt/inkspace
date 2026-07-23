import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@lib/utils/cn';

interface SidebarItemProps {
  to: string;
  icon: ReactNode;
  label: string;
  count?: number;
  end?: boolean;
}

export function SidebarItem({ to, icon, label, count, end }: SidebarItemProps) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-150',
          isActive
            ? 'bg-prussian-500/12 text-prussian-800 dark:bg-prussian-400/15 dark:text-prussian-200'
            : 'text-ink/65 hover:bg-ink/5 hover:text-ink dark:text-paper/65 dark:hover:bg-paper/8 dark:hover:text-paper',
        )
      }
    >
      <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center [&>svg]:h-4 [&>svg]:w-4">
        {icon}
      </span>
      <span className="flex-1 truncate">{label}</span>
      {typeof count === 'number' && count > 0 && (
        <span className="rounded-full bg-ink/6 px-1.5 py-0.5 text-[11px] font-semibold text-ink/45 dark:bg-paper/10 dark:text-paper/45">
          {count}
        </span>
      )}
    </NavLink>
  );
}
