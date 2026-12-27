export const EASE_CLEAN: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BrandMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-lg bg-[#0A66C2] text-white font-extrabold text-[13px] tracking-tight flex items-center justify-center shrink-0 select-none`}
      aria-hidden="true"
    >
      AR
    </div>
  );
}
