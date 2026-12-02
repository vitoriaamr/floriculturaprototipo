export default function Petals({ count, seed }) {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const k = i + seed
        return (
          <div
            key={i}
            className="drift"
            style={{
              left: `${(k * 37) % 100}%`,
              width: `${52 + ((k * 17) % 52)}px`,
              filter: 'saturate(1.6) drop-shadow(0 8px 12px rgba(120,60,80,.18))',
              animationDuration: `${9 + ((k * 7) % 8)}s`,
              animationDelay: `${-((k * 2.3) % 12)}s`,
            }}
          />
        )
      })}
    </div>
  )
}
