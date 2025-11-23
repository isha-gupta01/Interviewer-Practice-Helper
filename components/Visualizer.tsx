"use client";
import React, { useEffect, useState, useRef } from "react";

interface VisualizerProps {
  active: boolean;
  mode: 'SPEAKING' | 'LISTENING' | 'PROCESSING' | 'IDLE' | 'INITIALIZING';
}

export const Visualizer: React.FC<VisualizerProps> = ({ active, mode }) => {
  const [heights, setHeights] = useState<number[]>(Array(20).fill(10));
  const frameRef = useRef<number>(null);

  useEffect(() => {
    if (!active) {
      // ✅ schedule state update, not synchronous
      frameRef.current = requestAnimationFrame(() => {
        setHeights(Array(20).fill(10));
      });
      return () => cancelAnimationFrame(frameRef.current!);
    }

    const animate = () => {
      setHeights(prev =>
        prev.map(() => Math.random() * 100)
      );

      frameRef.current = requestAnimationFrame(animate);
    };

    // ✅ schedule animation start, don't call setState immediately
    frameRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameRef.current!);
  }, [active]);

  return (
    <div className="flex items-end justify-center gap-1 h-12">
      {heights.map((h, i) => (
        <div
          key={i}
          className={`w-1.5 rounded-full transition-all duration-75 ${
            mode === 'SPEAKING' ? 'bg-brand-400' : 'bg-red-400'
          }`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
};
