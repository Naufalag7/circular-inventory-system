const USE_MOCK = true;

const mockData = {
  categories: [
    { id: "sidearms", name: "Sidearms", capacity: 2,
      items: [{ id: 1, name: "Pistol" }, { id: 2, name: "Revolver" }] },
    { id: "longarms", name: "Longarms", capacity: 2,
      items: [{ id: 3, name: "Shotgun" }, { id: 4, name: "Empty" }] },
    { id: "inHand", name: "Hands / unarmed", capacity: 1,
      items: [{ id: 5, name: "Fists" }] },
    { id: "equipment", name: "Equipment", capacity: 1,
      items: [{ id: 6, name: "Knife" }] },
    { id: "explosives", name: "Explosives", capacity: 1,
      items: [{ id: 7, name: " Molotov" }] },
    { id: "binoculars", name: "Binoculars", capacity: 1,
      items: [{ id: 7, name: "Binoculars" }] },
  ],
};

export async function getInventory() {
  if (USE_MOCK) return structuredClone(mockData);
  const res = await fetch("/api/inventory");
  return res.json();
}