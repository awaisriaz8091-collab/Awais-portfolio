import { useMouseGlow } from '../hooks/useMouseGlow';

export function MouseGlow() {
  const pos = useMouseGlow();

  return (
    <div
      className="pointer-events-none fixed z-0 h-[400px] w-[400px] rounded-full opacity-40 blur-[100px] transition-transform duration-300 ease-out"
      style={{
        background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)',
        transform: `translate(${pos.x - 200}px, ${pos.y - 200}px)`,
      }}
    />
  );
}
