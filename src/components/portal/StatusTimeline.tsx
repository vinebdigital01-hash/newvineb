import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const STAGES = ['Discovery', 'Design', 'Development', 'Review', 'Live'] as const;

export function StatusTimeline({ currentStage }: { currentStage: string }) {
  const currentIdx = Math.max(
    0,
    STAGES.findIndex((s) => s.toLowerCase() === currentStage.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2">
      {STAGES.map((stage, idx) => {
        const completed = idx < currentIdx;
        const current = idx === currentIdx;
        return (
          <div key={stage} className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2">
            <div className="flex items-center w-auto sm:w-full gap-2">
              <div
                className={cn(
                  'w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono shrink-0 border transition-colors',
                  completed && 'bg-[#0891B2] border-[#0891B2] text-white',
                  current && 'bg-cyan-50 border-[#0891B2] text-[#0891B2] ring-4 ring-cyan-500/15',
                  !completed && !current && 'bg-slate-50 border-[#E2E8F0] text-[#64748B]'
                )}
              >
                {completed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
              </div>
              {idx < STAGES.length - 1 && (
                <div
                  className={cn(
                    'hidden sm:block h-0.5 flex-1 rounded-full',
                    completed ? 'bg-[#0891B2]' : 'bg-[#E2E8F0]'
                  )}
                />
              )}
            </div>
            <span
              className={cn(
                'text-xs font-medium',
                current ? 'text-[#0F172A] font-semibold' : completed ? 'text-[#334155]' : 'text-[#64748B]'
              )}
            >
              {stage}
            </span>
          </div>
        );
      })}
    </div>
  );
}
