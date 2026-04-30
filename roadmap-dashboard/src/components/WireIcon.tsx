/** Icono wireframe con brillo cyan (placeholder estilo referencia) */
export function WireIcon({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 48 48" className="h-10 w-10 drop-shadow-[0_0_10px_rgba(34,211,238,0.7)]">
        <defs>
          <linearGradient id="wireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <path
          fill="none"
          stroke="url(#wireGrad)"
          strokeWidth="1.5"
          d="M12 32L24 38L36 32V18L24 12L12 18z M24 12V26M12 18L24 24L36 18"
        />
      </svg>
    </div>
  );
}
