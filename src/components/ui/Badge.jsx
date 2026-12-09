import { cn } from '../../utils/cn';

export function Badge({ children, variant = 'default', size = 'md', className }) {
  const base =
    'inline-flex items-center gap-1.5 font-semibold rounded-[10px] transition-colors select-none';

  const variants = {
    default: 'bg-[#E8E6E0] text-[#0A0A0C] border border-[#DFDDD6]',
    indigo: 'bg-[#0070F3]/10 text-[#0058CC] border border-[#0070F3]/25',
    accent: 'bg-[#0070F3]/10 text-[#0058CC] border border-[#0070F3]/25',
    navy: 'bg-[#0A0A0C] text-white border border-[#1E1E22]',
    success: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border border-amber-200',
    outline: 'bg-transparent text-[#55555E] border border-[#DFDDD6]',
  };

  const sizes = {
    sm: 'px-2.5 py-0.5 text-[11px]',
    md: 'px-3 py-1 text-xs tracking-wide uppercase',
    lg: 'px-3.5 py-1.5 text-xs sm:text-sm font-semibold',
  };

  return (
    <span className={cn(base, variants[variant] || variants.default, sizes[size] || sizes.md, className)}>
      {children}
    </span>
  );
}
