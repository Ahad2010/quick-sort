export type UnitCategory = "length" | "weight" | "temperature";

export type UnitDef = { id: string; label: string };

export const UNIT_CATEGORIES: Record<UnitCategory, { label: string; units: UnitDef[] }> = {
  length: {
    label: "Length",
    units: [
      { id: "mm", label: "Millimetres (mm)" },
      { id: "cm", label: "Centimetres (cm)" },
      { id: "m", label: "Metres (m)" },
      { id: "km", label: "Kilometres (km)" },
      { id: "in", label: "Inches (in)" },
      { id: "ft", label: "Feet (ft)" },
      { id: "yd", label: "Yards (yd)" },
      { id: "mi", label: "Miles (mi)" },
    ],
  },
  weight: {
    label: "Weight",
    units: [
      { id: "mg", label: "Milligrams (mg)" },
      { id: "g", label: "Grams (g)" },
      { id: "kg", label: "Kilograms (kg)" },
      { id: "oz", label: "Ounces (oz)" },
      { id: "lb", label: "Pounds (lb)" },
    ],
  },
  temperature: {
    label: "Temperature",
    units: [
      { id: "c", label: "Celsius (°C)" },
      { id: "f", label: "Fahrenheit (°F)" },
      { id: "k", label: "Kelvin (K)" },
    ],
  },
};

/** Metres per unit, for length. */
const LENGTH_TO_M: Record<string, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mi: 1609.344,
};

/** Grams per unit, for weight. */
const WEIGHT_TO_G: Record<string, number> = {
  mg: 0.001,
  g: 1,
  kg: 1000,
  oz: 28.349523125,
  lb: 453.59237,
};

function celsiusFrom(value: number, unit: string): number {
  if (unit === "c") return value;
  if (unit === "f") return ((value - 32) * 5) / 9;
  return value - 273.15; // k
}

function celsiusTo(celsius: number, unit: string): number {
  if (unit === "c") return celsius;
  if (unit === "f") return (celsius * 9) / 5 + 32;
  return celsius + 273.15; // k
}

/** Converts a value between two units of the same category. Throws if the units don't belong to that category. */
export function convertUnit(category: UnitCategory, value: number, from: string, to: string): number {
  if (!Number.isFinite(value)) {
    throw new Error("Enter a number to convert.");
  }
  if (category === "temperature") {
    const valid = UNIT_CATEGORIES.temperature.units.map((u) => u.id);
    if (!valid.includes(from) || !valid.includes(to)) {
      throw new Error("Unknown temperature unit.");
    }
    return celsiusTo(celsiusFrom(value, from), to);
  }
  const table = category === "length" ? LENGTH_TO_M : WEIGHT_TO_G;
  if (!(from in table) || !(to in table)) {
    throw new Error("Unknown unit.");
  }
  const base = value * table[from];
  return base / table[to];
}
