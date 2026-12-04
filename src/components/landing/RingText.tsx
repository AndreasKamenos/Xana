export default function RingText({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={`slow-spin ${className}`}>
      <defs>
        <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text fill="currentColor" style={{ fontFamily: "var(--font-serif)", fontSize: 17, letterSpacing: "0.32em" }}>
        <textPath href="#ring">ξανά · again · ξανά · again · ξανά · again ·</textPath>
      </text>
    </svg>
  );
}
