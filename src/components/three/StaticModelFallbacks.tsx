export function EmbeddingSpaceFallback() {
  return (
    <svg
      viewBox="0 0 560 320"
      role="img"
      aria-label="Embedding space with retrieval rays"
      className="w-full h-full"
    >
      <circle cx="280" cy="160" r="6" fill="#8E1B3A" />
      <circle cx="280" cy="160" r="24" fill="none" stroke="#8E1B3A" strokeOpacity="0.45" />
      {[
        [170, 95],
        [375, 110],
        [205, 235],
        [385, 225],
        [310, 75],
      ].map(([x, y], i) => (
        <g key={i}>
          <line
            x1="280"
            y1="160"
            x2={x}
            y2={y}
            stroke="#8E1B3A"
            strokeOpacity="0.7"
            strokeWidth="1.1"
          />
          <circle cx={x} cy={y} r="3.5" fill="#8E1B3A" />
        </g>
      ))}
      {[
        [120, 120],
        [150, 70],
        [430, 90],
        [445, 210],
        [140, 250],
        [240, 260],
        [350, 260],
      ].map(([x, y], i) => (
        <circle key={`bg-${i}`} cx={x} cy={y} r="2" fill="#C8A97E" fillOpacity="0.6" />
      ))}
    </svg>
  );
}

export function AnomalyFieldFallback() {
  return (
    <svg
      viewBox="0 0 560 320"
      role="img"
      aria-label="Anomaly field with cluster hulls and outliers"
      className="w-full h-full"
    >
      <circle cx="205" cy="170" r="78" fill="none" stroke="#C8A97E" strokeOpacity="0.35" />
      <circle cx="355" cy="145" r="68" fill="none" stroke="#C8A97E" strokeOpacity="0.35" />
      <line x1="90" y1="265" x2="470" y2="55" stroke="#BDBABA" strokeOpacity="0.35" strokeDasharray="4 4" />
      {[
        [190, 155],
        [215, 180],
        [225, 150],
        [345, 140],
        [365, 160],
        [340, 160],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill="#C8A97E" fillOpacity="0.7" />
      ))}
      {[
        [110, 85],
        [445, 235],
        [285, 58],
      ].map(([x, y], i) => (
        <g key={`out-${i}`}>
          <circle cx={x} cy={y} r="10" fill="none" stroke="#8E1B3A" strokeOpacity="0.55" />
          <circle cx={x} cy={y} r="4" fill="#8E1B3A" />
        </g>
      ))}
    </svg>
  );
}
