"use client";

import { useParams } from "next/navigation";
import { mockPlayer } from "@/data/mockPlayer";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import {
  BarChart3,
  FileText,
  GraduationCap,
  Target,
  Trophy,
  Zap,
} from "lucide-react";

const radarData = [
  { subject: "Tir", value: mockPlayer.radarScores.shooting, fullMark: 100 },
  { subject: "Défense", value: mockPlayer.radarScores.defense, fullMark: 100 },
  {
    subject: "Playmaking",
    value: mockPlayer.radarScores.playmaking,
    fullMark: 100,
  },
  {
    subject: "Athlétisme",
    value: mockPlayer.radarScores.athleticism,
    fullMark: 100,
  },
  {
    subject: "Rebond",
    value: mockPlayer.radarScores.rebounding,
    fullMark: 100,
  },
  {
    subject: "QI Basket",
    value: mockPlayer.radarScores.basketballIQ,
    fullMark: 100,
  },
];

export default function PlayerProfilePage() {
  const params = useParams();
  const id = params?.id as string;
  const player = mockPlayer; // En MVP on utilise toujours le mock

  if (!player) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-zinc-400">Joueur introuvable.</p>
      </div>
    );
  }

  const {
    firstName,
    lastName,
    age,
    position,
    height,
    weight,
    wingspan,
    comparisonPro,
    seasonStats,
    strengths,
    weaknesses,
    careerTimeline,
    advancedShooting,
    combine,
    medical,
    academic,
  } = player;

  return (
    <div className="space-y-8 pb-12">
      {/* Hero section */}
      <section className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <div
            className="relative flex h-48 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-zinc-700 to-zinc-800 sm:h-64 sm:w-44"
            aria-hidden
          >
            <span className="text-5xl font-bold text-amber-500/80 sm:text-6xl">
              {firstName[0]}
              {lastName[0]}
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {firstName} {lastName}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">{position}</Badge>
              <Badge variant="secondary">{age} ans</Badge>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-4">
              <div>
                <dt className="text-zinc-500">Taille</dt>
                <dd className="font-medium text-zinc-100">{height}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Poids</dt>
                <dd className="font-medium text-zinc-100">{weight}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Envergure</dt>
                <dd className="font-medium text-zinc-100">{wingspan}</dd>
              </div>
            </dl>
            <div className="mt-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2">
              <p className="text-sm font-medium text-amber-400">
                Style similaire à : <span className="text-amber-300">{comparisonPro}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="flex w-full flex-wrap gap-1 bg-zinc-900 sm:flex-nowrap">
          <TabsTrigger value="overview" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            Aperçu
          </TabsTrigger>
          <TabsTrigger value="scouting" className="gap-2">
            <FileText className="h-4 w-4" />
            Scouting Report
          </TabsTrigger>
          <TabsTrigger value="career" className="gap-2">
            <Trophy className="h-4 w-4" />
            CV & Parcours
          </TabsTrigger>
          <TabsTrigger value="shooting" className="gap-2">
            <Target className="h-4 w-4" />
            Shooting & Analytics
          </TabsTrigger>
          <TabsTrigger value="athletic" className="gap-2">
            <Zap className="h-4 w-4" />
            Athlétique & Académique
          </TabsTrigger>
        </TabsList>

        {/* Tab: Aperçu (Overview) */}
        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Stats de base — Saison en cours</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <li className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-xs text-zinc-500">PTS</span>
                    <p className="text-2xl font-bold text-amber-500">
                      {seasonStats.pts}
                    </p>
                  </li>
                  <li className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-xs text-zinc-500">REB</span>
                    <p className="text-2xl font-bold text-zinc-100">
                      {seasonStats.reb}
                    </p>
                  </li>
                  <li className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-xs text-zinc-500">AST</span>
                    <p className="text-2xl font-bold text-zinc-100">
                      {seasonStats.ast}
                    </p>
                  </li>
                  <li className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-xs text-zinc-500">STL</span>
                    <p className="text-2xl font-bold text-zinc-100">
                      {seasonStats.stl}
                    </p>
                  </li>
                  <li className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-xs text-zinc-500">BLK</span>
                    <p className="text-2xl font-bold text-zinc-100">
                      {seasonStats.blk}
                    </p>
                  </li>
                  <li className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-xs text-zinc-500">FG%</span>
                    <p className="text-2xl font-bold text-zinc-100">
                      {(seasonStats.fgPct * 100).toFixed(1)}%
                    </p>
                  </li>
                  <li className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-xs text-zinc-500">3P%</span>
                    <p className="text-2xl font-bold text-zinc-100">
                      {(seasonStats.threePct * 100).toFixed(1)}%
                    </p>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Profil radar (6 axes)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#52525b" />
                      <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: "#a1a1aa", fontSize: 11 }}
                      />
                      <PolarRadiusAxis
                        angle={30}
                        domain={[0, 100]}
                        tick={{ fill: "#71717a" }}
                      />
                      <Radar
                        name="Score"
                        dataKey="value"
                        stroke="#f59e0b"
                        fill="#f59e0b"
                        fillOpacity={0.4}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab: Scouting Report */}
        <TabsContent value="scouting" className="mt-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-emerald-400">Points forts</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-inside list-disc space-y-2 text-sm text-zinc-300">
                  {strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-amber-400">
                  Axes d&apos;amélioration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-inside list-disc space-y-2 text-sm text-zinc-300">
                  {weaknesses.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab: CV & Parcours */}
        <TabsContent value="career" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Career Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-0">
                {careerTimeline.map((entry, index) => (
                  <div
                    key={entry.season}
                    className="relative flex gap-6 pb-8 last:pb-0"
                  >
                    {index < careerTimeline.length - 1 && (
                      <span
                        className="absolute left-[11px] top-6 h-full w-0.5 bg-zinc-700"
                        aria-hidden
                      />
                    )}
                    <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-amber-500 bg-zinc-900">
                      <span className="h-2 w-2 rounded-full bg-amber-500" />
                    </div>
                    <div className="flex-1 rounded-lg border border-zinc-800 bg-zinc-800/30 p-4">
                      <p className="font-semibold text-amber-500">
                        {entry.season} — {entry.club}
                      </p>
                      <p className="mt-1 text-sm text-zinc-400">
                        {entry.ageCategory} · {entry.competitionLevel}
                      </p>
                      {entry.accolades && entry.accolades.length > 0 && (
                        <ul className="mt-2 list-inside list-disc text-sm text-zinc-300">
                          {entry.accolades.map((a, i) => (
                            <li key={i}>{a}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: Shooting & Analytics */}
        <TabsContent value="shooting" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Statistiques avancées</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-zinc-500">
                    Points par possession
                  </p>
                  <p className="text-2xl font-bold text-amber-500">
                    {advancedShooting.pointsPerPossession}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-zinc-500">
                    Tirs francs provoqués (par match)
                  </p>
                  <p className="text-2xl font-bold text-zinc-100">
                    {advancedShooting.freeThrowsDrawn}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Shot chart (zones)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">
                      Efficacité sous le cercle
                    </span>
                    <span className="font-medium">{advancedShooting.atRimEfficiency}%</span>
                  </div>
                  <Progress
                    value={advancedShooting.atRimEfficiency}
                    className="mt-1"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">3 pts Corner</span>
                    <span className="font-medium">{advancedShooting.cornerThreePct}%</span>
                  </div>
                  <Progress
                    value={advancedShooting.cornerThreePct}
                    className="mt-1"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">3 pts Above break</span>
                    <span className="font-medium">{advancedShooting.aboveBreakThreePct}%</span>
                  </div>
                  <Progress
                    value={advancedShooting.aboveBreakThreePct}
                    className="mt-1"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Mid-range</span>
                    <span className="font-medium">{advancedShooting.midRangePct}%</span>
                  </div>
                  <Progress
                    value={advancedShooting.midRangePct}
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab: Athlétique & Académique */}
        <TabsContent value="athletic" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-amber-500" />
                  Combine Tests
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-zinc-500">Détente verticale</p>
                  <p className="text-xl font-bold text-zinc-100">
                    {combine.verticalLeap}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Sprint 3/4 terrain</p>
                  <p className="text-xl font-bold text-zinc-100">
                    {combine.threeQuarterCourtSprint}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Médical</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-zinc-500">Statut actuel</p>
                  <Badge variant="success">{medical.status}</Badge>
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Historique blessures</p>
                  <ul className="mt-1 list-inside list-disc text-sm text-zinc-400">
                    {medical.injuryHistory.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-amber-500" />
                  Académique
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-zinc-500">Niveau d&apos;études</p>
                  <p className="font-medium text-zinc-100">
                    {academic.educationLevel}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Moyenne (GPA)</p>
                  <p className="font-medium text-zinc-100">{academic.gpa}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Niveau d&apos;anglais</p>
                  <p className="font-medium text-zinc-100">
                    {academic.englishLevel}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
