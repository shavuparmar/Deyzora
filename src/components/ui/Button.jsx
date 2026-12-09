import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const baseStyles =
    'relative inline-flex items-center justify-center gap-2 font-semibold rounded-[10px] transition-all duration-200 outline-none select-none whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#0F1E36] focus-visible:ring-offset-2 cursor-pointer';

  const variants = {
    primary:
      'bg-[#0A0A0C] text-white hover:bg-[#0070F3] active:translate-y-px',
    azure:
      'bg-[#0070F3] text-white hover:bg-[#0058CC] active:translate-y-px',
    secondary:
      'bg-white text-[#0A0A0C] border border-[#DFDDD6] hover:border-[#0A0A0C] hover:bg-[#E8E6E0]',
    outline:
      'bg-transparent text-[#0A0A0C] border border-[#DFDDD6] hover:border-[#0A0A0C] hover:bg-white',
    ghost:
      'bg-transparent text-[#55555E] hover:text-[#0A0A0C] hover:bg-[#E8E6E0]',
    accent:
      'bg-[#0070F3] text-white hover:bg-[#0058CC] active:translate-y-px',
    whatsapp:
      'bg-[#16A34A] text-white hover:bg-[#15803D] active:translate-y-px',
  };

  const sizes = {
    sm: 'min-h-[40px] px-4 text-xs',
    md: 'min-h-[46px] px-5 text-sm',
    lg: 'min-h-[50px] px-7 text-sm sm:text-base',
  };

  const combinedClasses = cn(
    baseStyles,
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a href={href} className={combinedClasses} {...props}>
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        className={combinedClasses}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      {...props}
    >
      {children}
    </button>
  );
}

export function PrimaryButton(props) {
  return <Button variant="primary" {...props} />;
}

export function SecondaryButton(props) {
  return <Button variant="secondary" {...props} />;
}
