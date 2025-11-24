import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

type HabitCardProps = {
  id: string;
  label: string;
  subLabel?: string;
  checked: boolean;
  streak: number;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
};

export const HabitCard = ({
  id,
  label,
  subLabel,
  checked,
  streak,
  onCheckedChange,
  className,
}: HabitCardProps) => {
  const hasStreak = streak > 0;

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 shadow-md backdrop-blur-md transition-all duration-300 hover:scale-[1.015]',
        checked && 'shadow-[inset_0_0_12px_rgba(0,255,0,0.15)]',
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-[radial-gradient(circle,rgba(255,0,0,0.15),transparent_60%)] before:blur-[24px]",
        className,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <Checkbox
            aria-label={label}
            checked={checked}
            onCheckedChange={onCheckedChange}
            className={cn(
              'transition-all duration-300',
              checked
                ? 'border-emerald-400 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-400'
                : 'border-neutral-600 hover:border-red-400',
            )}
          />
          <div className="flex-1">
            <label
              htmlFor={id}
              className={cn(
                'cursor-pointer text-sm text-white transition-colors duration-300',
                checked ? 'text-white/60 line-through' : 'text-white',
              )}
            >
              {label}
            </label>
            {subLabel && (
              <p className="mt-1 text-sm text-white/60">{subLabel}</p>
            )}
          </div>
        </div>

        {hasStreak ? (
          <div className="flex items-center gap-2 sm:flex-col sm:items-end">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">
              🔥 {streak}-day streak
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:flex-col sm:items-end">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
              🌱 Day zero - build the spark.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
