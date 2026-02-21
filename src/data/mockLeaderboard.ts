import type { Position } from "./mockPlayer";

export type CompetitionLevel =
  | "U16 Élite"
  | "U18 Élite"
  | "U21 Élite"
  | "NM1"
  | "Nationale 2"
  | "Nationale 3";

export interface LeaderboardPlayer {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  position: Position;
  competitionLevel: CompetitionLevel;
  pts: number;
  reb: number;
  ast: number;
}

export const LEADERBOARD_PLAYERS: LeaderboardPlayer[] = [
  { id: "1", firstName: "Kylian", lastName: "Diallo", age: 18, position: "PG", competitionLevel: "U21 Élite", pts: 18.2, reb: 4.1, ast: 7.8 },
  { id: "2", firstName: "Enzo", lastName: "Martin", age: 17, position: "SG", competitionLevel: "U18 Élite", pts: 21.4, reb: 3.2, ast: 2.9 },
  { id: "3", firstName: "Lucas", lastName: "Bernard", age: 19, position: "SF", competitionLevel: "NM1", pts: 15.8, reb: 6.2, ast: 3.1 },
  { id: "4", firstName: "Nathan", lastName: "Petit", age: 20, position: "PF", competitionLevel: "NM1", pts: 12.3, reb: 8.5, ast: 1.4 },
  { id: "5", firstName: "Hugo", lastName: "Dubois", age: 18, position: "C", competitionLevel: "U21 Élite", pts: 10.1, reb: 9.8, ast: 1.2 },
  { id: "6", firstName: "Théo", lastName: "Moreau", age: 16, position: "PG", competitionLevel: "U16 Élite", pts: 14.6, reb: 2.8, ast: 5.2 },
  { id: "7", firstName: "Raphaël", lastName: "Simon", age: 17, position: "SG", competitionLevel: "U18 Élite", pts: 19.0, reb: 4.0, ast: 2.5 },
  { id: "8", firstName: "Jules", lastName: "Laurent", age: 19, position: "SF", competitionLevel: "Nationale 2", pts: 16.2, reb: 5.1, ast: 2.8 },
  { id: "9", firstName: "Adam", lastName: "Michel", age: 18, position: "PF", competitionLevel: "U21 Élite", pts: 11.8, reb: 7.2, ast: 1.6 },
  { id: "10", firstName: "Louis", lastName: "Lefebvre", age: 21, position: "C", competitionLevel: "NM1", pts: 9.4, reb: 10.2, ast: 0.9 },
  { id: "11", firstName: "Noah", lastName: "Girard", age: 16, position: "SG", competitionLevel: "U16 Élite", pts: 17.3, reb: 3.5, ast: 3.0 },
  { id: "12", firstName: "Arthur", lastName: "Roux", age: 20, position: "PG", competitionLevel: "Nationale 2", pts: 13.5, reb: 3.8, ast: 6.4 },
  { id: "13", firstName: "Gabriel", lastName: "Vincent", age: 18, position: "SF", competitionLevel: "U18 Élite", pts: 14.9, reb: 5.6, ast: 2.2 },
  { id: "14", firstName: "Léo", lastName: "Faure", age: 17, position: "PF", competitionLevel: "U18 Élite", pts: 8.7, reb: 8.1, ast: 1.1 },
  { id: "15", firstName: "Clément", lastName: "Mercier", age: 19, position: "C", competitionLevel: "Nationale 3", pts: 11.2, reb: 7.8, ast: 1.3 },
];

const POSITION_LABELS: Record<Position, string> = {
  PG: "Meneur",
  SG: "Arrière",
  SF: "Ailier",
  PF: "Ailier fort",
  C: "Pivot",
};

export function getPositionLabel(p: Position): string {
  return POSITION_LABELS[p];
}

export const POSITIONS: Position[] = ["PG", "SG", "SF", "PF", "C"];
export const COMPETITION_LEVELS: CompetitionLevel[] = [
  "U16 Élite",
  "U18 Élite",
  "U21 Élite",
  "Nationale 3",
  "Nationale 2",
  "NM1",
];
