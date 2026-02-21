export type Position = "PG" | "SG" | "SF" | "PF" | "C";

export interface PlayerProfile {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  position: Position;
  height: string;
  weight: string;
  wingspan: string;
  photoUrl: string;
  comparisonPro: string;
  seasonStats: {
    pts: number;
    reb: number;
    ast: number;
    stl: number;
    blk: number;
    fgPct: number;
    threePct: number;
  };
  radarScores: {
    shooting: number;
    defense: number;
    playmaking: number;
    athleticism: number;
    rebounding: number;
    basketballIQ: number;
  };
  strengths: string[];
  weaknesses: string[];
  careerTimeline: {
    season: string;
    club: string;
    ageCategory: string;
    competitionLevel: string;
    accolades?: string[];
  }[];
  advancedShooting: {
    pointsPerPossession: number;
    freeThrowsDrawn: number;
    atRimEfficiency: number;
    cornerThreePct: number;
    aboveBreakThreePct: number;
    midRangePct: number;
  };
  combine: {
    verticalLeap: string;
    threeQuarterCourtSprint: string;
  };
  medical: {
    status: string;
    injuryHistory: string[];
  };
  academic: {
    educationLevel: string;
    gpa: string;
    englishLevel: string;
  };
}

export const mockPlayer: PlayerProfile = {
  id: "1",
  firstName: "Kylian",
  lastName: "Diallo",
  age: 18,
  position: "PG",
  height: "1,91 m",
  weight: "84 kg",
  wingspan: "2,03 m",
  photoUrl: "/api/placeholder/240/320",
  comparisonPro: "Tyrese Haliburton",
  seasonStats: {
    pts: 18.2,
    reb: 4.1,
    ast: 7.8,
    stl: 1.9,
    blk: 0.4,
    fgPct: 0.472,
    threePct: 0.381,
  },
  radarScores: {
    shooting: 78,
    defense: 72,
    playmaking: 88,
    athleticism: 82,
    rebounding: 58,
    basketballIQ: 85,
  },
  strengths: [
    "Vision de jeu exceptionnelle et lecture des défenses.",
    "Passeur créatif en pick-and-roll, excellente connexion avec les bigs.",
    "Tir en mouvement et pull-up mid-range très fiables.",
    "Rythme et changement de vitesse pour créer l’avance.",
    "Leadership et calme en fin de match.",
  ],
  weaknesses: [
    "Renforcement physique pour finir au contact face aux ailiers forts.",
    "Défense sur les gardes rapides : à améliorer en latéralité.",
    "Tir à 3 points en catch-and-shoot à stabiliser (plus à l’aise en dribble).",
  ],
  careerTimeline: [
    {
      season: "2021-22",
      club: "Pôle Espoirs Lyon",
      ageCategory: "U16",
      competitionLevel: "Nationale 2 U16",
      accolades: ["Champion régional U16", "MVP Finale régionale"],
    },
    {
      season: "2022-23",
      club: "Centre Fédéral INSEP",
      ageCategory: "U18",
      competitionLevel: "U18 Élite",
      accolades: ["Sélection Équipe de France U16", "Top 5 passeurs U18 Élite"],
    },
    {
      season: "2023-24",
      club: "Centre Fédéral INSEP",
      ageCategory: "U18",
      competitionLevel: "U18 Élite",
      accolades: [
        "Champion de France U18 Élite",
        "All-Star Five du Final Four",
        "Meilleur passeur de la saison",
      ],
    },
    {
      season: "2024-25",
      club: "Centre Fédéral INSEP",
      ageCategory: "U21",
      competitionLevel: "NM1 / U21 Élite",
      accolades: ["Débuts en NM1", "Double-double moyen (pts + ast)"],
    },
  ],
  advancedShooting: {
    pointsPerPossession: 1.12,
    freeThrowsDrawn: 4.2,
    atRimEfficiency: 65,
    cornerThreePct: 40,
    aboveBreakThreePct: 36,
    midRangePct: 44,
  },
  combine: {
    verticalLeap: "81 cm",
    threeQuarterCourtSprint: "3,12 s",
  },
  medical: {
    status: "100% opérationnel",
    injuryHistory: [
      "Entorse cheville gauche (déc. 2023) — 3 semaines d’indisponibilité",
      "Aucune blessure majeure avant 2023",
    ],
  },
  academic: {
    educationLevel: "Terminale (Bac Général)",
    gpa: "14,2 / 20",
    englishLevel: "B2 (Cambridge Preliminary)",
  },
};
