// Original vector artwork for properties, so the demo needs no external photos.

const palettes = [
  { sky: "#e9e1d0", wall: "#a4553d", trim: "#f7f2e8", roof: "#3b3f46", door: "#24344a" },
  { sky: "#dfe5e1", wall: "#d9c7a7", trim: "#fbf8f1", roof: "#54463b", door: "#7c3f2c" },
  { sky: "#e6e0d8", wall: "#4f6272", trim: "#f4efe4", roof: "#2b3038", door: "#b08d57" },
  { sky: "#ece3d3", wall: "#f1ebdf", trim: "#ffffff", roof: "#40544a", door: "#24344a" },
  { sky: "#dde3e6", wall: "#7d8b74", trim: "#f6f2e9", roof: "#39352f", door: "#8a4a33" },
];

const frame = "#2b3038";

function Window({ x, y, w = 22, h = 30, trim }: { x: number; y: number; w?: number; h?: number; trim: string }) {
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} fill={trim} />
      <rect x={x} y={y} width={w} height={h} fill={frame} opacity={0.82} />
      <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke={trim} strokeWidth={2} />
    </g>
  );
}

export function HouseArt({ variant = 0, height = 180, label }: { variant?: number; height?: number; label: string }) {
  const p = palettes[variant % palettes.length];
  const gabled = variant % 2 === 1;

  return (
    <svg viewBox="0 0 320 200" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} style={{ display: "block" }}>
      <rect width="320" height="200" fill={p.sky} />
      <circle cx="268" cy="42" r="18" fill="#f3d9a4" />
      <ellipse cx="44" cy="156" rx="34" ry="38" fill="#7f9177" />
      <ellipse cx="284" cy="160" rx="30" ry="32" fill="#62755f" />
      {gabled ? (
        <>
          <path d="M70 90 160 36l90 54v6H70Z" fill={p.roof} />
          <rect x="82" y="90" width="156" height="84" fill={p.wall} />
          <circle cx="160" cy="72" r="10" fill={p.trim} />
          <Window x={98} y={108} trim={p.trim} />
          <Window x={200} y={108} trim={p.trim} />
        </>
      ) : (
        <>
          <rect x="84" y="52" width="152" height="10" fill={p.roof} />
          <rect x="90" y="62" width="140" height="112" fill={p.wall} />
          {[106, 149, 192].map((x) => (
            <Window key={x} x={x} y={76} trim={p.trim} />
          ))}
          <Window x={106} y={124} trim={p.trim} />
          <Window x={192} y={124} trim={p.trim} />
        </>
      )}
      <rect x="145" y="126" width="30" height="48" fill={p.door} stroke={p.trim} strokeWidth="4" />
      <circle cx="168" cy="152" r="2" fill="#f3d9a4" />
      <rect x="136" y="174" width="48" height="6" fill="#bdb3a1" />
      <rect y="180" width="320" height="20" fill="#8c9a80" />
      <path d="M140 180h40l14 20h-68Z" fill="#cfc6b4" />
    </svg>
  );
}

/** A row of DC-style rowhouses used in the overview hero. */
export function Skyline() {
  const houses = [
    { x: 0, w: 74, h: 118, c: "#a4553d" },
    { x: 76, w: 68, h: 142, c: "#d9c7a7" },
    { x: 146, w: 80, h: 104, c: "#56697a" },
    { x: 228, w: 70, h: 156, c: "#8a4a33" },
    { x: 300, w: 78, h: 126, c: "#e9e2d2" },
    { x: 380, w: 70, h: 96, c: "#6f7f68" },
  ];
  return (
    <svg viewBox="0 0 450 200" width="100%" height="200" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Rowhouses" style={{ display: "block" }}>
      {houses.map((h, i) => {
        const top = 196 - h.h;
        return (
          <g key={h.x} className="house" style={{ animationDelay: `${i * 0.09}s` }}>
            {i % 2 ? (
              <path d={`M${h.x} ${top} ${h.x + h.w / 2} ${top - 24} ${h.x + h.w} ${top}Z`} fill="#1b222c" />
            ) : (
              <rect x={h.x - 1} y={top - 8} width={h.w + 2} height="8" fill="#1b222c" />
            )}
            <rect x={h.x} y={top} width={h.w} height={h.h} fill={h.c} />
            {Array.from({ length: Math.floor((h.h - 50) / 34) }).map((_, row) =>
              [0.18, 0.58].map((f) => (
                <rect key={`${row}-${f}`} className={(row + i) % 3 === 0 ? "lit" : undefined} x={h.x + h.w * f} y={top + 14 + row * 34} width={h.w * 0.24} height="22" fill={(row + i) % 3 === 0 ? "#f3d9a4" : "#202936"} stroke="#f6f1e7" strokeWidth="2" />
              ))
            )}
            <rect x={h.x + h.w / 2 - 10} y="164" width="20" height="32" fill="#202936" stroke="#f6f1e7" strokeWidth="2" />
          </g>
        );
      })}
      <rect y="196" width="450" height="4" fill="#b08d57" />
    </svg>
  );
}
