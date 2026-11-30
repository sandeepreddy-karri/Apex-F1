// Layouts are STYLISED illustrations in a 400x260 box — recognisable in spirit, not to scale.
export type Circuit = {
  id: string;
  short: string;
  name: string;
  place: string;
  country: string;
  length: string;
  corners: number;
  path: string;
  hue: string;
  character: string;
  highlights: string[];
};

export const CIRCUITS: Circuit[] = [
  {
    id: "monaco",
    short: "Monaco",
    name: "Circuit de Monaco",
    place: "Monte Carlo",
    country: "Monaco",
    length: "3.337 km",
    corners: 19,
    hue: "#ff5a36",
    character: "Tight street circuit where qualifying is nearly everything and mistakes meet barriers.",
    highlights: ["Hosted the first Monaco Grand Prix in 1929", "Part of the Formula 1 calendar since 1950", "Home of the Fairmont hairpin and the harbour-side tunnel"],
    path: "M60,200 L130,150 L170,160 L230,100 L300,70 L340,90 L320,120 L270,130 L260,160 L300,190 L240,220 L120,225 Z",
  },
  {
    id: "silverstone",
    short: "Silverstone",
    name: "Silverstone Circuit",
    place: "Silverstone",
    country: "United Kingdom",
    length: "5.891 km",
    corners: 18,
    hue: "#3fa7ff",
    character: "A high-speed classic with flowing corners such as Maggots, Becketts and Chapel.",
    highlights: ["Hosted the very first World Championship race in 1950", "Built on a former RAF airfield", "Fast, sweeping esses test aerodynamics"],
    path: "M80,180 L120,120 L200,110 L260,70 L340,80 L350,130 L300,150 L270,200 L200,220 L140,230 Z",
  },
  {
    id: "monza",
    short: "Monza",
    name: "Autodromo Nazionale Monza",
    place: "Monza",
    country: "Italy",
    length: "5.793 km",
    corners: 11,
    hue: "#ff2d4a",
    character: "The Temple of Speed: long straights, heavy braking and low-downforce setups.",
    highlights: ["One of the fastest circuits on the calendar", "Passionate Tifosi fill the grandstands", "On the calendar almost every year since 1950"],
    path: "M60,200 L60,90 Q60,60 90,60 L300,60 Q340,60 340,100 L340,130 L260,150 L330,170 L330,210 Q330,230 300,230 L100,230 Q60,230 60,200 Z",
  },
  {
    id: "spa",
    short: "Spa-Francorchamps",
    name: "Circuit de Spa-Francorchamps",
    place: "Stavelot",
    country: "Belgium",
    length: "7.004 km",
    corners: 19,
    hue: "#7dff9e",
    character: "The longest circuit on the calendar, with Eau Rouge and Raidillon and famously unpredictable weather.",
    highlights: ["Eau Rouge–Raidillon is one of motorsport's iconic corners", "Weather can differ across the track", "Host of F1 races since 1950"],
    path: "M50,200 L90,120 L130,60 L200,50 L250,90 L330,110 L350,160 L290,200 L220,170 L170,210 L100,230 Z",
  },
  {
    id: "suzuka",
    short: "Suzuka",
    name: "Suzuka International Racing Course",
    place: "Suzuka",
    country: "Japan",
    length: "5.807 km",
    corners: 18,
    hue: "#ff6b9d",
    character: "A technical figure-of-eight where the track crosses itself over a bridge.",
    highlights: ["The only figure-of-eight layout on the calendar", "Famous for the S Curves and 130R", "Title deciders have been staged here"],
    path: "M70,190 C70,120 150,90 200,130 C250,170 300,150 330,100 C360,50 310,40 270,70 C230,100 190,170 150,200 C110,230 70,230 70,190 Z",
  },
  {
    id: "cota",
    short: "Circuit of the Americas",
    name: "Circuit of the Americas",
    place: "Austin, Texas",
    country: "United States",
    length: "5.513 km",
    corners: 20,
    hue: "#ffb347",
    character: "A modern track borrowing famous corners from other circuits, with a steep climb to Turn 1.",
    highlights: ["Opened in 2012", "Uphill run to the first corner", "A long back straight leading into a hairpin"],
    path: "M60,200 L80,100 L120,60 L180,90 L160,140 L230,120 L300,60 L350,110 L300,170 L250,160 L260,210 L180,230 Z",
  },
  {
    id: "singapore",
    short: "Singapore",
    name: "Marina Bay Street Circuit",
    place: "Singapore",
    country: "Singapore",
    length: "4.940 km",
    corners: 19,
    hue: "#c77dff",
    character: "A hot, humid night race under floodlights through the city streets.",
    highlights: ["Staged the first Formula 1 night race in 2008", "Physically demanding with little respite", "Safety cars are a frequent factor"],
    path: "M70,210 L70,150 L130,150 L130,100 L200,100 L200,60 L300,60 L300,110 L350,110 L350,200 L260,200 L260,160 L200,160 L200,210 Z",
  },
  {
    id: "yas-marina",
    short: "Yas Marina",
    name: "Yas Marina Circuit",
    place: "Abu Dhabi",
    country: "United Arab Emirates",
    length: "5.281 km",
    corners: 16,
    hue: "#38f5d0",
    character: "A twilight race by the marina, long a season finale, with a hotel the track passes through.",
    highlights: ["Often the final race of the season", "Day-to-night twilight race", "Layout revised in 2021 to encourage overtaking"],
    path: "M60,200 L60,110 L130,110 L180,60 L260,60 L300,110 L340,110 L340,170 L280,170 L250,210 L180,200 L140,230 L90,230 Z",
  },
  {
    id: "interlagos",
    short: "Interlagos",
    name: "Autódromo José Carlos Pace",
    place: "São Paulo",
    country: "Brazil",
    length: "4.309 km",
    corners: 15,
    hue: "#ffd800",
    character: "A short, anti-clockwise lap with big elevation changes and a famously passionate crowd.",
    highlights: ["Known as Interlagos", "Anti-clockwise layout with a long uphill start/finish straight", "Host of many dramatic championship deciders"],
    path: "M80,200 L100,120 L170,80 L250,90 L320,70 L350,120 L300,150 L250,140 L230,190 L150,220 Z",
  },
];

export const GENERIC_PATH = "M70,190 C60,110 140,70 210,100 C270,126 300,90 330,110 C370,140 330,210 260,215 C200,220 160,190 120,215 C90,232 72,214 70,190 Z";
