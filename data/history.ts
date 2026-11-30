export type Era = "golden" | "wings" | "turbo" | "modern" | "hybrid";

export type Milestone = {
  year: number;
  era: Era;
  title: string;
  text: string;
  tags: string[];
};

export const ERA_LABEL: Record<Era, string> = {
  golden: "The Golden Era",
  wings: "Wings & Ground Effect",
  turbo: "The Turbo Era",
  modern: "The Modern Era",
  hybrid: "The Hybrid Era",
};

export const HISTORY: Milestone[] = [
  {
    year: 1950,
    era: "golden",
    title: "The World Championship begins",
    text: "The first Formula 1 World Championship race takes place at Silverstone. Giuseppe Farina in an Alfa Romeo becomes the first champion.",
    tags: ["Silverstone", "Alfa Romeo", "Farina"],
  },
  {
    year: 1957,
    era: "golden",
    title: "Fangio's masterpiece",
    text: "Juan Manuel Fangio wins his fifth title, a record that stood for decades, capped by a legendary comeback drive at the Nürburgring.",
    tags: ["Fangio", "Maserati", "Nürburgring"],
  },
  {
    year: 1959,
    era: "golden",
    title: "The mid-engine revolution",
    text: "Cooper's rear-engined cars win the title and permanently change car design across the grid.",
    tags: ["Cooper", "Brabham", "Innovation"],
  },
  {
    year: 1968,
    era: "wings",
    title: "Wings arrive",
    text: "Aerodynamic wings appear on F1 cars, starting an engineering arms race that never stopped.",
    tags: ["Aero", "Lotus", "Ferrari"],
  },
  {
    year: 1976,
    era: "wings",
    title: "Hunt vs Lauda",
    text: "A season of fire, rain and rivalry ends with James Hunt beating Niki Lauda to the title by a single point.",
    tags: ["Hunt", "Lauda", "Fuji"],
  },
  {
    year: 1978,
    era: "wings",
    title: "Ground-effect dominance",
    text: "Lotus's ground-effect car sucks itself to the road, creating immense downforce and reshaping the sport.",
    tags: ["Lotus 79", "Downforce"],
  },
  {
    year: 1977,
    era: "turbo",
    title: "The turbo era begins",
    text: "Renault enters with a turbocharged engine. Within a decade, turbos produce well over 1,000 horsepower in qualifying trim.",
    tags: ["Renault", "Turbo", "Power"],
  },
  {
    year: 1988,
    era: "turbo",
    title: "Senna vs Prost",
    text: "McLaren's superstar pairing fight one of the sport's fiercest rivalries, with Senna taking his first title.",
    tags: ["Senna", "Prost", "McLaren"],
  },
  {
    year: 1994,
    era: "modern",
    title: "Imola and a safety revolution",
    text: "A tragic weekend at Imola, including the death of Ayrton Senna, triggers sweeping safety reforms that continue today.",
    tags: ["Senna", "Safety", "Imola"],
  },
  {
    year: 2000,
    era: "modern",
    title: "The Ferrari dynasty",
    text: "Michael Schumacher ends Ferrari's 21-year wait and begins a run of five straight Drivers' titles.",
    tags: ["Schumacher", "Ferrari"],
  },
  {
    year: 2008,
    era: "modern",
    title: "A last-corner title",
    text: "Lewis Hamilton clinches his first championship on the final corner of the final race in Brazil.",
    tags: ["Hamilton", "Interlagos"],
  },
  {
    year: 2014,
    era: "hybrid",
    title: "Hybrid power units",
    text: "1.6-litre V6 turbo hybrid power units arrive, combining a combustion engine with powerful energy-recovery systems.",
    tags: ["Hybrid", "ERS", "Mercedes"],
  },
  {
    year: 2022,
    era: "hybrid",
    title: "Ground effect returns",
    text: "A major regulation overhaul brings back ground-effect aerodynamics, designed to allow cars to follow each other more closely.",
    tags: ["Regulations", "Ground effect"],
  },
  {
    year: 2026,
    era: "hybrid",
    title: "A new power-unit era",
    text: "New regulations introduce a much greater share of electrical power, fully sustainable fuels and active aerodynamics on lighter cars.",
    tags: ["Regulations", "Sustainable fuel", "Active aero"],
  },
];
