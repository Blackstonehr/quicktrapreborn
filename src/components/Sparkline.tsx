import { useMemo } from 'react';

type SparklineProps = {
  values: number[];
  width?: number;
  height?: number;
  color?: string;
};

export const Sparkline = ({ values, width = 120, height = 30, color = '#991b1b' }: SparklineProps) => {
  const path = useMemo(() => {
    if (values.length === 0) {
      return '';
    }

    const max = Math.max(...values, 1);
    const min = Math.min(...values, 0);
    const range = max - min || 1;
    const stepX = width / Math.max(values.length - 1, 1);
    const points = values.map((value, index) => {
      const x = index * stepX;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    });

    return `M ${points.join(' L ')}`;
  }, [values, width, height]);

  if (values.length === 0) {
    return (
      <div className="flex h-[30px] items-center text-xs text-white/40">
        No history yet
      </div>
    );
  }

  return (
    <svg width={width} height={height} className="overflow-visible">
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-70"
      />
    </svg>
  );
};

