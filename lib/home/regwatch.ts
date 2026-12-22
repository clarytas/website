// Data for the "Regulatory Map & Watch" globe on the homepage.
// Each step is one regulatory change: where the globe turns, which countries light up, and pins.
// Country names must match the names in public/data/world-110m.json (Natural Earth 110m).

const EU = [
  "Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czechia", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary",
  "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Netherlands", "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden",
];

export type RegStep = { lon: number; lat: number; tag: string; place: string; hi: string[]; col: string; pins: number[][] };

export const REG_STEPS: RegStep[] = [
  { lon: 14, lat: 22, tag: "FATF · OCT 30, 2026", place: "Removed from the gray list", hi: ["Bulgaria", "Dem. Rep. Congo", "Côte d'Ivoire"], col: "#22C55E", pins: [[25.3, 42.7], [7.42, 43.73], [23.6, -2.9], [-5.5, 7.5]] },
  { lon: -38, lat: 18, tag: "EU LIST · JAN 29, 2026", place: "Added to the EU high-risk list", hi: ["Bolivia", "Russia"], col: "#7C3AED", pins: [[-64.7, -16.7], [-64.6, 18.4], [37.6, 55.7]] },
  { lon: 12, lat: 46, tag: "EU AMLR · JUL 10, 2027", place: "One AML rulebook for the EU", hi: EU, col: "#5E8BFF", pins: [[8.68, 50.11]] },
  { lon: 22, lat: 40, tag: "DIR. 2024/1260 · NOV 23, 2026", place: "Asset recovery: transposition deadline", hi: EU, col: "#22B8D6", pins: [[4.35, 50.85]] },
  { lon: -4, lat: 50, tag: "UK · SEP 1, 2025", place: "Failure to prevent fraud", hi: ["United Kingdom"], col: "#F0A030", pins: [[-0.13, 51.5]] },
];

// Base colours on the globe (FATF black/gray lists and EU high-risk list).
export const BASE_RISK: Record<string, string> = {};
const put = (c: string, l: string[]) => l.forEach((n) => (BASE_RISK[n] = c));
put("#C0392B", ["Iran", "North Korea"]);
put("#DC2626", ["Myanmar"]);
put("#F0A030", ["Angola", "Bosnia and Herz.", "Iraq", "Kuwait", "Papua New Guinea"]);
put("#7C3AED", ["Afghanistan", "Algeria", "Namibia", "Russia", "Trinidad and Tobago", "Vanuatu", "Dem. Rep. Congo", "Côte d'Ivoire", "Bolivia"]);
