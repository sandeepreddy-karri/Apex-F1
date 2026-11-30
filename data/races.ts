// SAMPLE DATASET — illustrative dates only, NOT the official schedule.
// The Calendar component first tries the public Jolpica (Ergast-compatible) API and only
// falls back to this file if that is unavailable or returns no upcoming races.
// Edit/replace these entries when the official calendar is published.
export type Race = {
  round: number;
  name: string;
  circuit: string;
  circuitId?: string; // matches data/circuits.ts when we have a layout
  locality: string;
  country: string;
  region: "Europe" | "Asia" | "Middle East" | "Americas" | "Oceania" | "Africa";
  date: string; // ISO, UTC
  tz: string; // IANA tz of the venue
  sessions?: { name: string; start: string }[];
};

export const SAMPLE_META = {
  label: "Sample dataset — dates are illustrative, not the official schedule",
};

const s = (d: string, offsets: [string, number, number][]) =>
  offsets.map(([name, dayShift, hour]) => {
    const t = new Date(d);
    t.setUTCDate(t.getUTCDate() + dayShift);
    t.setUTCHours(hour, 0, 0, 0);
    return { name, start: t.toISOString() };
  });

const std = (d: string) =>
  s(d, [["Practice 1", -2, 11], ["Practice 2", -2, 15], ["Practice 3", -1, 11], ["Qualifying", -1, 15], ["Race", 0, 14]]);

export const SAMPLE_RACES: Race[] = [
  { round: 1, name: "Australian Grand Prix", circuit: "Albert Park Circuit", locality: "Melbourne", country: "Australia", region: "Oceania", date: "2027-03-14T05:00:00Z", tz: "Australia/Melbourne" },
  { round: 2, name: "Chinese Grand Prix", circuit: "Shanghai International Circuit", locality: "Shanghai", country: "China", region: "Asia", date: "2027-03-21T07:00:00Z", tz: "Asia/Shanghai" },
  { round: 3, name: "Japanese Grand Prix", circuit: "Suzuka International Racing Course", circuitId: "suzuka", locality: "Suzuka", country: "Japan", region: "Asia", date: "2027-04-04T05:00:00Z", tz: "Asia/Tokyo" },
  { round: 4, name: "Bahrain Grand Prix", circuit: "Bahrain International Circuit", locality: "Sakhir", country: "Bahrain", region: "Middle East", date: "2027-04-18T15:00:00Z", tz: "Asia/Bahrain" },
  { round: 5, name: "Miami Grand Prix", circuit: "Miami International Autodrome", locality: "Miami", country: "United States", region: "Americas", date: "2027-05-02T20:00:00Z", tz: "America/New_York" },
  { round: 6, name: "Monaco Grand Prix", circuit: "Circuit de Monaco", circuitId: "monaco", locality: "Monte Carlo", country: "Monaco", region: "Europe", date: "2027-05-23T13:00:00Z", tz: "Europe/Monaco" },
  { round: 7, name: "Canadian Grand Prix", circuit: "Circuit Gilles Villeneuve", locality: "Montréal", country: "Canada", region: "Americas", date: "2027-06-06T18:00:00Z", tz: "America/Toronto" },
  { round: 8, name: "British Grand Prix", circuit: "Silverstone Circuit", circuitId: "silverstone", locality: "Silverstone", country: "United Kingdom", region: "Europe", date: "2027-07-11T14:00:00Z", tz: "Europe/London" },
  { round: 9, name: "Belgian Grand Prix", circuit: "Circuit de Spa-Francorchamps", circuitId: "spa", locality: "Stavelot", country: "Belgium", region: "Europe", date: "2027-07-25T13:00:00Z", tz: "Europe/Brussels" },
  { round: 10, name: "Italian Grand Prix", circuit: "Autodromo Nazionale Monza", circuitId: "monza", locality: "Monza", country: "Italy", region: "Europe", date: "2027-09-05T13:00:00Z", tz: "Europe/Rome" },
  { round: 11, name: "Singapore Grand Prix", circuit: "Marina Bay Street Circuit", circuitId: "singapore", locality: "Singapore", country: "Singapore", region: "Asia", date: "2027-09-19T12:00:00Z", tz: "Asia/Singapore" },
  { round: 12, name: "United States Grand Prix", circuit: "Circuit of the Americas", circuitId: "cota", locality: "Austin", country: "United States", region: "Americas", date: "2027-10-17T19:00:00Z", tz: "America/Chicago" },
  { round: 13, name: "São Paulo Grand Prix", circuit: "Autódromo José Carlos Pace", circuitId: "interlagos", locality: "São Paulo", country: "Brazil", region: "Americas", date: "2027-11-07T17:00:00Z", tz: "America/Sao_Paulo" },
  { round: 14, name: "Abu Dhabi Grand Prix", circuit: "Yas Marina Circuit", circuitId: "yas-marina", locality: "Abu Dhabi", country: "United Arab Emirates", region: "Middle East", date: "2027-11-28T13:00:00Z", tz: "Asia/Dubai" },
].map((r) => ({ ...r, sessions: std(r.date) })) as Race[];
