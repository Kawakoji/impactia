"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import {
  LEADERBOARD_PLAYERS,
  getPositionLabel,
  POSITIONS,
  COMPETITION_LEVELS,
  type LeaderboardPlayer,
  type CompetitionLevel,
} from "@/data/mockLeaderboard";
import type { Position } from "@/data/mockPlayer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SortKey = "pts" | "reb" | "ast";

const AGES = [16, 17, 18, 19, 20, 21] as const;

export default function LeaderboardPage() {
  const [search, setSearch] = useState("");
  const [positionFilter, setPositionFilter] = useState<Position | "">("");
  const [ageFilter, setAgeFilter] = useState<number | "">("");
  const [levelFilter, setLevelFilter] = useState<CompetitionLevel | "">("");
  const [sortBy, setSortBy] = useState<SortKey>("pts");

  const filteredAndSorted = useMemo(() => {
    let list: LeaderboardPlayer[] = [...LEADERBOARD_PLAYERS];

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.firstName.toLowerCase().includes(q) ||
          p.lastName.toLowerCase().includes(q) ||
          `${p.firstName} ${p.lastName}`.toLowerCase().includes(q)
      );
    }
    if (positionFilter) {
      list = list.filter((p) => p.position === positionFilter);
    }
    if (ageFilter !== "") {
      list = list.filter((p) => p.age === ageFilter);
    }
    if (levelFilter) {
      list = list.filter((p) => p.competitionLevel === levelFilter);
    }

    list.sort((a, b) => b[sortBy] - a[sortBy]);
    return list;
  }, [search, positionFilter, ageFilter, levelFilter, sortBy]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Leaderboard
        </h1>
        <p className="mt-1 text-zinc-400">
          Classement des meilleurs joueurs — Filtrez par poste, âge, niveau et triez par stats.
        </p>
      </div>

      {/* Barre de recherche + Filtres */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                placeholder="Rechercher un joueur..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={cn(
                  "w-full rounded-lg border border-zinc-700 bg-zinc-900 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500",
                  "focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500/50"
                )}
                aria-label="Recherche globale"
              />
            </div>
            <select
              value={positionFilter}
              onChange={(e) => setPositionFilter((e.target.value || "") as Position | "")}
              className={cn(
                "rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100",
                "focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500/50"
              )}
              aria-label="Filtrer par poste"
            >
              <option value="">Tous les postes</option>
              {POSITIONS.map((p) => (
                <option key={p} value={p}>
                  {getPositionLabel(p)} ({p})
                </option>
              ))}
            </select>
            <select
              value={ageFilter}
              onChange={(e) =>
                setAgeFilter(e.target.value === "" ? "" : Number(e.target.value))
              }
              className={cn(
                "rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100",
                "focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500/50"
              )}
              aria-label="Filtrer par âge"
            >
              <option value="">Tous les âges</option>
              {AGES.map((a) => (
                <option key={a} value={a}>
                  {a} ans
                </option>
              ))}
            </select>
            <select
              value={levelFilter}
              onChange={(e) =>
                setLevelFilter((e.target.value || "") as CompetitionLevel | "")
              }
              className={cn(
                "rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 min-w-[180px]",
                "focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500/50"
              )}
              aria-label="Filtrer par niveau"
            >
              <option value="">Tous les niveaux</option>
              {COMPETITION_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className={cn(
                "rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100",
                "focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500/50"
              )}
              aria-label="Trier par"
            >
              <option value="pts">Trier par Points</option>
              <option value="reb">Trier par Rebonds</option>
              <option value="ast">Trier par Passes</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Tableau */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12 text-center">#</TableHead>
                <TableHead>Joueur</TableHead>
                <TableHead>Poste</TableHead>
                <TableHead className="text-center">Âge</TableHead>
                <TableHead>Niveau</TableHead>
                <TableHead className="text-right">PTS</TableHead>
                <TableHead className="text-right">REB</TableHead>
                <TableHead className="text-right">AST</TableHead>
                <TableHead className="w-20"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSorted.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="h-24 text-center text-zinc-500">
                    Aucun joueur ne correspond aux critères.
                  </TableCell>
                </TableRow>
              ) : (
                filteredAndSorted.map((player, index) => (
                  <TableRow key={player.id}>
                    <TableCell className="text-center font-medium text-zinc-400">
                      {index + 1}
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/players/${player.id}`}
                        className="font-medium text-amber-500 hover:text-amber-400 hover:underline"
                      >
                        {player.firstName} {player.lastName}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {getPositionLabel(player.position)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">{player.age}</TableCell>
                    <TableCell className="text-zinc-300">
                      {player.competitionLevel}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-amber-500">
                      {player.pts.toFixed(1)}
                    </TableCell>
                    <TableCell className="text-right">{player.reb.toFixed(1)}</TableCell>
                    <TableCell className="text-right">{player.ast.toFixed(1)}</TableCell>
                    <TableCell>
                      <Link
                        href={`/players/${player.id}`}
                        className="text-sm font-medium text-amber-500 hover:underline"
                      >
                        Profil
                      </Link>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
