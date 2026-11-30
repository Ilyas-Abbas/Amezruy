import outline from "@/data/dza-outline.json";

/** Longitude and latitude to a percent position on the outline's box (the same projection as the outline). */
export function project([lat, lon]: [number, number]) {
  const x = (lon - outline.x0) * outline.k * outline.s;
  const y = (outline.y1 - lat) * outline.s;
  return { x: (x / outline.w) * 100, y: (y / outline.h) * 100 };
}

// Each label has its own offset (in map units) so it sits clear of the event pins: the coastal cities are
// labelled out at sea, Constantine below and to the right of its dot.
const cities: { name: string; at: [number, number]; dx: number; dy: number; anchor: "start" | "middle" | "end" }[] = [
  { name: "Algiers", at: [36.75, 3.06], dx: -6, dy: -26, anchor: "end" },
  { name: "Oran", at: [35.7, -0.63], dx: -10, dy: -22, anchor: "end" },
  { name: "Constantine", at: [36.36, 6.61], dx: 6, dy: 46, anchor: "start" },
  { name: "Ghardaïa", at: [32.49, 3.67], dx: 18, dy: 9, anchor: "start" },
  { name: "Tamanrasset", at: [22.79, 5.53], dx: 14, dy: 9, anchor: "start" },
];

// Room above the coast for the sea-side labels.
const TOP = 60;

export function Outline({ children }: { children?: React.ReactNode }) {
  const at = (c: (typeof cities)[number]) => {
    const p = project(c.at);
    return { x: (p.x / 100) * outline.w, y: (p.y / 100) * outline.h };
  };
  return (
    <svg className="map__svg" viewBox={`0 ${-TOP} ${outline.w} ${outline.h + TOP}`} aria-hidden="true" focusable="false">
      <path className="map__land" d={outline.d} />
      {cities.map((c) => {
        const { x, y } = at(c);
        return <circle key={c.name} className="map__city-dot" cx={x} cy={y} r={4} />;
      })}
      {children}
      {/* the labels last, over the pins, each with a halo in the ground's colour */}
      {cities.map((c) => {
        const { x, y } = at(c);
        return (
          <text key={c.name} className="map__city" x={x + c.dx} y={y + c.dy} textAnchor={c.anchor}>
            {c.name}
          </text>
        );
      })}
    </svg>
  );
}
