export function BrushstrokeDecoration() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {/* Large circular brushstroke behind profile */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-10 text-primary"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="currentColor"
          strokeWidth="25"
          strokeLinecap="round"
          strokeDasharray="10 5"
          fill="none"
          style={{
            transform: 'rotate(-15deg)',
            transformOrigin: 'center',
          }}
        />
      </svg>

      {/* Second brushstroke layer */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] opacity-8 text-primary"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="100"
          cy="100"
          r="85"
          stroke="currentColor"
          strokeWidth="20"
          strokeLinecap="round"
          strokeDasharray="15 8"
          fill="none"
          style={{
            transform: 'rotate(25deg)',
            transformOrigin: 'center',
          }}
        />
      </svg>

      {/* Third accent brushstroke */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] opacity-12 text-primary"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 50 100 Q 75 50, 100 100 T 150 100"
          stroke="currentColor"
          strokeWidth="18"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
