import { useEffect, useState } from "react";
import { getInventory } from "./seeders/seed.api";
import RadialMenu from "./components/component.radialMenu";

export default function App() {
  const [inventory, setInventory] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getInventory().then(setInventory);
  }, []);

  if (!inventory) return <p>Loading...</p>;


  const slots = inventory.categories.flatMap((c) =>
  Array.from({ length: c.capacity }, (_, i) => ({
    id: `${c.id}-${i}`,
    name: c.items[i]?.name ?? "",
    category: c.name,
    empty: !c.items[i],
  }))
);

  return (
    <div style={{ background: "#111", minHeight: "100vh", display: "grid", placeItems: "center", color: "#fff" }}>
      <RadialMenu slots={slots} onSelect={setSelected} />
      <p>Selected: {selected ? selected.name : "none"}</p>
    </div>
  );
}