// EDIT ME: rosters change every season. This is a SAMPLE dataset (best-effort for the 2026 grid).
// Update `TEAMS_META.asOf` and the entries below when the grid changes; the UI reads everything from here.
export const TEAMS_META = {
  season: 2026,
  asOf: "Sample data — confirm against formula1.com before relying on it",
};

export type Team = {
  slug: string;
  name: string;
  short: string;
  color: string;
  base: string;
  drivers: string[];
  intro: string;
  history: string[];
};

export const TEAMS: Team[] = [
  {
    slug: "ferrari",
    name: "Scuderia Ferrari",
    short: "FER",
    color: "#e8002d",
    base: "Maranello, Italy",
    drivers: ["Charles Leclerc", "Lewis Hamilton"],
    intro:
      "The oldest and most storied team in Formula 1, and the only one to have competed in every season of the World Championship since 1950.",
    history: [
      "Competed in the very first World Championship season in 1950.",
      "Holds the record for the most Constructors' Championships.",
      "Home of Schumacher's five consecutive titles in the early 2000s.",
    ],
  },
  {
    slug: "mclaren",
    name: "McLaren",
    short: "MCL",
    color: "#ff8000",
    base: "Woking, United Kingdom",
    drivers: ["Lando Norris", "Oscar Piastri"],
    intro:
      "A British racing institution founded by Bruce McLaren, famed for innovation and for the Senna–Prost era of dominance.",
    history: [
      "Founded in 1963 by New Zealander Bruce McLaren.",
      "Multiple Constructors' titles across the 1970s, 80s, 90s and the 2020s.",
      "Home to legends such as Senna, Prost, Hunt, Häkkinen and Hamilton.",
    ],
  },
  {
    slug: "mercedes",
    name: "Mercedes-AMG Petronas",
    short: "MER",
    color: "#27f4d2",
    base: "Brackley, United Kingdom",
    drivers: ["George Russell", "Kimi Antonelli"],
    intro:
      "Defined the hybrid era with an unprecedented run of Constructors' Championships from 2014 onwards.",
    history: [
      "Raced as a works team in the 1950s with Fangio and Moss.",
      "Returned as a full works team in 2010.",
      "Won eight consecutive Constructors' titles from 2014 to 2021.",
    ],
  },
  {
    slug: "red-bull",
    name: "Oracle Red Bull Racing",
    short: "RBR",
    color: "#3671c6",
    base: "Milton Keynes, United Kingdom",
    drivers: ["Max Verstappen", "Isack Hadjar"],
    intro:
      "A team built on bold engineering under Adrian Newey, rising from newcomers in 2005 to multiple World Champions.",
    history: [
      "Entered Formula 1 in 2005 after buying the Jaguar team.",
      "Four consecutive Drivers' titles with Sebastian Vettel (2010–2013).",
      "Dominant ground-effect era seasons with Max Verstappen.",
    ],
  },
  {
    slug: "aston-martin",
    name: "Aston Martin",
    short: "AMR",
    color: "#229971",
    base: "Silverstone, United Kingdom",
    drivers: ["Fernando Alonso", "Lance Stroll"],
    intro:
      "A British marque that returned to the grid in 2021, investing heavily in a new factory and wind tunnel.",
    history: [
      "Raced briefly in 1959–1960 before returning in 2021.",
      "Developed from the Jordan, Midland, Force India and Racing Point lineage.",
      "Podium run with Fernando Alonso in 2023.",
    ],
  },
  {
    slug: "alpine",
    name: "BWT Alpine",
    short: "ALP",
    color: "#0093cc",
    base: "Enstone, United Kingdom",
    drivers: ["Pierre Gasly", "Franco Colapinto"],
    intro:
      "The French manufacturer's team, based at the historic Enstone factory with roots going back to Toleman and Benetton.",
    history: [
      "Enstone heritage includes the Benetton and Renault title-winning eras.",
      "Alonso's 2005 and 2006 titles came with this factory.",
      "Rebranded as Alpine for 2021.",
    ],
  },
  {
    slug: "williams",
    name: "Atlassian Williams",
    short: "WIL",
    color: "#64c4ff",
    base: "Grove, United Kingdom",
    drivers: ["Alex Albon", "Carlos Sainz"],
    intro:
      "One of the great independent teams, founded by Sir Frank Williams, with a golden age through the 1980s and 90s.",
    history: [
      "Founded by Frank Williams and Patrick Head in 1977.",
      "Nine Constructors' Championships, mainly in the 1980s and 1990s.",
      "Champions include Alan Jones, Nelson Piquet, Nigel Mansell, Alain Prost and Damon Hill.",
    ],
  },
  {
    slug: "racing-bulls",
    name: "Visa Cash App Racing Bulls",
    short: "RB",
    color: "#6692ff",
    base: "Faenza, Italy",
    drivers: ["Liam Lawson", "Arvid Lindblad"],
    intro:
      "Red Bull's sister team, long established as a proving ground for the next generation of drivers.",
    history: [
      "Evolved from Minardi and later Toro Rosso.",
      "Gave Max Verstappen and Sebastian Vettel their first F1 breaks.",
      "Scored its famous win at Monza in 2008 as Toro Rosso.",
    ],
  },
  {
    slug: "audi",
    name: "Audi F1 Team",
    short: "AUD",
    color: "#f50537",
    base: "Hinwil, Switzerland",
    drivers: ["Nico Hülkenberg", "Gabriel Bortoleto"],
    intro:
      "The German manufacturer's works entry, built on the Sauber operation, arriving with the 2026 power unit regulations.",
    history: [
      "Takes over the Sauber team, which entered F1 in 1993.",
      "Debuts as a works manufacturer for the 2026 season.",
      "Building its own power unit for the new regulations.",
    ],
  },
  {
    slug: "haas",
    name: "TGR Haas F1 Team",
    short: "HAA",
    color: "#b6babd",
    base: "Kannapolis, USA",
    drivers: ["Esteban Ocon", "Oliver Bearman"],
    intro:
      "The only American-founded team on the grid for years, built on a close partnership with Ferrari.",
    history: [
      "Founded by Gene Haas and entered F1 in 2016.",
      "Scored points in its very first race in Australia 2016.",
      "Closely tied to Ferrari for power units and technical parts.",
    ],
  },
  {
    slug: "cadillac",
    name: "Cadillac F1 Team",
    short: "CAD",
    color: "#a0a8b8",
    base: "Fishers, USA",
    drivers: ["Sergio Pérez", "Valtteri Bottas"],
    intro:
      "The newest team on the grid, an American entry from General Motors that joins the sport for 2026.",
    history: [
      "Approved as the eleventh team on the grid.",
      "Backed by the General Motors and TWG Global partnership.",
      "Launches with experienced race winners to anchor its first season.",
    ],
  },
];
