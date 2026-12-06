export const CATEGORY_NODES = [
  { id: "center", label: "FAISAL QURESHI", isCenter: true, xPct: 50, yPct: 52 },

  { id: "conscious", label: "Conscious Living", xPct: 15, yPct: 24 },
  { id: "ai-ethics", label: "AI Ethics", xPct: 33, yPct: 16 },
  { id: "poetry", label: "Poetry", xPct: 11, yPct: 58 },
  { id: "photography", label: "Photo graphy", xPct: 26, yPct: 70 },
  { id: "philosophy", label: "Ideology", xPct: 18, yPct: 86 },
  { id: "well-being", label: "Well-being", xPct: 38, yPct: 88 },

  { id: "conscious-living-east", label: "CONSCIOUS LIVING", xPct: 67, yPct: 35 },
  { id: "poetry-east", label: "POETRY", xPct: 76, yPct: 57 },
  { id: "technology", label: "Tech", xPct: 67, yPct: 86 },
  { id: "future-studies", label: "Future Studies", xPct: 86, yPct: 78 },
  { id: "node-top-right", label: "Mindful Urban Design", xPct: 84, yPct: 22 },
];

export const NETWORK_CONNECTIONS = [
  ["center", "conscious", -0.25],
  ["center", "ai-ethics", -0.15],
  ["center", "photo graphy", 0.15],
  ["center", "well-being", 0.25],
  ["center", "conscious-living-east", -0.2],
  ["center", "poetry-east", 0.1],
  ["center", "technology", 0.25],

  ["conscious", "ai-ethics", -0.3],
  ["conscious", "poetry", -0.2],
  ["conscious", "photography", 0.1],
  ["conscious", "philosophy", -0.3],
  ["conscious", "well-being", 0.2],
  ["poetry", "philosophy", 0.15],
  ["photography", "well-being", -0.15],

  ["ai-ethics", "conscious-living-east", -0.35],
  ["conscious-living-east", "node-top-right", -0.25],
  ["conscious-living-east", "poetry-east", 0.15],
  ["conscious-living-east", "technology", -0.3],
  ["poetry-east", "future-studies", 0.2],
  ["technology", "future-studies", 0.15],
  ["node-top-right", "future-studies", -0.3],
];
