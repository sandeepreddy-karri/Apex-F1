import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CarSVG from "@/components/CarSVG";
import Footer from "@/components/Footer";
import { TEAMS, TEAMS_META } from "@/data/teams";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TEAMS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = TEAMS.find((x) => x.slug === slug);
  return t ? { title: `${t.name} — APEX`, description: t.intro } : {};
}

export default async function TeamPage({ params }: Props) {
  const { slug } = await params;
  const t = TEAMS.find((x) => x.slug === slug);
  if (!t) notFound();
  const idx = TEAMS.indexOf(t);
  const next = TEAMS[(idx + 1) % TEAMS.length];

  return (
    <>
      <main id="main" className="carbon relative min-h-screen px-5 pb-24 pt-10 md:px-10" style={{ background: `radial-gradient(ellipse at 80% 10%, ${t.color}33, transparent 55%), #08080b` }}>
        <div className="mx-auto max-w-[1300px]">
          <Link href="/#teams" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-silver/70 hover:text-white">
            <ArrowLeft size={16} /> All teams
          </Link>
          <p className="eyebrow mt-12" style={{ color: t.color }}>{TEAMS_META.season} grid · {t.base}</p>
          <h1 className="display mt-3 text-[clamp(3rem,10vw,9rem)]">{t.name}</h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <CarSVG color={t.color} className="w-full" />
              <p className="font-mono text-[0.55rem] uppercase tracking-widest text-silver/40">Illustration in team colours · not the official livery</p>
            </div>
            <div>
              <p className="text-xl text-silver/90">{t.intro}</p>
              <h2 className="eyebrow mt-8">Drivers</h2>
              <ul className="mt-3 space-y-2">
                {t.drivers.map((d) => (
                  <li key={d} className="display border-l-4 pl-4 text-3xl" style={{ borderColor: t.color }}>{d}</li>
                ))}
              </ul>
              <h2 className="eyebrow mt-8">Championship history &amp; heritage</h2>
              <ul className="mt-3 space-y-2 text-silver/85">
                {t.history.map((h) => <li key={h}>— {h}</li>)}
              </ul>
              <p className="mt-8 border border-line bg-white/5 p-3 text-xs text-silver/60">{TEAMS_META.asOf}. Rosters change — verify before relying on them.</p>
            </div>
          </div>
          <Link href={`/teams/${next.slug}`} className="btn-red mt-14">Next team: {next.short}</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
