import { useState } from "react";

const width = 600;
const height = 640;
const radiusX = 230;
const radiusY = 195;
const TILE_W = 140;
const TILE_H = 90;

export default function RadialMenu({ slots, onSelect }) {
  const [hovered, setHovered] = useState(null);
  const n = slots.length;
  const current = hovered !== null ? slots[hovered] : null;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`${-width / 2} ${-height / 2} ${width} ${height}`}
    >
      {slots.map((slot, i) => {
        // slot 0 sits at 12 o'clock, then clockwise
        const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
        const x = radiusX * Math.cos(angle);
        const y = radiusY * Math.sin(angle);
        const active = hovered === i;

        return (
          <g
            key={slot.id}
            transform={`translate(${x},${y})`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => !slot.empty && onSelect?.(slot)}
            style={{ cursor: slot.empty ? "default" : "pointer" }}
          >
            <rect
              x={-TILE_W / 2}
              y={-TILE_H / 2}
              width={TILE_W}
              height={TILE_H}
              fill={slot.empty ? "#1c1c1c" : "#2b2b2b"}
              opacity={slot.empty ? 0.5 : 0.9}
              stroke={active ? "#fff" : "none"}
              strokeWidth="3"
            />
            {!slot.empty && (
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#fff"
                fontSize="14"
              >
                {slot.name}
              </text>
            )}
          </g>
        );
      })}

      {/* center label: item name, then category */}
      <text y="-8" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="bold">
        {current && !current.empty ? current.name.toUpperCase() : ""}
      </text>
      <text y="18" textAnchor="middle" fill="#aaa" fontSize="14">
        {current ? current.category.toUpperCase() : ""}
      </text>
    </svg>
  );
}