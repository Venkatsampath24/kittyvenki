import { useMemo } from "react";

export default function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => ({
        id: index,
        left: `${(index * 29) % 100}%`,
        delay: `${(index % 9) * 0.75}s`,
        duration: `${9 + (index % 6)}s`,
        size: `${14 + (index % 5) * 4}px`,
        opacity: 0.18 + (index % 4) * 0.08,
      })),
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: 54 }, (_, index) => ({
        id: index,
        left: `${(index * 17) % 100}%`,
        top: `${(index * 31) % 100}%`,
        delay: `${(index % 12) * 0.4}s`,
      })),
    []
  );

  return (
    <div className="ambient-layer" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={`particle-${particle.id}`}
          className="ambient-particle"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
          }}
        />
      ))}
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            fontSize: heart.size,
            opacity: heart.opacity,
          }}
        >
          {"\u2665"}
        </span>
      ))}
    </div>
  );
}
