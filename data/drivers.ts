// EDIT ME: add a driver by appending an object. Portraits are stylised monograms
// (no photos used, to avoid licensing issues); set `portrait` to a /public image path to use a real one.
export type Driver = {
  slug: string;
  name: string;
  nation: string;
  years: string;
  number: string;
  color: string;
  titles: number;
  titleYears: string;
  teams: string[];
  bio: string;
  highlights: string[];
  moments: string[];
  portrait?: string;
};

export const DRIVERS: Driver[] = [
  {
    slug: "schumacher",
    name: "Michael Schumacher",
    nation: "Germany",
    years: "1991–2012",
    number: "M",
    color: "#e8002d",
    titles: 7,
    titleYears: "1994, 1995, 2000–2004",
    teams: ["Jordan", "Benetton", "Ferrari", "Mercedes"],
    bio: "A relentless perfectionist who rewrote the sport's standards for fitness, preparation and team-building, turning Ferrari from underdog into a dynasty.",
    highlights: ["Seven World Championships", "91 Grand Prix victories", "Five consecutive titles with Ferrari"],
    moments: [
      "2000: Ended Ferrari's 21-year wait for a Drivers' title.",
      "2004: Won 13 of 18 races in a single season.",
    ],
  },
  {
    slug: "senna",
    name: "Ayrton Senna",
    nation: "Brazil",
    years: "1984–1994",
    number: "A",
    color: "#ffd800",
    titles: 3,
    titleYears: "1988, 1990, 1991",
    teams: ["Toleman", "Lotus", "McLaren", "Williams"],
    bio: "A qualifying genius and wet-weather master whose raw speed and intensity made him a global icon, remembered far beyond motorsport.",
    highlights: ["Three World Championships", "41 Grand Prix wins", "65 pole positions"],
    moments: [
      "1984 Monaco: A charge through the rain from 13th to the lead, in a Toleman.",
      "1993 Europe: A legendary first lap at Donington in the wet.",
    ],
  },
  {
    slug: "hamilton",
    name: "Lewis Hamilton",
    nation: "United Kingdom",
    years: "2007–present",
    number: "L",
    color: "#27f4d2",
    titles: 7,
    titleYears: "2008, 2014, 2015, 2017–2020",
    teams: ["McLaren", "Mercedes", "Ferrari"],
    bio: "A record-breaking champion who arrived in 2007 and became one of the most successful drivers ever, also a high-profile voice for change in the sport.",
    highlights: ["Seven World Championships", "More than 100 Grand Prix wins", "Record pole positions"],
    moments: [
      "2008 Brazil: Won his first title by taking fifth place on the final corner.",
      "2020: Equalled Schumacher's seven titles.",
    ],
  },
  {
    slug: "verstappen",
    name: "Max Verstappen",
    nation: "Netherlands",
    years: "2015–present",
    number: "33",
    color: "#3671c6",
    titles: 4,
    titleYears: "2021–2024",
    teams: ["Toro Rosso", "Red Bull Racing"],
    bio: "The youngest driver ever to start an F1 race at 17, known for aggressive, uncompromising racecraft and astonishing car control.",
    highlights: ["Four World Championships (2021–2024)", "Youngest Grand Prix winner at 18", "Record 19 wins in the 2023 season"],
    moments: [
      "2016 Spain: Won on his first race for Red Bull at 18.",
      "2021 Abu Dhabi: Clinched his first title on the final lap of the season.",
    ],
  },
  {
    slug: "alonso",
    name: "Fernando Alonso",
    nation: "Spain",
    years: "2001–present",
    number: "14",
    color: "#229971",
    titles: 2,
    titleYears: "2005, 2006",
    teams: ["Minardi", "Renault", "McLaren", "Ferrari", "Alpine", "Aston Martin"],
    bio: "A complete racer admired for his consistency, racecraft and longevity, still competing more than two decades after his debut.",
    highlights: ["Two World Championships", "Record number of Grand Prix starts", "Won with Renault, Ferrari and McLaren"],
    moments: [
      "2005: Ended Schumacher's run of titles and became the youngest champion at the time.",
      "2023: Returned to the podium repeatedly with Aston Martin.",
    ],
  },
  {
    slug: "lauda",
    name: "Niki Lauda",
    nation: "Austria",
    years: "1971–1985",
    number: "N",
    color: "#c8102e",
    titles: 3,
    titleYears: "1975, 1977, 1984",
    teams: ["March", "BRM", "Ferrari", "Brabham", "McLaren"],
    bio: "A cool, analytical champion whose comeback after a near-fatal crash in 1976 became one of sport's greatest stories.",
    highlights: ["Three World Championships", "Won titles for Ferrari and McLaren", "Later a leading figure at Mercedes"],
    moments: [
      "1976 Nürburgring: Survived a fiery crash and returned to race within six weeks.",
      "1984: Won his third title by just half a point over team-mate Alain Prost.",
    ],
  },
  {
    slug: "vettel",
    name: "Sebastian Vettel",
    nation: "Germany",
    years: "2007–2022",
    number: "5",
    color: "#3671c6",
    titles: 4,
    titleYears: "2010–2013",
    teams: ["BMW Sauber", "Toro Rosso", "Red Bull Racing", "Ferrari", "Aston Martin"],
    bio: "A precise, fast champion who took four straight titles with Red Bull, later an advocate for sustainability and the sport's future.",
    highlights: ["Four consecutive World Championships", "53 Grand Prix wins", "Youngest champion of his time in 2010"],
    moments: [
      "2008 Monza: Won in the rain with Toro Rosso, a first for the small team.",
      "2013: Won the final nine races of the season.",
    ],
  },
];
