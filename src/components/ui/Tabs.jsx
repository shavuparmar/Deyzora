import { cn } from '../../utils/cn';

export function Tabs({ tabs, activeTab, onChange, className }) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-[10px] bg-[#F1F4F8] border border-[#E2E8F0] max-w-full',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              'min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-[10px] transition-all duration-150 select-none cursor-pointer',
              isActive
                ? 'bg-[#0F1E36] text-white shadow-2xs'
                : 'text-[#475569] hover:text-[#0F1E36] hover:bg-white/80'
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
