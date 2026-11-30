import { SAMPLE_RACES, type Race } from "@/data/races";

export type CalendarResult = { races: Race[]; source: "live" | "sample"; note: string };

const REGION: Record<string, Race["region"]> = {
  Australia: "Oceania", "New Zealand": "Oceania",
  China: "Asia", Japan: "Asia", Singapore: "Asia", Azerbaijan: "Asia", Korea: "Asia", India: "Asia",
  Bahrain: "Middle East", "Saudi Arabia": "Middle East", UAE: "Middle East", Qatar: "Middle East", "United Arab Emirates": "Middle East",
  USA: "Americas", "United States": "Americas", Canada: "Americas", Mexico: "Americas", Brazil: "Americas", Argentina: "Americas",
  "South Africa": "Africa", Morocco: "Africa",
};

type ApiRace = {
  round: string;
  raceName: string;
  date: string;
  time?: string;
  Circuit: { circuitId: string; circuitName: string; Location: { locality: string; country: string } };
  FirstPractice?: { date: string; time?: string };
  SecondPractice?: { date: string; time?: string };
  ThirdPractice?: { date: string; time?: string };
  Qualifying?: { date: string; time?: string };
  Sprint?: { date: string; time?: string };
  SprintQualifying?: { date: string; time?: string };
};

const CIRCUIT_IDS: Record<string, string> = {
  monaco: "monaco", silverstone: "silverstone", monza: "monza", spa: "spa", suzuka: "suzuka",
  americas: "cota", marina_bay: "singapore", yas_marina: "yas-marina", interlagos: "interlagos",
};

const iso = (x?: { date: string; time?: string }) => (x ? `${x.date}T${x.time ?? "12:00:00Z"}` : "");

async function fetchSeason(year: string | number): Promise<Race[]> {
  const res = await fetch(`https://api.jolpi.ca/ergast/f1/${year}.json`, { cache: "no-store" });
  if (!res.ok) throw new Error(String(res.status));
  const json = await res.json();
  const list: ApiRace[] = json?.MRData?.RaceTable?.Races ?? [];
  return list.map((r) => {
    const sessions = (
      [
        ["Practice 1", r.FirstPractice],
        ["Sprint Qualifying", r.SprintQualifying],
        ["Practice 2", r.SecondPractice],
        ["Sprint", r.Sprint],
        ["Practice 3", r.ThirdPractice],
        ["Qualifying", r.Qualifying],
        ["Race", { date: r.date, time: r.time }],
      ] as [string, { date: string; time?: string } | undefined][]
    )
      .filter(([, v]) => v)
      .map(([name, v]) => ({ name, start: iso(v) }));
    return {
      round: Number(r.round),
      name: r.raceName,
      circuit: r.Circuit.circuitName,
      circuitId: CIRCUIT_IDS[r.Circuit.circuitId],
      locality: r.Circuit.Location.locality,
      country: r.Circuit.Location.country,
      region: REGION[r.Circuit.Location.country] ?? "Europe",
      date: iso({ date: r.date, time: r.time }),
      tz: "UTC",
      sessions,
    };
  });
}

/** Tries live data for this and next season; falls back to the clearly-labelled sample file. */
export async function loadCalendar(): Promise<CalendarResult> {
  const now = Date.now();
  const year = new Date().getFullYear();
  try {
    for (const y of [year, year + 1]) {
      const races = await fetchSeason(y);
      if (races.some((r) => new Date(r.date).getTime() > now)) {
        return { races, source: "live", note: `Live schedule for ${y} from the Jolpica F1 API (times shown in your local time zone).` };
      }
    }
    throw new Error("no upcoming races published");
  } catch {
    return {
      races: SAMPLE_RACES,
      source: "sample",
      note: "SAMPLE DATASET — the live schedule API was unavailable or has no upcoming races yet, so these illustrative dates are NOT the official calendar.",
    };
  }
}
