import { Badge } from './Badge';

export function SectionHeading({
  eyebrow,
  title,
  description,
  action = null,
  align = 'split',
  className = '',
}) {
  if (align === 'center') {
    return (
      <div className={`max-w-3xl mx-auto text-center mb-10 lg:mb-12 ${className}`}>
        {eyebrow && (
          <Badge variant="accent" className="mb-3">
            {eyebrow}
          </Badge>
        )}
        <h2 className="text-fluid-h2 font-bold text-[#09090B] mb-3">{title}</h2>
        {description && (
          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
            {description}
          </p>
        )}
        {action && <div className="mt-5 flex justify-center">{action}</div>}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8 mb-10 lg:mb-12 ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <Badge variant="accent" className="mb-3">
            {eyebrow}
          </Badge>
        )}
        <h2 className="text-fluid-h2 font-bold text-[#09090B]">{title}</h2>
      </div>

      {(description || action) && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {description && (
            <p className="text-sm sm:text-base text-[#52525B] max-w-[50ch] leading-relaxed">
              {description}
            </p>
          )}
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
    </div>
  );
}
