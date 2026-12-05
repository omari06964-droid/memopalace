import { createContext, useContext } from "react";
import useLocalStorage from "./useLocalStorage.js";

const PalaceContext = createContext();

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const starter = [
  {
    id: "demo",
    name: "My Home (Example)",
    emoji: "🏠",
    stats: { best: 0, attempts: 0 },
    stations: [
      {
        id: "s1",
        place: "Front door",
        item: "Hola = Hello",
        image: "A giant man in a sombrero blocks the door and shouts HOLA at you",
      },
      {
        id: "s2",
        place: "Sofa",
        item: "Gracias = Thank you",
        image: "A grumpy cat on the sofa hands you a gift and says gracias",
      },
      {
        id: "s3",
        place: "Fridge",
        item: "Agua = Water",
        image: "A waterfall pours out of the fridge door and floods the kitchen",
      },
    ],
  },
];

export function PalaceProvider({ children }) {
  const [palaces, setPalaces] = useLocalStorage("memopalace_data_v2", starter);

  const getPalace = (id) => palaces.find((p) => p.id === id);

  const addPalace = (name, emoji) => {
    const palace = {
      id: uid(),
      name,
      emoji,
      stats: { best: 0, attempts: 0 },
      stations: [],
    };
    setPalaces((prev) => [palace, ...prev]);
    return palace.id;
  };

  const deletePalace = (id) => {
    setPalaces((prev) => prev.filter((p) => p.id !== id));
  };

  const addStation = (palaceId, station) => {
    setPalaces((prev) =>
      prev.map((p) =>
        p.id === palaceId
          ? { ...p, stations: [...p.stations, { ...station, id: uid() }] }
          : p
      )
    );
  };

  const deleteStation = (palaceId, stationId) => {
    setPalaces((prev) =>
      prev.map((p) =>
        p.id === palaceId
          ? { ...p, stations: p.stations.filter((s) => s.id !== stationId) }
          : p
      )
    );
  };

  const saveResult = (palaceId, percent) => {
    setPalaces((prev) =>
      prev.map((p) =>
        p.id === palaceId
          ? {
              ...p,
              stats: {
                best: Math.max(p.stats.best, percent),
                attempts: p.stats.attempts + 1,
              },
            }
          : p
      )
    );
  };

  return (
    <PalaceContext.Provider
      value={{ palaces, getPalace, addPalace, deletePalace, addStation, deleteStation, saveResult }}
    >
      {children}
    </PalaceContext.Provider>
  );
}

export function usePalaces() {
  return useContext(PalaceContext);
}