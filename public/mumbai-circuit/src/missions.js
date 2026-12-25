// Mission themes are short narrative introductions. Gameplay is configured by the shared race system.
// Every mission uses the same Mumbai Circuit, selected bike and normal race controls.
// The race director reads targetDistanceMeters, suggestedTimeSeconds and difficulty.
export const DIFFICULTY_PRESETS = Object.freeze({
  beginner: { label: "ROOKIE", aiSpeedFactor: 0.72, timeAllowanceFactor: 1.5, rewardMultiplier: 1, unlockLevel: 1 },
  easy: { label: "EASY", aiSpeedFactor: 0.82, timeAllowanceFactor: 1.3, rewardMultiplier: 1.15, unlockLevel: 1 },
  normal: { label: "STANDARD", aiSpeedFactor: 1, timeAllowanceFactor: 1.12, rewardMultiplier: 1.4, unlockLevel: 2 },
  hard: { label: "PRO", aiSpeedFactor: 1.12, timeAllowanceFactor: 1, rewardMultiplier: 1.8, unlockLevel: 3 },
  expert: { label: "EXPERT", aiSpeedFactor: 1.24, timeAllowanceFactor: 0.92, rewardMultiplier: 2.4, unlockLevel: 4 }
});

export const DELIVERY_MISSIONS = Object.freeze([
  { id: "medicine-two-blocks", title: "Two Blocks Away", category: "MEDICINE", persona: "Rohan, a night-shift rider", story: "A neighbour is waiting for a routine pharmacy refill. Rohan has one quick ride to make their evening a little easier.", targetDistanceMeters: 420, suggestedTimeSeconds: 95, startingDifficulty: "beginner", recommendedLevel: 1, baseRewardCoins: 100, baseRewardXp: 40, status: "story-and-race-config" },
  { id: "food-five-km", title: "Dinner Before It Gets Cold", category: "FOOD", persona: "Sana, a local food rider", story: "A family is waiting for dinner after a long day. Sana is ready to get the order there on time.", targetDistanceMeters: 5000, suggestedTimeSeconds: 720, startingDifficulty: "beginner", recommendedLevel: 1, baseRewardCoins: 250, baseRewardXp: 100, status: "story-and-race-config" },
  { id: "essentials-documents-518m", title: "The 518 Metre Handover", category: "ESSENTIALS", persona: "Meera, a junior office runner", story: "Meera has an important set of documents to get across town before the night handover. A short ride can make a real difference.", targetDistanceMeters: 518, suggestedTimeSeconds: 115, startingDifficulty: "beginner", recommendedLevel: 1, baseRewardCoins: 125, baseRewardXp: 50, status: "story-and-race-config" }
]);

// Distance is measured along the existing circuit. The last segment ends exactly at targetDistanceMeters.
export function getRaceChallenge(mission, difficulty = mission.startingDifficulty) {
  const preset = DIFFICULTY_PRESETS[difficulty] || DIFFICULTY_PRESETS.beginner;
  return Object.freeze({ missionId: mission.id, targetDistanceMeters: mission.targetDistanceMeters, timeLimitSeconds: Math.round(mission.suggestedTimeSeconds * preset.timeAllowanceFactor), difficulty, aiSpeedFactor: preset.aiSpeedFactor, rewardCoins: Math.round(mission.baseRewardCoins * preset.rewardMultiplier), rewardXp: Math.round(mission.baseRewardXp * preset.rewardMultiplier) });
}
